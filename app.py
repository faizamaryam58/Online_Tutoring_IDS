
from flask import Flask, jsonify, request
from flask_cors import CORS
from auth.db import get_db_connection
from ids.sql_injection import detect_sql_injection
from alert_db import get_all_alerts, save_alert
from auth.login import authenticate_user
from ids.brute_force import detect_brute_force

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


@app.route("/api/security/alerts", methods=["GET"])
def security_alerts():
    alerts = get_all_alerts()

    return jsonify({
        "alerts": alerts,
        "total_alerts": len(alerts)
    })


if __name__ == "__main__":
    app.run(debug=True, port=5000)
