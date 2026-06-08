# Project Plan

## 1. Objective

Build a realistic, maintainable CRM and operations platform that gives each role a focused workspace while preserving shared customer context and enforcing privileges on the server.

The platform should support the full customer lifecycle:

```text
Account and contact -> opportunity -> service work -> delivery -> invoice -> governance
```

## 2. Current Baseline

The first Django release is complete and includes:

- Persistent CRM and operational records
- Authentication with administrator, supervisor, employee, and intern roles
- Central role and action policy
- Sales, service, delivery, finance, governance, and overview dashboards
- Record creation, ticket resolution, and deal approval workflows
- Allowed and denied action audit events
- Django administration and repeatable demo data
- Automated permission and dashboard tests

## 3. Delivery Principles

- Enforce authorization on every protected server operation.
- Prefer clear operational modules over many shallow feature pages.
- Keep customer, ownership, and workflow relationships explicit.
- Record privileged decisions and denied access attempts.
- Add complexity only when a real business workflow requires it.
- Treat reporting, data quality, and auditability as product capabilities.

## 4. Roadmap

### Phase 1: Foundation - Complete

- Django project and persistent database
- Custom user model and four CRM roles
- Core sales, service, delivery, finance, and audit models
- Role-aware dashboards and navigation
- Core workflow actions and tests

### Phase 2: Operational Depth

- Add record detail and edit views
- Add comments, attachments, and activity timelines
- Add configurable priorities, statuses, and SLA policies
- Add search, filtering, pagination, and CSV export
- Add deal products/services and invoice line items
- Add task completion and reassignment workflows
- Add richer audit metadata and reporting filters

**Exit criteria:** teams can manage daily CRM work without using Django administration for routine changes.

### Phase 3: Management And Automation

- Add team-level dashboards and saved reports
- Add notifications and approval escalation
- Add configurable workflow rules and scheduled jobs
- Add customer health, pipeline forecast, and SLA analytics
- Add document management and knowledge articles
- Add integration event model and retry handling

**Exit criteria:** supervisors can operate by exception and measure performance from the CRM.

### Phase 4: Production Hardening

- Move to PostgreSQL
- Add environment-based settings and secret management
- Add SSO or organization-approved identity provider
- Add object-level access where account ownership requires it
- Add immutable or externalized audit retention
- Add monitoring, alerting, backups, restore testing, and CI/CD
- Complete security review and load testing

**Exit criteria:** the platform meets the organization’s security, availability, recovery, and support requirements.

## 5. Near-Term Backlog

| Priority | Item | Business Value |
|---|---|---|
| P0 | Production settings and environment variables | Prevent unsafe deployment defaults |
| P0 | PostgreSQL and backup procedure | Improve durability and recovery |
| P1 | Detail/edit views and object history | Complete daily record workflows |
| P1 | Search, filters, and pagination | Make larger datasets usable |
| P1 | Object-level ownership policy | Limit access within visible operations |
| P1 | Audit export and retention policy | Support compliance and investigations |
| P2 | Notifications and escalations | Improve SLA and approval response |
| P2 | Reporting and saved dashboards | Improve management visibility |
| P2 | Integration framework | Connect email, ERP, accounting, and analytics |

## 6. Risks And Mitigations

| Risk | Impact | Mitigation |
|---|---|---|
| Broad CRM scope creates shallow modules | Low adoption and fragile workflows | Prioritize end-to-end workflows and measurable outcomes |
| Role permissions become inconsistent | Unauthorized access | Keep one policy source and test every protected operation |
| Demo defaults reach production | Security exposure | Separate production settings and deployment checklist |
| Audit data is editable in the primary database | Reduced assurance | Restrict access and plan immutable/external retention |
| SQLite is used beyond local development | Concurrency and recovery limits | Migrate to managed PostgreSQL before production |
| Data ownership rules are underspecified | Excessive visibility | Define department, team, and account-level access requirements |

## 7. Quality Strategy

- Unit-test role/action policy behavior.
- Integration-test protected dashboards and workflow actions.
- Verify migration consistency in CI.
- Add regression tests for every reported authorization issue.
- Add browser-level tests for critical user journeys as the UI grows.
- Review performance when list views exceed realistic operating volumes.

## 8. Definition Of Done

A feature is done when:

- The workflow and role behavior are documented.
- Server-side authorization is enforced.
- Input is validated.
- Important actions create audit events.
- Tests cover success and denied-access paths.
- Migrations are included and consistent.
- Operational or deployment impacts are documented.
