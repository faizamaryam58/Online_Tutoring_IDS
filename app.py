
from flask import Flask, jsonify, request
from flask_cors import CORS
from auth.db import get_db_connection
from ids.sql_injection import detect_sql_injection
from alert_db import get_all_alerts, save_alert
from auth.login import authenticate_user
from ids.brute_force import detect_brute_force
from ids.unauthorized_access import detect_unauthorized_access
from ids.privilege_escalation import detect_privilege_escalation
from ids.anomaly_detection import detect_anomaly
from ids.log_monitor import monitor_postgresql_logs

app = Flask(__name__)
CORS(app)

@app.route("/api/login", methods=["POST"])
def login():
    data = request.get_json(silent=True) or {}

    email = data.get("email", "")
    password = data.get("password", "")

    if not email or not password:
        return jsonify({
            "error": "Email and password are required."
        }), 400

    user = authenticate_user(email, password)

    if user:
        return jsonify({
            "status": "success",
            "message": "Login successful!",
            "user": user
        }), 200

    ip_address = request.remote_addr or "Unknown"
    is_brute_force = detect_brute_force(ip_address)

    return jsonify({
        "status": "error",
        "message": (
            "Brute Force Attack detected!"
            if is_brute_force
            else "Invalid email or password."
        )
    }), 401



@app.route("/api/health", methods=["GET"])
def health():
    return jsonify({
        "status": "success",
        "message": "Edu Sentinel API is running!"
    })


@app.route("/api/dashboard/stats", methods=["GET"])
def dashboard_stats():
    conn = get_db_connection()
    cursor = conn.cursor()

    try:
        cursor.execute("SELECT COUNT(*) FROM users")
        total_users = cursor.fetchone()[0]

        cursor.execute(
            "SELECT COUNT(*) FROM lessons WHERE status = 'Scheduled'"
        )
        active_lessons = cursor.fetchone()[0]

        return jsonify({
            "total_users": total_users,
            "active_lessons": active_lessons,
            "database_status": "Online"
        })

    finally:
        cursor.close()
        conn.close()


@app.route("/api/security/scan", methods=["POST"])
def scan_sql_query():
    data = request.get_json(silent=True) or {}
    query = data.get("query", "")

    if not isinstance(query, str) or not query.strip():
        return jsonify({
            "error": "Please provide a valid SQL query."
        }), 400

    is_suspicious = detect_sql_injection(query)

    if is_suspicious:
        save_alert(
            "SQL Injection",
            "test_user",
            request.remote_addr,
            "Suspicious SQL query detected",
            "High"
        )

    return jsonify({
        "suspicious": is_suspicious,
        "message": (
            "SQL Injection detected!"
            if is_suspicious
            else "No suspicious pattern detected."
        )
    })

@app.route("/api/security/unauthorized-access", methods=["POST"])
def scan_unauthorized_access():
    data = request.get_json(silent=True) or {}

    username = data.get("username", "")
    role = data.get("role", "")
    table_name = data.get("table_name", "")

    if not username or not role or not table_name:
        return jsonify({
            "error": "Username, role and table name are required."
        }), 400

    is_unauthorized = detect_unauthorized_access(
        username,
        role,
        table_name,
        request.remote_addr
    )

    return jsonify({
        "unauthorized": is_unauthorized,
        "message": (
            "Unauthorized access detected!"
            if is_unauthorized
            else "Access is allowed."
        )
    })
@app.route("/api/security/privilege-escalation", methods=["POST"])
def scan_privilege_escalation():
    data = request.get_json(silent=True) or {}

    query = data.get("query", "")
    username = data.get("username", "Unknown")

    if not query:
        return jsonify({
            "error": "Query is required."
        }), 400

    is_suspicious = detect_privilege_escalation(query)

    if is_suspicious:
        save_alert(
            "Privilege Escalation",
            username,
            request.remote_addr,
            f"Suspicious privilege command detected: {query}",
            "High"
        )

    return jsonify({
        "detected": is_suspicious,
        "message": (
            "Privilege Escalation detected!"
            if is_suspicious
            else "No privilege escalation detected."
        )
    })
@app.route("/api/security/anomaly", methods=["POST"])
def scan_anomaly():
    data = request.get_json(silent=True) or {}

    values = data.get("values", [])
    username = data.get("username", "Unknown")

    if not isinstance(values, list) or len(values) < 2:
        return jsonify({
            "error": "At least two numeric values are required."
        }), 400

    try:
        values = [float(value) for value in values]
    except (ValueError, TypeError):
        return jsonify({
            "error": "All values must be numeric."
        }), 400

    anomalies = detect_anomaly(values)

    if anomalies:
        save_alert(
            "Statistical Anomaly",
            username,
            request.remote_addr,
            f"Unusual activity detected. Anomalous values: {anomalies}",
            "Medium"
        )

    return jsonify({
        "detected": bool(anomalies),
        "anomalies": anomalies,
        "message": (
            "Statistical anomaly detected!"
            if anomalies
            else "No anomaly detected."
        )
    })
@app.route("/api/security/postgresql-logs", methods=["GET"])
def scan_postgresql_logs():
    log_file_path = r"C:\Program Files\PostgreSQL\19\data\log\postgresql-2026-12-16_000000.log"

    result = monitor_postgresql_logs(log_file_path)

    if result["failed_logins"] or result["privilege_changes"]:
        save_alert(
            "PostgreSQL Log Activity",
            "Unknown",
            request.remote_addr,
            f"Failed logins: {len(result['failed_logins'])}, "
            f"Privilege changes: {len(result['privilege_changes'])}",
            "High"
        )

    return jsonify(result)

@app.route("/api/security/alerts", methods=["GET"])
def security_alerts():
    alerts = get_all_alerts()

    return jsonify({
        "alerts": alerts,
        "total_alerts": len(alerts)
    })


if __name__ == "__main__":
    app.run(debug=True, port=5000)
