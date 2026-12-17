
from alert_db import save_alert

SENSITIVE_TABLES = [
    "users",
    "students",
    "tutors",
    "payments"
]


def detect_unauthorized_access(username, role, table_name, ip_address="Unknown"):
    if role == "Admin":
        return False

    if table_name.lower() in SENSITIVE_TABLES:
        save_alert(
            "Unauthorized Access",
            username,
            ip_address,
            f"{role} user attempted to access sensitive table: {table_name}",
            "High"
        )
        return True

    return False
