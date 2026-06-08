from .models import User

ROLE_OPERATIONS = {
    User.Role.ADMIN: {"sales", "service", "delivery", "finance", "governance"},
    User.Role.SUPERVISOR: {"sales", "service", "delivery", "finance", "governance"},
    User.Role.EMPLOYEE: {"sales", "service", "delivery"},
    User.Role.INTERN: {"sales", "service"},
}

ROLE_ACTIONS = {
    User.Role.ADMIN: {"create", "edit", "approve", "resolve", "export", "manage_users"},
    User.Role.SUPERVISOR: {"create", "edit", "approve", "resolve", "export"},
    User.Role.EMPLOYEE: {"create", "edit", "resolve"},
    User.Role.INTERN: set(),
}


def can_access(user, operation):
    return user.is_authenticated and operation in ROLE_OPERATIONS.get(user.role, set())


def can(user, action):
    return user.is_authenticated and action in ROLE_ACTIONS.get(user.role, set())
