# CRM Studio Documentation

This directory describes the system as implemented and the recommended path toward a production CRM.

## Documents

| Document | Purpose |
|---|---|
| [Project Plan](PROJECT_PLAN.md) | Scope, milestones, priorities, risks, and delivery roadmap |
| [Architecture](ARCHITECTURE.md) | Components, data model, request flows, and design decisions |
| [Security And Permissions](SECURITY.md) | Authentication, authorization, audit behavior, and security backlog |
| [Operations And Deployment](OPERATIONS.md) | Local setup, validation, deployment, backup, and support guidance |

## Documentation Principles

- Current behavior and future plans are kept separate.
- Access-control claims refer to server-side enforcement, not UI visibility alone.
- Production recommendations are explicit where the local implementation is intentionally simple.
- Architectural changes should update these documents in the same pull request.
