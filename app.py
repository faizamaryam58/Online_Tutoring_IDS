from flask import Flask, jsonify
from flask_cors import CORS
from auth.db import get_db_connection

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

        cursor.execute("SELECT COUNT(*) FROM lessons WHERE status = 'Scheduled'")
        active_lessons = cursor.fetchone()[0]

        return jsonify({
            "total_users": total_users,
            "active_lessons": active_lessons,
            "database_status": "Online"
        })
    finally:
        cursor.close()
        conn.close()

if __name__ == "__main__":
    app.run(debug=True, port=5000)
