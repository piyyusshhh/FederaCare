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

def test_create_hospital_success(client):
    payload = {
        "name": "Apollo Hospital",
        "hospital_type": "Private",
        "address": "MG Road",
        "city": "Bangalore",
        "state": "Karnataka",
        "phone": "9876543210",
        "email": "apollo@test.com",
        "total_beds": 500,
        "emergency_available": True,
    }

    response = client.post(
        "/hospitals/",
        json=payload,
    )

    assert response.status_code == 200

    body = response.json()

    assert body["message"] == "Hospital created successfully."
    assert body["data"]["name"] == "Apollo Hospital"

def test_duplicate_hospital_email(client):
    payload = {
        "name": "Apollo Hospital",
        "hospital_type": "Private",
        "address": "MG Road",
        "city": "Bangalore",
        "state": "Karnataka",
        "phone": "9876543210",
        "email": "apollo@test.com",
        "total_beds": 500,
        "emergency_available": True,
    }

    response1 = client.post(
        "/hospitals/",
        json=payload,
    )

    assert response1.status_code == 200

    response2 = client.post(
        "/hospitals/",
        json=payload,
    )

    assert response2.status_code == 409

    body = response2.json()

    assert body["message"] == "Hospital email already exists."

def test_duplicate_hospital_name(client):
    payload1 = {
        "name": "Apollo Hospital",
        "hospital_type": "Private",
        "address": "MG Road",
        "city": "Bangalore",
        "state": "Karnataka",
        "phone": "9876543210",
        "email": "apollo@test.com",
        "total_beds": 500,
        "emergency_available": True,
    }

    payload2 = {
        "name": "Apollo Hospital",
        "hospital_type": "Private",
        "address": "Brigade Road",
        "city": "Bangalore",
        "state": "Karnataka",
        "phone": "9999999999",
        "email": "apollo2@test.com",
        "total_beds": 300,
        "emergency_available": False,
    }

    client.post(
        "/hospitals/",
        json=payload1,
    )

    response = client.post(
        "/hospitals/",
        json=payload2,
    )

    assert response.status_code == 409

    body = response.json()

    assert body["message"] == "Hospital already exists."

    
                