from django import forms

from .models import Company, Contact, Deal, Delivery, Invoice, Project, Task, Ticket


class StyledModelForm(forms.ModelForm):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, **kwargs)
        for field in self.fields.values():
            field.widget.attrs.setdefault("class", "form-control")


class CompanyForm(StyledModelForm):
    class Meta:
        model = Company
        fields = ["name", "industry", "website", "lifecycle_stage", "owner"]


class ContactForm(StyledModelForm):
    class Meta:
        model = Contact
        fields = ["company", "owner", "name", "email", "phone", "job_title", "status", "notes"]


class DealForm(StyledModelForm):
    class Meta:
        model = Deal
        fields = ["company", "owner", "title", "value", "probability", "stage", "close_date"]
        widgets = {"close_date": forms.DateInput(attrs={"type": "date"})}


class TaskForm(StyledModelForm):
    class Meta:
        model = Task
        fields = ["title", "assignee", "company", "due_date", "priority", "status"]
        widgets = {"due_date": forms.DateInput(attrs={"type": "date"})}


class TicketForm(StyledModelForm):
    class Meta:
        model = Ticket
        fields = ["subject", "company", "requester", "assignee", "priority", "status", "sla_due_at"]
        widgets = {"sla_due_at": forms.DateTimeInput(attrs={"type": "datetime-local"})}


class ProjectForm(StyledModelForm):
    class Meta:
        model = Project
        fields = ["name", "company", "owner", "status", "progress", "due_date"]
        widgets = {"due_date": forms.DateInput(attrs={"type": "date"})}


class InvoiceForm(StyledModelForm):
    class Meta:
        model = Invoice
        fields = ["company", "deal", "amount", "status", "due_date"]
        widgets = {"due_date": forms.DateInput(attrs={"type": "date"})}


class DeliveryForm(StyledModelForm):
    class Meta:
        model = Delivery
        fields = ["company", "sales_order", "carrier", "status", "planned_ship_date", "owner"]
        widgets = {"planned_ship_date": forms.DateInput(attrs={"type": "date"})}
