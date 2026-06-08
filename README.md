# CRM Studio

CRM Studio is a Django-based customer relationship and operations platform. It brings sales, customer service, project delivery, logistics, finance, governance, and audit activity into one role-aware workspace.

The application was reconstructed from a frontend prototype into a persistent server-rendered system with real authentication, database-backed records, server-side authorization, workflow actions, and automated tests.

## Current Capabilities

- Role-specific overview dashboards and navigation
- Companies, contacts, opportunities, and sales pipeline management
- Service tickets, SLA tracking, task queues, and ticket resolution
- Customer projects, delivery orders, carriers, and shipment planning
- Deal approval queues, invoice schedules, and pipeline totals
- Governance dashboard and server-side audit events
- Django administration for users, roles, and CRM records
- Repeatable demo-data seeding and permission tests

## Roles And Permissions

| Role | Visible Operations | Permitted Actions |
|---|---|---|
| Administrator | All dashboards and Django administration | Create, edit, approve, resolve, export, manage users |
| Supervisor | Sales, service, delivery, finance, governance | Create, edit, approve, resolve, export |
| Employee | Sales, service, delivery | Create, edit, resolve |
| Intern | Sales and service | Read-only |

Permissions are enforced by server-side decorators and the centralized policy in `crm/policy.py`. UI visibility improves usability but is not treated as authorization.

## Quick Start

### Requirements

- Python 3.12+
- pip
- Windows PowerShell, macOS Terminal, or a Linux shell

### Installation

```powershell
python -m venv .venv
.venv\Scripts\Activate.ps1
python -m pip install -r requirements.txt
python manage.py migrate
python manage.py seed_demo
python manage.py runserver
```

Open `http://127.0.0.1:8000/`.

On this Windows environment, Python is available directly at:

```powershell
C:\Python\Python312\python.exe manage.py runserver
```

### Demo Accounts

| Username | Role | Password |
|---|---|---|
| `admin` | Administrator | `crmstudio` |
| `supervisor` | Supervisor | `crmstudio` |
| `employee` | Employee | `crmstudio` |
| `intern` | Intern | `crmstudio` |

These credentials are only for local demonstration. Change or remove them before deployment.

## Common Commands

```powershell
python manage.py check
python manage.py makemigrations --check --dry-run
python manage.py test
python manage.py seed_demo
python manage.py runserver
```

Equivalent npm shortcuts are available:

```powershell
npm run check
npm test
npm run seed
npm start
```

## Repository Structure

```text
crmstudio/                 Django project settings and root routing
crm/                       CRM domain, permissions, workflows, and tests
  management/commands/     Demo data seeding commands
  migrations/              Database schema history
  models.py                Persistent domain models
  policy.py                Role and action authorization policy
  views.py                 Secured dashboards and workflow actions
  forms.py                 Validated record-entry forms
templates/                 Server-rendered role-aware UI
static/crm/                Application styling
docs/                      Project, architecture, security, and operations docs
src/ and index.html        Original frontend prototype retained as reference
```

## Documentation

- [Documentation Index](docs/README.md)
- [Project Plan](docs/PROJECT_PLAN.md)
- [Architecture](docs/ARCHITECTURE.md)
- [Security And Permissions](docs/SECURITY.md)
- [Operations And Deployment](docs/OPERATIONS.md)

## Technology

- Python 3.12
- Django 5.2
- Django templates
- SQLite for local development
- Plain responsive CSS
- Django test framework

## Production Readiness

The current project is a strong functional foundation, but production deployment still requires environment-managed secrets, `DEBUG=False`, PostgreSQL, HTTPS, secure cookies, static-file hosting, monitoring, backups, and organization-specific identity controls. See [Operations And Deployment](docs/OPERATIONS.md).

## License

CRM Studio is available under the [MIT License](LICENSE).
