
from flask import Flask, jsonify, request
from flask_cors import CORS
from auth.db import get_db_connection
from ids.sql_injection import detect_sql_injection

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


@app.route("/api/security/scan", methods=["POST"])
def scan_sql_query():
    data = request.get_json(silent=True) or {}
    query = data.get("query", "")

    if not isinstance(query, str) or not query.strip():
        return jsonify({
            "error": "Please provide a valid SQL query."
        }), 400

    is_suspicious = detect_sql_injection(query)

    return jsonify({
        "suspicious": is_suspicious,
        "message": (
            "SQL Injection detected!"
            if is_suspicious
            else "No suspicious pattern detected."
        )
    })


if __name__ == "__main__":
    app.run(debug=True, port=5000)
