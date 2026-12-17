from flask import Flask, jsonify, request
from flask_cors import CORS

from auth.db import get_db_connection
from auth.login import authenticate_user

from ids.sql_injection import detect_sql_injection
from ids.brute_force import detect_brute_force
from ids.unauthorized_access import detect_unauthorized_access

from alert_db import get_all_alerts, save_alert


app = Flask(__name__)
CORS(app)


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
