from app.core.security import create_access_token

def get_auth_headers(user):
    token = create_access_token(
        user_id=user.id,
        subject=user.email,
        role=user.role,
    )

    return {
        "Authorization": f"Bearer {token}"
    }

def test_create_user_success(client):
    payload = {
        "full_name": "John Doe",
        "email": "john@example.com",
        "password": "Password123"
    }

    response = client.post(
        "/users/",
        json=payload,
    )

    assert response.status_code == 200

    body = response.json()

    assert body["message"] == "User created successfully."

    assert body["data"]["email"] == payload["email"]

    assert body["data"]["full_name"] == payload["full_name"]

    assert "id" in body["data"]

def test_duplicate_email(client):
    payload = {
        "full_name": "John Doe",
        "email": "john@example.com",
        "password": "Password123"
    }

    # First registration
    client.post("/users/", json=payload)

    # Second registration with same email
    response = client.post("/users/", json=payload)

    assert response.status_code == 409

    body = response.json()

    assert body["message"] == "Email already exists."    

def test_login_success(client):
    payload = {
        "full_name": "John Doe",
        "email": "john@example.com",
        "password": "Password123",
    }

    # Register user
    client.post("/users/", json=payload)

    # Login
    response = client.post(
        "/users/login",
        json={
            "email": payload["email"],
            "password": payload["password"],
        },
    )

    assert response.status_code == 200

    body = response.json()

    assert body["message"] == "Login successful."

    assert "access_token" in body["data"]

    assert body["data"]["token_type"] == "bearer"

def test_login_wrong_password(client):
    payload = {
        "full_name": "John Doe",
        "email": "john@example.com",
        "password": "Password123",
    }

    client.post("/users/", json=payload)

    response = client.post(
        "/users/login",
        json={
            "email": payload["email"],
            "password": "WrongPassword",
        },
    )

    assert response.status_code == 401

    body = response.json()

    assert body["message"] == "Invalid email or password."

def test_login_unknown_email(client):
    response = client.post(
        "/users/login",
        json={
            "email": "unknown@example.com",
            "password": "Password123",
        },
    )

    assert response.status_code == 401

    body = response.json()

    assert body["message"] == "Invalid email or password."

def test_me_without_token(client):
    response = client.get("/users/me")

    assert response.status_code == 401

def test_me_with_token(client, user):
    headers = get_auth_headers(user)

    response = client.get(
        "/users/me",
        headers=headers,
    )

    assert response.status_code == 200

    body = response.json()

    assert body["email"] == user.email
    assert body["role"] == "patient"

def test_admin_requires_admin_role(client, user):
    headers = get_auth_headers(user)

    response = client.get(
        "/users/admin",
        headers=headers,
    )

    assert response.status_code == 403

    body = response.json()

    assert body["detail"] == "Access denied."

def test_staff_requires_doctor_or_admin(client, user):
    headers = get_auth_headers(user)

    response = client.get(
        "/users/staff",
        headers=headers,
    )

    assert response.status_code == 403

    body = response.json()

    assert body["detail"] == "Access denied."

def test_admin_can_access_admin_route(client, db_session):
    from tests.factories import UserFactory

    admin = UserFactory(role="admin")

    db_session.add(admin)
    db_session.commit()
    db_session.refresh(admin)

    headers = get_auth_headers(admin)

    response = client.get(
        "/users/admin",
        headers=headers,
    )

    assert response.status_code == 200

    body = response.json()

    assert body["message"] == "Welcome Admin!"                