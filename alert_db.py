
import sqlite3


def get_alert_db_connection():
    conn = sqlite3.connect("alerts.db")
    conn.row_factory = sqlite3.Row
    return conn

def create_alert_table():
    conn = get_alert_db_connection()
    cursor = conn.cursor()

    cursor.execute("""
        CREATE TABLE IF NOT EXISTS security_alerts (
            alert_id INTEGER PRIMARY KEY AUTOINCREMENT,
            alert_type TEXT NOT NULL,
            username TEXT,
            ip_address TEXT,
            description TEXT NOT NULL,
            severity TEXT NOT NULL,
            timestamp DATETIME DEFAULT CURRENT_TIMESTAMP
        )
    """)

    conn.commit()
    conn.close()

def save_alert(alert_type, username, ip_address, description, severity):
    conn = get_alert_db_connection()
    cursor = conn.cursor()

    cursor.execute("""
        INSERT INTO security_alerts
        (alert_type, username, ip_address, description, severity)
        VALUES (?, ?, ?, ?, ?)
    """, (alert_type, username, ip_address, description, severity))

    conn.commit()
    conn.close()


def get_all_alerts():
    conn = get_alert_db_connection()
    cursor = conn.cursor()

    cursor.execute("""
        SELECT * FROM security_alerts
        ORDER BY timestamp DESC
    """)

    alerts = cursor.fetchall()
    conn.close()

    return [dict(alert) for alert in alerts]
