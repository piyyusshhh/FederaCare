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

def test_create_doctor_success(client, user):
    headers = get_auth_headers(user)

    payload = {
        "specialization": "Cardiologist",
        "experience": 10,
        "qualification": "MBBS, MD",
        "consultation_fee": 1000,
        "availability": "Mon-Fri",
    }

    response = client.post(
        "/doctors/",
        json=payload,
        headers=headers,
    )

    assert response.status_code == 200

    body = response.json()
    print(body)

    assert body["message"] == "Doctor profile created successfully."
    assert body["data"]["specialization"] == "Cardiologist"

def test_duplicate_doctor_profile(client, user):
    headers = get_auth_headers(user)

    payload = {
        "specialization": "Cardiologist",
        "experience": 10,
        "qualification": "MBBS, MD",
        "consultation_fee": 1000,
        "availability": "Mon-Fri",
    }

    response1 = client.post(
        "/doctors/",
        json=payload,
        headers=headers,
    )

    assert response1.status_code == 200

    response2 = client.post(
        "/doctors/",
        json=payload,
        headers=headers,
    )

    assert response2.status_code == 409

    body = response2.json()

    assert body["message"] == "Doctor profile already exists."

def test_create_doctor_without_token(client):
    payload = {
        "specialization": "Cardiologist",
        "experience": 10,
        "qualification": "MBBS, MD",
        "consultation_fee": 1000,
        "availability": "Mon-Fri",
    }

    response = client.post(
        "/doctors/",
        json=payload,
    )

    assert response.status_code == 401

