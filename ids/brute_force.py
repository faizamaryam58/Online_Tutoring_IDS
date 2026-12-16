from datetime import datetime, timedelta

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

    return len(failed_attempts[ip_address]) > 3
