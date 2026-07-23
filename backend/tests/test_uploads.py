import io


from tests.factories import (
    DoctorFactory,
    PatientFactory,
    UserFactory,
)


from tests.utils import get_auth_headers


def test_upload_file_success(client, db_session):
    # Admin user for authentication
    user = UserFactory(role="admin")

    # Separate users for patient and doctor
    patient_user = UserFactory(role="patient")
    doctor_user = UserFactory(role="doctor")

    db_session.add_all([user, patient_user, doctor_user])
    db_session.commit()

    # Create patient & doctor linked to their users
    patient = PatientFactory(
        user_id=patient_user.id
    )

    doctor = DoctorFactory(
        user_id=doctor_user.id
    )

    db_session.add_all([patient, doctor])
    db_session.commit()

    db_session.refresh(patient)
    db_session.refresh(doctor)

    headers = get_auth_headers(user)

    # Create medical record
    medical_record_response = client.post(
        "/medical-records",
        json={
            "patient_id": patient.id,
            "doctor_id": doctor.id,
            "diagnosis": "Flu",
            "prescription": "Medicine",
        },
        headers=headers,
    )

    assert medical_record_response.status_code == 201

    medical_record_id = medical_record_response.json()["id"]

    # Upload file
    response = client.post(
        f"/uploads/{medical_record_id}",
        files={
            "file": (
                "report.txt",
                io.BytesIO(b"Sample Medical Report"),
                "text/plain",
            )
        },
        headers=headers,
    )

    assert response.status_code == 200

    body = response.json()

    assert body["medical_record_id"] == medical_record_id
    assert body["file_name"] == "report.txt"
    assert body["file_type"] == "text/plain"

def test_upload_file_medical_record_not_found(client, db_session):
    user = UserFactory(role="admin")
    db_session.add(user)
    db_session.commit()

    headers = get_auth_headers(user)

    response = client.post(
        "/uploads/99999",
        files={
            "file": (
                "report.txt",
                io.BytesIO(b"Sample Medical Report"),
                "text/plain",
            )
        },
        headers=headers,
    )

    assert response.status_code == 404
    assert response.json()["message"] == "Medical record not found."

def test_get_uploaded_files(client, db_session):
    user = UserFactory(role="admin")

    patient_user = UserFactory(role="patient")
    doctor_user = UserFactory(role="doctor")

    db_session.add_all([user, patient_user, doctor_user])
    db_session.commit()

    patient = PatientFactory(user_id=patient_user.id)
    doctor = DoctorFactory(user_id=doctor_user.id)

    db_session.add_all([patient, doctor])
    db_session.commit()

    headers = get_auth_headers(user)

    medical_record = client.post(
        "/medical-records",
        json={
            "patient_id": patient.id,
            "doctor_id": doctor.id,
            "diagnosis": "Flu",
            "prescription": "Medicine",
        },
        headers=headers,
    )

    record_id = medical_record.json()["id"]

    client.post(
        f"/uploads/{record_id}",
        files={
            "file": (
                "report.txt",
                io.BytesIO(b"Test"),
                "text/plain",
            )
        },
        headers=headers,
    )

    response = client.get(
        f"/uploads/{record_id}",
        headers=headers,
    )

    assert response.status_code == 200
    assert len(response.json()) == 1

def test_get_uploaded_files_empty(client, db_session):
    user = UserFactory(role="admin")

    patient_user = UserFactory(role="patient")
    doctor_user = UserFactory(role="doctor")

    db_session.add_all([user, patient_user, doctor_user])
    db_session.commit()

    patient = PatientFactory(user_id=patient_user.id)
    doctor = DoctorFactory(user_id=doctor_user.id)

    db_session.add_all([patient, doctor])
    db_session.commit()

    headers = get_auth_headers(user)

    medical_record = client.post(
        "/medical-records",
        json={
            "patient_id": patient.id,
            "doctor_id": doctor.id,
            "diagnosis": "Healthy",
            "prescription": "None",
        },
        headers=headers,
    )

    record_id = medical_record.json()["id"]

    response = client.get(
        f"/uploads/{record_id}",
        headers=headers,
    )

    assert response.status_code == 200
    assert response.json() == []    

def test_multiple_uploaded_files(client, db_session):
    user = UserFactory(role="admin")

    patient_user = UserFactory(role="patient")
    doctor_user = UserFactory(role="doctor")

    db_session.add_all([user, patient_user, doctor_user])
    db_session.commit()

    patient = PatientFactory(user_id=patient_user.id)
    doctor = DoctorFactory(user_id=doctor_user.id)

    db_session.add_all([patient, doctor])
    db_session.commit()

    headers = get_auth_headers(user)

    medical_record = client.post(
        "/medical-records",
        json={
            "patient_id": patient.id,
            "doctor_id": doctor.id,
            "diagnosis": "Test",
            "prescription": "Test",
        },
        headers=headers,
    )

    record_id = medical_record.json()["id"]

    client.post(
        f"/uploads/{record_id}",
        files={
            "file": (
                "report1.txt",
                io.BytesIO(b"One"),
                "text/plain",
            )
        },
        headers=headers,
    )

    client.post(
        f"/uploads/{record_id}",
        files={
            "file": (
                "report2.txt",
                io.BytesIO(b"Two"),
                "text/plain",
            )
        },
        headers=headers,
    )

    response = client.get(
        f"/uploads/{record_id}",
        headers=headers,
    )

    assert response.status_code == 200
    assert len(response.json()) == 2    