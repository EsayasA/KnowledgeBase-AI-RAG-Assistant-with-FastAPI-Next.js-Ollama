# users.py

users_db = {}

def create_user(email: str, hashed_password: str, role: str = "user"):
    users_db[email] = {
        "email": email,
        "hashed_password": hashed_password,
        "role": role,
    }
    return users_db[email]

def get_user(email: str):
    return users_db.get(email)