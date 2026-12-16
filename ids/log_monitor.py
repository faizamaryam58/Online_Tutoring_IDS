import os


def read_postgresql_logs(log_file_path):
    if not os.path.exists(log_file_path):
        print("PostgreSQL log file not found.")
        return []

    with open(log_file_path, "r", encoding="utf-8", errors="ignore") as file:
        logs = file.readlines()

    return logs


def detect_failed_logins(logs):
    failed_logins = []

    for line in logs:
        if "password authentication failed" in line.lower():
            failed_logins.append(line.strip())

    return failed_logins


def detect_privilege_changes(logs):
    privilege_events = []

    suspicious_keywords = [
        "GRANT",
        "REVOKE",
        "ALTER ROLE",
        "CREATE ROLE",
        "SET ROLE"
    ]

    for line in logs:
        if any(keyword in line.upper() for keyword in suspicious_keywords):
            privilege_events.append(line.strip())

    return privilege_events

def monitor_postgresql_logs(log_file_path):
    logs = read_postgresql_logs(log_file_path)
    failed_logins = detect_failed_logins(logs)
    privilege_events = detect_privilege_changes(logs)

    return {
        "failed_logins": failed_logins,
        "privilege_changes": privilege_events
    }
