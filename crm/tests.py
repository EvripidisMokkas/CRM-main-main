from datetime import timedelta

from django.test import TestCase
from django.urls import reverse
from django.utils import timezone

from .models import Company, Contact, Deal, Ticket, User


class RoleAccessTests(TestCase):
    def setUp(self):
        self.admin = User.objects.create_user("admin", password="x", role=User.Role.ADMIN)
        self.supervisor = User.objects.create_user("supervisor", password="x", role=User.Role.SUPERVISOR)
        self.employee = User.objects.create_user("employee", password="x", role=User.Role.EMPLOYEE)
        self.intern = User.objects.create_user("intern", password="x", role=User.Role.INTERN)
        self.company = Company.objects.create(name="Test Co", owner=self.admin)
        self.contact = Contact.objects.create(company=self.company, owner=self.employee, name="Customer", email="customer@example.com")

    def test_intern_can_view_sales_but_cannot_create(self):
        self.client.force_login(self.intern)
        self.assertEqual(self.client.get(reverse("sales_dashboard")).status_code, 200)
        self.assertEqual(self.client.get(reverse("create_record", args=["contact"])).status_code, 403)

    def test_employee_cannot_view_finance(self):
        self.client.force_login(self.employee)
        self.assertEqual(self.client.get(reverse("finance_dashboard")).status_code, 403)

    def test_supervisor_can_approve_deal(self):
        deal = Deal.objects.create(company=self.company, owner=self.employee, title="Expansion", value=5000, close_date=timezone.localdate())
        self.client.force_login(self.supervisor)
        response = self.client.post(reverse("approve_deal", args=[deal.pk]))
        deal.refresh_from_db()
        self.assertRedirects(response, reverse("finance_dashboard"))
        self.assertTrue(deal.finance_approved)

    def test_employee_can_resolve_ticket(self):
        ticket = Ticket.objects.create(subject="Help", company=self.company, requester=self.contact, assignee=self.employee, sla_due_at=timezone.now() + timedelta(hours=1))
        self.client.force_login(self.employee)
        self.client.post(reverse("resolve_ticket", args=[ticket.pk]))
        ticket.refresh_from_db()
        self.assertEqual(ticket.status, Ticket.Status.RESOLVED)

    def test_admin_can_render_every_dashboard(self):
        self.client.force_login(self.admin)
        for name in ["dashboard", "sales_dashboard", "service_dashboard", "delivery_dashboard", "finance_dashboard", "governance_dashboard"]:
            with self.subTest(name=name):
                self.assertEqual(self.client.get(reverse(name)).status_code, 200)

    def test_employee_can_render_create_form(self):
        self.client.force_login(self.employee)
        self.assertEqual(self.client.get(reverse("create_record", args=["contact"])).status_code, 200)
