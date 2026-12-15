ROLES = {
    "Admin": ["manage_users", "view_all_data", "manage_system"],
    "Tutor": ["view_lessons", "manage_own_lessons"],
    "Student": ["view_own_lessons", "view_own_payments"]
}
def has_permission(role, permission):
    return permission in ROLES.get(role, [])