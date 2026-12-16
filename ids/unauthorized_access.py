SENSITIVE_TABLES = [
    "users",
    "students",
    "tutors",
    "payments"
]


def detect_unauthorized_access(username, role, table_name):
    if role == "Admin":
        return False

    if table_name.lower() in SENSITIVE_TABLES:
        return True

    return False
