from auth.db import get_db_connection
from auth.security import verify_password

def authenticate_user(email, password):
    conn = get_db_connection()
    cursor = conn.cursor()
    try:
        cursor.execute(
            """
            SELECT user_id, full_name, email, password_hash, role
            FROM users
            WHERE email = %s
            """,
            (email,)
        )

        user = cursor.fetchone()

        if user and verify_password(password, user[3]):
            return {
                "user_id": user[0],
                "full_name": user[1],
                "email": user[2],
                "role": user[4]
            }

        return None

    finally:
        cursor.close()
        conn.close()