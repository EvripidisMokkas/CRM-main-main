# Architecture

## 1. System Overview

CRM Studio is currently a Django monolith with server-rendered HTML. This is an intentional architecture for the current scope: it keeps authentication, authorization, validation, workflows, persistence, and UI behavior in one testable deployment unit.

```text
Browser
  |
  | HTTPS in production
  v
Django URL Router
  |
  +-> Authentication
  +-> Operation and action authorization
  +-> Dashboard/workflow views
  +-> Model forms and validation
  |
  v
Django ORM
  |
  v
SQLite locally / PostgreSQL recommended for production
```

## 2. Main Components

| Component | Location | Responsibility |
|---|---|---|
| Project configuration | `crmstudio/` | Settings, root URLs, WSGI entry point |
| Domain models | `crm/models.py` | Users, customers, work, finance, delivery, audit |
| Authorization policy | `crm/policy.py` | Role-to-operation and role-to-action rules |
| Secured workflows | `crm/views.py` | Dashboard queries, access checks, state changes |
| Validation forms | `crm/forms.py` | Typed, validated record input |
| Route definitions | `crm/urls.py` | User-facing operation and action routes |
| Administration | `crm/admin.py` | Administrative record and user management |
| Templates and CSS | `templates/`, `static/crm/` | Role-aware server-rendered interface |
| Demo seed command | `crm/management/commands/seed_demo.py` | Repeatable local demonstration data |
| Tests | `crm/tests.py` | Permissions, workflows, and dashboard rendering |

## 3. Domain Model

```text
User
  +-- owns Company, Contact, Deal, Project, Delivery
  +-- receives Task and Ticket assignments
  +-- creates AuditEvent records

Company
  +-- has Contacts
  +-- has Deals
  +-- has Tasks and Tickets
  +-- has Projects and Deliveries
  +-- has Invoices

Contact
  +-- belongs to Company
  +-- requests Tickets

Deal
  +-- belongs to Company
  +-- may have Invoices

AuditEvent
  +-- records actor, area, action, result, metadata, and time
```

Most operational models inherit `OwnedRecord`, which provides `created_at` and `updated_at` timestamps. Foreign-key deletion behavior is selected to preserve important ownership and financial relationships.

## 4. Authorization Model

Authorization has two dimensions:

1. **Operation access** controls whether a role can open a dashboard such as finance or governance.
2. **Action access** controls whether a role can create, edit, approve, resolve, export, or manage users.

`operation_required()` and `action_required()` in `crm/views.py` enforce these rules before protected view logic runs. Denied protected actions create an `AuditEvent` before returning HTTP 403.

Current authorization is role-level. Object-level rules such as “employees may only see their assigned accounts” are a planned extension.

## 5. Key Request Flows

### Dashboard Access

```text
Request -> login_required -> operation_required -> query records -> render template
                          |
                          +-> denied -> write audit event -> HTTP 403
```

### Record Creation

```text
POST -> action_required(create) -> operation access check -> ModelForm validation
     -> save model -> write audit event -> success message -> redirect
```

### Deal Approval Or Ticket Resolution

```text
POST -> action_required(approve/resolve) -> fetch record -> update state
     -> write audit event -> success message -> redirect
```

## 6. Data And Transaction Considerations

- Django ORM is the only persistence interface used by application code.
- SQLite supports local development and demonstration.
- PostgreSQL is recommended before concurrent production use.
- Multi-record future workflows should use `transaction.atomic()`.
- High-value actions should record prior and resulting states in audit metadata.
- Production audit retention should not rely only on mutable application tables.

## 7. Architectural Decisions

### Server-Rendered Django UI

Chosen to reduce deployment and authorization complexity while the domain is still evolving. A separate API or frontend can be introduced later when integrations or client requirements justify it.

### Central Policy Module

Role permissions live in one module to keep behavior reviewable and testable. Permission checks are not scattered across templates.

### Modular Operational Dashboards

The broad prototype feature list is organized around operational outcomes: sales, service, delivery, finance, and governance. This provides clearer ownership than one page per possible CRM concept.

### Retained Static Prototype

`index.html` and `src/` remain as a visual and feature reference. They are not part of the Django runtime.

## 8. Target Production Architecture

```text
Users
  -> HTTPS load balancer / reverse proxy
  -> Django application instances
  -> Managed PostgreSQL
  -> Object storage for documents
  -> Queue workers for notifications and integrations
  -> Central logs, metrics, alerts, and external audit retention
```

The monolith can remain the application boundary while these infrastructure capabilities are added.
