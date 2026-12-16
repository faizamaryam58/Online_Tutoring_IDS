import re

PRIVILEGE_PATTERNS = [
    r"\bGRANT\b",
    r"\bREVOKE\b",
    r"\bALTER\s+ROLE\b",
    r"\bCREATE\s+ROLE\b",
    r"\bSET\s+ROLE\b"
]


def detect_privilege_escalation(query):
    for pattern in PRIVILEGE_PATTERNS:
        if re.search(pattern, query, re.IGNORECASE):
            return True

    return False
