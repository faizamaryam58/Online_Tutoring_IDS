from datetime import datetime, timedelta
from alert_db import save_alert

failed_attempts = {}


def detect_brute_force(ip_address):
    now = datetime.now()

    if ip_address not in failed_attempts:
        failed_attempts[ip_address] = []

    failed_attempts[ip_address].append(now)

    time_limit = now - timedelta(minutes=2)

    failed_attempts[ip_address] = [
        attempt for attempt in failed_attempts[ip_address]
        if attempt >= time_limit
    ]

    if len(failed_attempts[ip_address]) > 3:
        save_alert(
            "Brute Force Attack",
            "Unknown",
            ip_address,
            "More than 3 failed login attempts within 2 minutes",
            "High"
        )
        return True

    return False