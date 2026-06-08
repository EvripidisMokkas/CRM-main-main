from django.contrib import admin
from django.contrib.auth.admin import UserAdmin

from .models import AuditEvent, Company, Contact, Deal, Delivery, Invoice, Project, Task, Ticket, User


@admin.register(User)
class CrmUserAdmin(UserAdmin):
    fieldsets = UserAdmin.fieldsets + (("CRM access", {"fields": ("role", "department")}),)
    add_fieldsets = UserAdmin.add_fieldsets + (("CRM access", {"fields": ("role", "department")}),)


admin.site.register([Company, Contact, Deal, Task, Ticket, Project, Invoice, Delivery, AuditEvent])
