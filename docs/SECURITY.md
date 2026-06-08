# Security And Permissions

## 1. Current Security Model

CRM Studio uses Django authentication and a custom user model with four roles:

- Administrator
- Supervisor
- Employee
- Intern

Authorization is enforced server-side through:

- `login_required` for authenticated access
- `operation_required()` for dashboard/module visibility
- `action_required()` for privileged workflow actions
- Django CSRF protection on state-changing forms
- Django password hashing and session management
- Audit events for allowed privileged actions and denied protected access

## 2. Permission Matrix

| Capability | Administrator | Supervisor | Employee | Intern |
|---|---:|---:|---:|---:|
| Sales dashboard | Yes | Yes | Yes | Read-only |
| Service dashboard | Yes | Yes | Yes | Read-only |
| Delivery dashboard | Yes | Yes | Yes | No |
| Finance dashboard | Yes | Yes | No | No |
| Governance dashboard | Yes | Yes | No | No |
| Create records | Yes | Yes | Yes | No |
| Approve deals | Yes | Yes | No | No |
| Resolve tickets | Yes | Yes | Yes | No |
| Manage users | Yes | No | No | No |

The UI hides unavailable navigation and actions, but server-side checks remain authoritative.

## 3. Audit Behavior

`AuditEvent` records include:

- Acting user
- Operational area
- Action
- Result
- JSON metadata
- Timestamp

Current audited actions include record creation, deal approval, ticket resolution, denied dashboard access, and denied protected actions.

## 4. Local Development Limitations

The default settings are intentionally local-development settings:

- `DEBUG=True`
- A development-only secret key in source
- SQLite database
- Local demo users with a shared password
- No HTTPS enforcement
- No rate limiting or account lockout
- No external audit retention

Do not expose this configuration to the public internet.

## 5. Production Security Checklist

- Move `SECRET_KEY` and configuration into protected environment variables.
- Set `DEBUG=False` and define exact `ALLOWED_HOSTS`.
- Use HTTPS and enable secure session and CSRF cookies.
- Replace demo accounts and shared passwords.
- Configure PostgreSQL with encrypted backups.
- Use SSO/MFA where supported by the organization.
- Add login throttling, monitoring, and alerting.
- Define object-level ownership and department-level visibility.
- Restrict and monitor Django administration.
- Add security headers and a content security policy.
- Define audit retention and immutable/external log storage.
- Run dependency, static-analysis, and vulnerability checks in CI.
- Complete an application security review before launch.

## 6. Reporting Security Issues

Do not publish sensitive vulnerabilities in a public issue. Report them privately to the repository owner or the organization responsible for the deployment, including reproduction steps, affected roles, impact, and suggested mitigation.
