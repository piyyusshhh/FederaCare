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

def test_create_patient_success(client, user):
    headers = get_auth_headers(user)

    payload = {
        "date_of_birth": "2003-01-15",
        "gender": "Male",
        "blood_group": "O+",
        "height": "175",
        "weight": "70",
        "emergency_contact": "9876543210",
        "allergies": "None",
    }

    response = client.post(
        "/patients/",
        json=payload,
        headers=headers,
    )

    assert response.status_code == 200

    body = response.json()

    assert body["message"] == "Patient profile created successfully."

    assert body["data"]["blood_group"] == "O+"

    assert body["data"]["gender"] == "Male"

def test_create_patient_without_token(client):
    payload = {
        "date_of_birth": "2003-01-15",
        "gender": "Male",
        "blood_group": "O+",
        "height": "175",
        "weight": "70",
        "emergency_contact": "9876543210",
        "allergies": "None",
    }

    response = client.post(
        "/patients/",
        json=payload,
    )

    assert response.status_code == 401

def test_duplicate_patient_profile(client, user):
    headers = get_auth_headers(user)

    payload = {
        "date_of_birth": "2003-01-15",
        "gender": "Male",
        "blood_group": "O+",
        "height": "175",
        "weight": "70",
        "emergency_contact": "9876543210",
        "allergies": "None",
    }

    # First request
    response1 = client.post(
        "/patients/",
        json=payload,
        headers=headers,
    )

    assert response1.status_code == 200

    # Second request
    response2 = client.post(
        "/patients/",
        json=payload,
        headers=headers,
    )

    assert response2.status_code == 409

    body = response2.json()

    assert body["message"] == "Patient profile already exists."