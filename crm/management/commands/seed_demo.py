from datetime import timedelta
from decimal import Decimal

from django.core.management.base import BaseCommand
from django.utils import timezone

from crm.models import AuditEvent, Company, Contact, Deal, Delivery, Invoice, Project, Task, Ticket, User


class Command(BaseCommand):
    help = "Create realistic demo users and CRM data"

    def handle(self, *args, **options):
        today = timezone.localdate()
        users = {}
        profiles = [
            ("admin", "Avery", "Kim", User.Role.ADMIN, "Administration"),
            ("supervisor", "Jordan", "Lee", User.Role.SUPERVISOR, "Customer Operations"),
            ("employee", "Riley", "Patel", User.Role.EMPLOYEE, "Delivery"),
            ("intern", "Casey", "Morgan", User.Role.INTERN, "Customer Operations"),
        ]
        for username, first, last, role, department in profiles:
            user, _ = User.objects.get_or_create(username=username)
            user.first_name, user.last_name, user.role, user.department = first, last, role, department
            user.email = f"{username}@crmstudio.example"
            user.set_password("crmstudio")
            user.is_staff = role == User.Role.ADMIN
            user.is_superuser = role == User.Role.ADMIN
            user.save()
            users[username] = user

        acme, _ = Company.objects.get_or_create(name="Acme Corp", defaults={"industry": "Software / SaaS", "website": "https://example.com/acme", "lifecycle_stage": Company.Stage.CUSTOMER, "owner": users["admin"]})
        northstar, _ = Company.objects.get_or_create(name="Northstar Ltd", defaults={"industry": "Manufacturing", "website": "https://example.com/northstar", "lifecycle_stage": Company.Stage.PROSPECT, "owner": users["supervisor"]})
        global_services, _ = Company.objects.get_or_create(name="Global Services", defaults={"industry": "Professional Services", "website": "https://example.com/global", "lifecycle_stage": Company.Stage.CUSTOMER, "owner": users["employee"]})

        maya, _ = Contact.objects.get_or_create(email="maya.roberts@example.com", defaults={"company": acme, "owner": users["admin"], "name": "Maya Roberts", "job_title": "VP Operations", "status": "Decision maker"})
        elena, _ = Contact.objects.get_or_create(email="elena.garcia@example.com", defaults={"company": northstar, "owner": users["supervisor"], "name": "Elena Garcia", "job_title": "Plant Manager", "status": "Evaluator"})
        sam, _ = Contact.objects.get_or_create(email="sam.wilson@example.com", defaults={"company": global_services, "owner": users["employee"], "name": "Sam Wilson", "job_title": "Client Services Director", "status": "Active customer"})

        deal_data = [
            ("Acme enterprise rollout", acme, users["admin"], Decimal("42000"), 58, Deal.Stage.QUALIFIED, today + timedelta(days=40)),
            ("Northstar service agreement", northstar, users["supervisor"], Decimal("68500"), 46, Deal.Stage.PROPOSAL, today + timedelta(days=58)),
            ("Global Services renewal", global_services, users["employee"], Decimal("18200"), 74, Deal.Stage.NEGOTIATION, today + timedelta(days=14)),
        ]
        deals = []
        for title, company, owner, value, probability, stage, close_date in deal_data:
            deal, _ = Deal.objects.get_or_create(title=title, defaults={"company": company, "owner": owner, "value": value, "probability": probability, "stage": stage, "close_date": close_date})
            deals.append(deal)

        Task.objects.get_or_create(title="Prepare Northstar proposal summary", defaults={"assignee": users["employee"], "company": northstar, "due_date": today + timedelta(days=2), "priority": "High", "status": Task.Status.ACTIVE})
        Task.objects.get_or_create(title="Review CRM data quality", defaults={"assignee": users["intern"], "company": acme, "due_date": today + timedelta(days=3), "priority": "Medium", "status": Task.Status.TODO})
        Ticket.objects.get_or_create(subject="Resolve service access question", defaults={"company": global_services, "requester": sam, "assignee": users["employee"], "priority": "High", "status": Ticket.Status.PENDING, "sla_due_at": timezone.now() + timedelta(hours=4)})
        Ticket.objects.get_or_create(subject="Collect onboarding intake documents", defaults={"company": northstar, "requester": elena, "assignee": users["supervisor"], "priority": "Medium", "status": Ticket.Status.OPEN, "sla_due_at": timezone.now() + timedelta(days=2)})
        Project.objects.get_or_create(name="Acme enterprise rollout", defaults={"company": acme, "owner": users["employee"], "status": "In progress", "progress": 46, "due_date": today + timedelta(days=45)})
        Delivery.objects.get_or_create(sales_order="SO-50000124", defaults={"company": northstar, "carrier": "Example Freight", "status": "Picking in progress", "planned_ship_date": today + timedelta(days=4), "owner": users["employee"]})
        Invoice.objects.get_or_create(company=acme, deal=deals[0], defaults={"amount": Decimal("18500"), "status": "Draft", "due_date": today + timedelta(days=20)})
        AuditEvent.objects.get_or_create(actor=users["admin"], area="governance", action="Demo workspace initialized", result="Allowed")
        self.stdout.write(self.style.SUCCESS("Demo CRM created. Password for all demo users: crmstudio"))
