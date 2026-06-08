from django.contrib.auth.models import AbstractUser
from django.core.validators import MinValueValidator, MaxValueValidator
from django.db import models


class User(AbstractUser):
    class Role(models.TextChoices):
        ADMIN = "admin", "Administrator"
        SUPERVISOR = "supervisor", "Supervisor"
        EMPLOYEE = "employee", "Employee"
        INTERN = "intern", "Intern"

    role = models.CharField(max_length=20, choices=Role.choices, default=Role.EMPLOYEE)
    department = models.CharField(max_length=80, blank=True)

    @property
    def display_name(self):
        return self.get_full_name() or self.username


class OwnedRecord(models.Model):
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        abstract = True


class Company(OwnedRecord):
    class Stage(models.TextChoices):
        LEAD = "lead", "Lead"
        PROSPECT = "prospect", "Prospect"
        CUSTOMER = "customer", "Customer"
        DORMANT = "dormant", "Dormant"

    name = models.CharField(max_length=160)
    industry = models.CharField(max_length=120, blank=True)
    website = models.URLField(blank=True)
    lifecycle_stage = models.CharField(max_length=20, choices=Stage.choices, default=Stage.LEAD)
    owner = models.ForeignKey(User, on_delete=models.PROTECT, related_name="companies")

    def __str__(self):
        return self.name


class Contact(OwnedRecord):
    company = models.ForeignKey(Company, on_delete=models.CASCADE, related_name="contacts")
    owner = models.ForeignKey(User, on_delete=models.PROTECT, related_name="contacts")
    name = models.CharField(max_length=160)
    email = models.EmailField()
    phone = models.CharField(max_length=40, blank=True)
    job_title = models.CharField(max_length=120, blank=True)
    status = models.CharField(max_length=60, default="Active")
    notes = models.TextField(blank=True)

    def __str__(self):
        return self.name


class Deal(OwnedRecord):
    class Stage(models.TextChoices):
        NEW = "new", "New"
        QUALIFIED = "qualified", "Qualified"
        PROPOSAL = "proposal", "Proposal"
        NEGOTIATION = "negotiation", "Negotiation"
        WON = "won", "Won"
        LOST = "lost", "Lost"

    company = models.ForeignKey(Company, on_delete=models.CASCADE, related_name="deals")
    owner = models.ForeignKey(User, on_delete=models.PROTECT, related_name="deals")
    title = models.CharField(max_length=180)
    value = models.DecimalField(max_digits=12, decimal_places=2, validators=[MinValueValidator(0)])
    probability = models.PositiveSmallIntegerField(default=25, validators=[MaxValueValidator(100)])
    stage = models.CharField(max_length=20, choices=Stage.choices, default=Stage.NEW)
    close_date = models.DateField()
    finance_approved = models.BooleanField(default=False)

    def __str__(self):
        return self.title


class Task(OwnedRecord):
    class Status(models.TextChoices):
        TODO = "todo", "To do"
        ACTIVE = "active", "In progress"
        BLOCKED = "blocked", "Blocked"
        DONE = "done", "Done"

    title = models.CharField(max_length=180)
    assignee = models.ForeignKey(User, on_delete=models.CASCADE, related_name="tasks")
    company = models.ForeignKey(Company, on_delete=models.SET_NULL, null=True, blank=True, related_name="tasks")
    due_date = models.DateField()
    priority = models.CharField(max_length=20, default="Medium")
    status = models.CharField(max_length=20, choices=Status.choices, default=Status.TODO)

    def __str__(self):
        return self.title


class Ticket(OwnedRecord):
    class Status(models.TextChoices):
        NEW = "new", "New"
        OPEN = "open", "Open"
        PENDING = "pending", "Pending"
        RESOLVED = "resolved", "Resolved"

    subject = models.CharField(max_length=180)
    company = models.ForeignKey(Company, on_delete=models.CASCADE, related_name="tickets")
    requester = models.ForeignKey(Contact, on_delete=models.PROTECT, related_name="tickets")
    assignee = models.ForeignKey(User, on_delete=models.PROTECT, related_name="tickets")
    priority = models.CharField(max_length=20, default="Medium")
    status = models.CharField(max_length=20, choices=Status.choices, default=Status.NEW)
    sla_due_at = models.DateTimeField()

    def __str__(self):
        return self.subject


class Project(OwnedRecord):
    name = models.CharField(max_length=180)
    company = models.ForeignKey(Company, on_delete=models.CASCADE, related_name="projects")
    owner = models.ForeignKey(User, on_delete=models.PROTECT, related_name="projects")
    status = models.CharField(max_length=40, default="Planning")
    progress = models.PositiveSmallIntegerField(default=0, validators=[MaxValueValidator(100)])
    due_date = models.DateField()

    def __str__(self):
        return self.name


class Invoice(OwnedRecord):
    company = models.ForeignKey(Company, on_delete=models.PROTECT, related_name="invoices")
    deal = models.ForeignKey(Deal, on_delete=models.SET_NULL, null=True, blank=True, related_name="invoices")
    amount = models.DecimalField(max_digits=12, decimal_places=2)
    status = models.CharField(max_length=30, default="Draft")
    due_date = models.DateField()

    def __str__(self):
        return f"Invoice {self.pk} - {self.company}"


class Delivery(OwnedRecord):
    company = models.ForeignKey(Company, on_delete=models.PROTECT, related_name="deliveries")
    sales_order = models.CharField(max_length=60, unique=True)
    carrier = models.CharField(max_length=100)
    status = models.CharField(max_length=50, default="Created")
    planned_ship_date = models.DateField()
    owner = models.ForeignKey(User, on_delete=models.PROTECT, related_name="deliveries")

    def __str__(self):
        return self.sales_order


class AuditEvent(models.Model):
    actor = models.ForeignKey(User, on_delete=models.SET_NULL, null=True, related_name="audit_events")
    area = models.CharField(max_length=50)
    action = models.CharField(max_length=180)
    result = models.CharField(max_length=20, default="Allowed")
    metadata = models.JSONField(default=dict, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["-created_at"]
