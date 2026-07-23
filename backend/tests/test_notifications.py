from tests.utils import get_auth_headers
from tests.factories import UserFactory

def test_create_notification_success(client, db_session):
    user = UserFactory()
    db_session.add(user)
    db_session.commit()
    db_session.refresh(user)

    headers = get_auth_headers(user)

    response = client.post(
        "/notifications",
        json={
            "user_id": user.id,
            "title": "Appointment Reminder",
            "message": "You have an appointment tomorrow.",
        },
        headers=headers,
    )

    assert response.status_code == 201

    body = response.json()

    assert body["user_id"] == user.id
    assert body["title"] == "Appointment Reminder"
    assert body["message"] == "You have an appointment tomorrow."


def test_create_notification_user_not_found(client, user):
    headers = get_auth_headers(user)

    response = client.post(
        "/notifications",
        json={
            "user_id": 99999,
            "title": "Appointment Reminder",
            "message": "You have an appointment tomorrow.",
        },
        headers=headers,
    )

    assert response.status_code == 404
    assert response.json()["message"] == "User not found."        

def test_get_notification_by_id(client, db_session):
    user = UserFactory()
    db_session.add(user)
    db_session.commit()
    db_session.refresh(user)

    headers = get_auth_headers(user)

    create_response = client.post(
        "/notifications",
        json={
            "user_id": user.id,
            "title": "Reminder",
            "message": "Test notification",
        },
        headers=headers,
    )

    assert create_response.status_code == 201

    notification_id = create_response.json()["id"]

    response = client.get(
        f"/notifications/{notification_id}",
        headers=headers,
    )

    assert response.status_code == 200

    body = response.json()

    assert body["id"] == notification_id
    assert body["title"] == "Reminder"    

def test_get_user_notifications(client, db_session):
    user = UserFactory()
    db_session.add(user)
    db_session.commit()
    db_session.refresh(user)

    headers = get_auth_headers(user)

    client.post(
        "/notifications",
        json={
            "user_id": user.id,
            "title": "Notification 1",
            "message": "First",
        },
        headers=headers,
    )

    client.post(
        "/notifications",
        json={
            "user_id": user.id,
            "title": "Notification 2",
            "message": "Second",
        },
        headers=headers,
    )

    response = client.get(
        f"/notifications/user/{user.id}",
        headers=headers,
    )

    assert response.status_code == 200

    body = response.json()

    assert len(body) >= 2    

def test_mark_notification_as_read(client, db_session):
    user = UserFactory()
    db_session.add(user)
    db_session.commit()
    db_session.refresh(user)

    headers = get_auth_headers(user)

    create_response = client.post(
        "/notifications",
        json={
            "user_id": user.id,
            "title": "Unread Notification",
            "message": "Please read this.",
        },
        headers=headers,
    )

    assert create_response.status_code == 201

    notification_id = create_response.json()["id"]

    response = client.put(
        f"/notifications/{notification_id}",
        json={
            "is_read": True,
        },
        headers=headers,
    )

    assert response.status_code == 200
    assert response.json()["is_read"] is True    

def test_mark_notification_empty_update(client, db_session):
    user = UserFactory()
    db_session.add(user)
    db_session.commit()
    db_session.refresh(user)

    headers = get_auth_headers(user)

    create_response = client.post(
        "/notifications",
        json={
            "user_id": user.id,
            "title": "Notification",
            "message": "Testing",
        },
        headers=headers,
    )

    notification_id = create_response.json()["id"]

    response = client.put(
        f"/notifications/{notification_id}",
        json={},
        headers=headers,
    )

    assert response.status_code == 400
    assert response.json()["message"] == "No fields provided for update."   

def test_delete_notification(client, db_session):
    user = UserFactory()
    db_session.add(user)
    db_session.commit()
    db_session.refresh(user)

    headers = get_auth_headers(user)

    create_response = client.post(
        "/notifications",
        json={
            "user_id": user.id,
            "title": "Delete Me",
            "message": "Temporary notification",
        },
        headers=headers,
    )

    notification_id = create_response.json()["id"]

    response = client.delete(
        f"/notifications/{notification_id}",
        headers=headers,
    )

    assert response.status_code == 200
    assert (
        response.json()["message"]
        == "Notification deleted successfully."
    )     

def test_get_notification_not_found(client, user):
    headers = get_auth_headers(user)

    response = client.get(
        "/notifications/99999",
        headers=headers,
    )

    assert response.status_code == 404
    assert response.json()["message"] == "Notification not found."    