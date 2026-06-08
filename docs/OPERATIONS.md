# Operations And Deployment

## 1. Local Operation

Install dependencies, migrate the schema, and load demo data:

```powershell
python -m pip install -r requirements.txt
python manage.py migrate
python manage.py seed_demo
python manage.py runserver
```

Open `http://127.0.0.1:8000/`.

The demo seed command is repeatable and updates the four demo users while avoiding duplicate core records.

## 2. Validation

Run these checks before merging or deploying:

```powershell
python manage.py check
python manage.py makemigrations --check --dry-run
python manage.py test
```

Expected baseline: Django reports no system issues, no migration changes are pending, and all tests pass.

## 3. Configuration For Production

The current `crmstudio/settings.py` is a development configuration. Before deployment:

- Read `SECRET_KEY`, `DEBUG`, `ALLOWED_HOSTS`, database credentials, and email settings from the environment.
- Use PostgreSQL rather than SQLite.
- Configure static-file collection and hosting.
- Configure HTTPS at the reverse proxy or platform.
- Enable secure session and CSRF cookie settings.
- Configure application logging and error monitoring.
- Remove or rotate all demo credentials.

## 4. Suggested Deployment Topology

```text
Reverse proxy or managed platform
  -> WSGI application server
  -> Django CRM Studio
  -> Managed PostgreSQL
```

Add object storage, background workers, and integration queues as document management and external integrations are introduced.

## 5. Database Changes

For model changes:

```powershell
python manage.py makemigrations
python manage.py migrate
python manage.py test
```

Review generated migrations before applying them. Back up production data before migrations that transform or remove data.

## 6. Backup And Recovery

For local SQLite development, back up `db.sqlite3` while the application is stopped.

For production PostgreSQL:

- Use automated encrypted backups.
- Define recovery point and recovery time objectives.
- Retain backups according to business and regulatory requirements.
- Test restoration regularly.
- Protect audit and customer data throughout backup retention.

## 7. Monitoring

Production monitoring should cover:

- HTTP availability and response latency
- Error rates and exceptions
- Authentication failures and denied actions
- Database health and storage
- Approval and ticket SLA queues
- Background jobs and integration retries
- Backup success and restore-test results

## 8. Support Playbook

When investigating an issue:

1. Identify the affected user, role, route, action, and time.
2. Review application logs and relevant `AuditEvent` records.
3. Confirm whether the behavior is authorization, validation, or data related.
4. Reproduce with a non-production account where possible.
5. Add a regression test before or with the fix.
6. Document operational or permission changes.

## 9. Useful Administration

Administrators can use `/admin/` to manage users, roles, and CRM records. Routine business workflows should move into dedicated user-facing views rather than depending permanently on Django administration.
