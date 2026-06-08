from functools import wraps

from django.contrib import messages
from django.contrib.auth.decorators import login_required
from django.core.exceptions import PermissionDenied
from django.db.models import Sum
from django.shortcuts import get_object_or_404, redirect, render
from django.utils import timezone

from .forms import CompanyForm, ContactForm, DealForm, DeliveryForm, InvoiceForm, ProjectForm, TaskForm, TicketForm
from .models import AuditEvent, Company, Contact, Deal, Delivery, Invoice, Project, Task, Ticket, User
from .policy import can, can_access


def operation_required(operation):
    def decorator(view):
        @login_required
        @wraps(view)
        def wrapped(request, *args, **kwargs):
            if not can_access(request.user, operation):
                AuditEvent.objects.create(actor=request.user, area=operation, action="Dashboard access", result="Denied")
                raise PermissionDenied
            return view(request, *args, **kwargs)
        return wrapped
    return decorator


def action_required(action):
    def decorator(view):
        @login_required
        @wraps(view)
        def wrapped(request, *args, **kwargs):
            if not can(request.user, action):
                AuditEvent.objects.create(actor=request.user, area="Security", action=action, result="Denied")
                raise PermissionDenied
            return view(request, *args, **kwargs)
        return wrapped
    return decorator


@login_required
def dashboard(request):
    role_focus = {
        User.Role.ADMIN: "Business health, controls, users, and approvals",
        User.Role.SUPERVISOR: "Team throughput, exceptions, approvals, and risk",
        User.Role.EMPLOYEE: "Assigned work, customer follow-up, and service delivery",
        User.Role.INTERN: "Read-only learning view and assigned support work",
    }
    metrics = [
        ("Active accounts", Company.objects.exclude(lifecycle_stage=Company.Stage.DORMANT).count()),
        ("Open pipeline", Deal.objects.exclude(stage__in=[Deal.Stage.WON, Deal.Stage.LOST]).count()),
        ("My open tasks", Task.objects.filter(assignee=request.user).exclude(status=Task.Status.DONE).count()),
        ("Open tickets", Ticket.objects.exclude(status=Ticket.Status.RESOLVED).count()),
    ]
    return render(request, "crm/dashboard.html", {
        "metrics": metrics,
        "role_focus": role_focus[request.user.role],
        "tasks": Task.objects.filter(assignee=request.user).exclude(status=Task.Status.DONE)[:6],
        "audit_events": AuditEvent.objects.all()[:6] if can_access(request.user, "governance") else [],
    })


@operation_required("sales")
def sales_dashboard(request):
    stages = [(label, Deal.objects.filter(stage=value), Deal.objects.filter(stage=value).aggregate(total=Sum("value"))["total"] or 0) for value, label in Deal.Stage.choices]
    return render(request, "crm/sales.html", {
        "companies": Company.objects.select_related("owner")[:8],
        "contacts": Contact.objects.select_related("company", "owner")[:8],
        "stages": stages,
    })


@operation_required("service")
def service_dashboard(request):
    return render(request, "crm/service.html", {
        "tickets": Ticket.objects.select_related("company", "assignee").order_by("status", "sla_due_at"),
        "tasks": Task.objects.select_related("assignee", "company").order_by("due_date")[:10],
    })


@operation_required("delivery")
def delivery_dashboard(request):
    return render(request, "crm/delivery.html", {
        "projects": Project.objects.select_related("company", "owner").order_by("due_date"),
        "deliveries": Delivery.objects.select_related("company", "owner").order_by("planned_ship_date"),
    })


@operation_required("finance")
def finance_dashboard(request):
    return render(request, "crm/finance.html", {
        "invoices": Invoice.objects.select_related("company", "deal").order_by("due_date"),
        "pending_deals": Deal.objects.filter(finance_approved=False).exclude(stage=Deal.Stage.LOST).select_related("company", "owner"),
        "pipeline_value": Deal.objects.exclude(stage=Deal.Stage.LOST).aggregate(total=Sum("value"))["total"] or 0,
    })


@operation_required("governance")
def governance_dashboard(request):
    return render(request, "crm/governance.html", {"events": AuditEvent.objects.select_related("actor")[:100]})


CREATE_MAP = {
    "company": ("sales", CompanyForm),
    "contact": ("sales", ContactForm),
    "deal": ("sales", DealForm),
    "task": ("service", TaskForm),
    "ticket": ("service", TicketForm),
    "project": ("delivery", ProjectForm),
    "delivery": ("delivery", DeliveryForm),
    "invoice": ("finance", InvoiceForm),
}


@action_required("create")
def create_record(request, kind):
    operation, form_class = CREATE_MAP.get(kind, (None, None))
    if not form_class or not can_access(request.user, operation):
        raise PermissionDenied
    form = form_class(request.POST or None)
    if request.method == "POST" and form.is_valid():
        record = form.save()
        AuditEvent.objects.create(actor=request.user, area=operation, action=f"Created {kind}", metadata={"id": record.pk})
        messages.success(request, f"{kind.title()} created successfully.")
        return redirect(f"{operation}_dashboard")
    return render(request, "crm/form.html", {"form": form, "title": f"Create {kind}", "operation": operation})


@action_required("approve")
def approve_deal(request, pk):
    if request.method != "POST":
        raise PermissionDenied
    deal = get_object_or_404(Deal, pk=pk)
    deal.finance_approved = True
    deal.save(update_fields=["finance_approved", "updated_at"])
    AuditEvent.objects.create(actor=request.user, area="finance", action="Approved deal", metadata={"id": deal.pk})
    messages.success(request, f"{deal.title} approved.")
    return redirect("finance_dashboard")


@action_required("resolve")
def resolve_ticket(request, pk):
    if request.method != "POST":
        raise PermissionDenied
    ticket = get_object_or_404(Ticket, pk=pk)
    ticket.status = Ticket.Status.RESOLVED
    ticket.save(update_fields=["status", "updated_at"])
    AuditEvent.objects.create(actor=request.user, area="service", action="Resolved ticket", metadata={"id": ticket.pk})
    messages.success(request, f"{ticket.subject} resolved.")
    return redirect("service_dashboard")
