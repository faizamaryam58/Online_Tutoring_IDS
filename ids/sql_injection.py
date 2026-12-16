import re

SQL_INJECTION_PATTERNS = [
    r"\bOR\s+1\s*=\s*1\b",
    r"\bUNION\s+SELECT\b",
    r"--",
    r"/\*",
    r"\bDROP\s+TABLE\b",
    r"\bDELETE\s+FROM\b",
]


def detect_sql_injection(query):
    for pattern in SQL_INJECTION_PATTERNS:
        if re.search(pattern, query, re.IGNORECASE):
            return True

    return False
