from .policy import ROLE_OPERATIONS, can


def navigation(request):
    if not request.user.is_authenticated:
        return {}
    return {
        "available_operations": ROLE_OPERATIONS.get(request.user.role, set()),
        "can_create": can(request.user, "create"),
        "can_approve": can(request.user, "approve"),
        "can_resolve": can(request.user, "resolve"),
    }
