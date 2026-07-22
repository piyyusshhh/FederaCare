from datetime import date, timedelta

from tests.factories import (
    DoctorFactory,
    HospitalFactory,
    PatientFactory,
)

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

 

def test_create_medical_record_success(client, db_session, user):
    headers = get_auth_headers(user)

    patient = PatientFactory(user_id=user.id)
    db_session.add(patient)

    hospital = HospitalFactory()
    db_session.add(hospital)
    db_session.commit()
    db_session.refresh(hospital)

    doctor_user = user.__class__(
        full_name="Medical Doctor",
        email="medicaldoctor@test.com",
        hashed_password=user.hashed_password,
        role="doctor",
        is_active=True,
    )
    db_session.add(doctor_user)
    db_session.commit()
    db_session.refresh(doctor_user)

    doctor = DoctorFactory(
        user_id=doctor_user.id,
        hospital_id=hospital.id,
    )
    db_session.add(doctor)
    db_session.commit()
    db_session.refresh(doctor)

    payload = {
        "patient_id": patient.id,
        "doctor_id": doctor.id,
        "diagnosis": "Viral Fever",
        "prescription": "Paracetamol",
        "notes": "Drink plenty of fluids",
        "follow_up_date": str(date.today() + timedelta(days=7)),
    }

    response = client.post(
        "/medical-records",
        json=payload,
        headers=headers,
    )

    assert response.status_code == 201

    body = response.json()

    assert body["patient_id"] == patient.id
    assert body["doctor_id"] == doctor.id
    assert body["diagnosis"] == "Viral Fever"

def test_create_medical_record_patient_not_found(client, user):
    headers = get_auth_headers(user)

    payload = {
        "patient_id": 99999,
        "doctor_id": 99999,
        "diagnosis": "Viral Fever",
        "prescription": "Paracetamol",
        "notes": "Test",
        "follow_up_date": str(date.today() + timedelta(days=7)),
    }

    response = client.post(
        "/medical-records",
        json=payload,
        headers=headers,
    )

    assert response.status_code == 404

    body = response.json()

    assert body["message"] == "Patient not found."

def test_create_medical_record_doctor_not_found(client, db_session, user):
    headers = get_auth_headers(user)

    patient = PatientFactory(user_id=user.id)
    db_session.add(patient)
    db_session.commit()
    db_session.refresh(patient)

    payload = {
        "patient_id": patient.id,
        "doctor_id": 99999,
        "diagnosis": "Viral Fever",
        "prescription": "Paracetamol",
        "notes": "Test",
        "follow_up_date": str(date.today() + timedelta(days=7)),
    }

    response = client.post(
        "/medical-records",
        json=payload,
        headers=headers,
    )

    assert response.status_code == 404
    assert response.json()["message"] == "Doctor not found."        

def test_create_medical_record_empty_diagnosis(client, db_session, user):
    headers = get_auth_headers(user)

    patient = PatientFactory(user_id=user.id)
    db_session.add(patient)

    hospital = HospitalFactory()
    db_session.add(hospital)
    db_session.commit()
    db_session.refresh(hospital)

    doctor_user = user.__class__(
        full_name="Doctor Empty Diagnosis",
        email="doctor_empty@test.com",
        hashed_password=user.hashed_password,
        role="doctor",
        is_active=True,
    )
    db_session.add(doctor_user)
    db_session.commit()
    db_session.refresh(doctor_user)

    doctor = DoctorFactory(
        user_id=doctor_user.id,
        hospital_id=hospital.id,
    )
    db_session.add(doctor)
    db_session.commit()
    db_session.refresh(doctor)

    payload = {
        "patient_id": patient.id,
        "doctor_id": doctor.id,
        "diagnosis": "   ",
        "prescription": "Paracetamol",
        "notes": "Test",
        "follow_up_date": str(date.today() + timedelta(days=7)),
    }

    response = client.post(
        "/medical-records",
        json=payload,
        headers=headers,
    )

    assert response.status_code == 400
    assert response.json()["message"] == "Diagnosis cannot be empty."    

def test_create_medical_record_follow_up_date_in_past(client, db_session, user):
    headers = get_auth_headers(user)

    patient = PatientFactory(user_id=user.id)
    db_session.add(patient)

    hospital = HospitalFactory()
    db_session.add(hospital)
    db_session.commit()
    db_session.refresh(hospital)

    doctor_user = user.__class__(
        full_name="Doctor FollowUp",
        email="doctor_followup@test.com",
        hashed_password=user.hashed_password,
        role="doctor",
        is_active=True,
    )
    db_session.add(doctor_user)
    db_session.commit()
    db_session.refresh(doctor_user)

    doctor = DoctorFactory(
        user_id=doctor_user.id,
        hospital_id=hospital.id,
    )
    db_session.add(doctor)
    db_session.commit()
    db_session.refresh(doctor)

    payload = {
        "patient_id": patient.id,
        "doctor_id": doctor.id,
        "diagnosis": "Viral Fever",
        "prescription": "Paracetamol",
        "notes": "Routine Check",
        "follow_up_date": str(date.today() - timedelta(days=1)),
    }

    response = client.post(
        "/medical-records",
        json=payload,
        headers=headers,
    )

    assert response.status_code == 400
    assert (
        response.json()["message"]
        == "Follow-up date cannot be in the past."
    )    

def test_get_medical_record_by_id(client, db_session, user):
    headers = get_auth_headers(user)

    patient = PatientFactory(user_id=user.id)
    db_session.add(patient)

    hospital = HospitalFactory()
    db_session.add(hospital)
    db_session.commit()
    db_session.refresh(hospital)

    doctor_user = user.__class__(
        full_name="Doctor Record",
        email="doctor_record@test.com",
        hashed_password=user.hashed_password,
        role="doctor",
        is_active=True,
    )
    db_session.add(doctor_user)
    db_session.commit()
    db_session.refresh(doctor_user)

    doctor = DoctorFactory(
        user_id=doctor_user.id,
        hospital_id=hospital.id,
    )
    db_session.add(doctor)
    db_session.commit()
    db_session.refresh(doctor)

    create_response = client.post(
        "/medical-records",
        json={
            "patient_id": patient.id,
            "doctor_id": doctor.id,
            "diagnosis": "Malaria",
            "prescription": "Medication",
            "notes": "Observation",
            "follow_up_date": str(date.today() + timedelta(days=5)),
        },
        headers=headers,
    )

    assert create_response.status_code == 201

    record_id = create_response.json()["id"]

    response = client.get(
        f"/medical-records/{record_id}",
        headers=headers,
    )

    assert response.status_code == 200

    body = response.json()

    assert body["id"] == record_id
    assert body["diagnosis"] == "Malaria"    

def test_update_medical_record(client, db_session, user):
    headers = get_auth_headers(user)

    patient = PatientFactory(user_id=user.id)
    db_session.add(patient)

    hospital = HospitalFactory()
    db_session.add(hospital)
    db_session.commit()
    db_session.refresh(hospital)

    doctor_user = user.__class__(
        full_name="Doctor Update",
        email="doctor_update@test.com",
        hashed_password=user.hashed_password,
        role="doctor",
        is_active=True,
    )
    db_session.add(doctor_user)
    db_session.commit()
    db_session.refresh(doctor_user)

    doctor = DoctorFactory(
        user_id=doctor_user.id,
        hospital_id=hospital.id,
    )
    db_session.add(doctor)
    db_session.commit()
    db_session.refresh(doctor)

    create_response = client.post(
        "/medical-records",
        json={
            "patient_id": patient.id,
            "doctor_id": doctor.id,
            "diagnosis": "Fever",
            "prescription": "Paracetamol",
            "notes": "Initial diagnosis",
            "follow_up_date": str(date.today() + timedelta(days=5)),
        },
        headers=headers,
    )

    assert create_response.status_code == 201

    record_id = create_response.json()["id"]

    update_response = client.put(
        f"/medical-records/{record_id}",
        json={
            "diagnosis": "Typhoid",
            "notes": "Updated after lab results",
        },
        headers=headers,
    )

    assert update_response.status_code == 200

    body = update_response.json()

    assert body["diagnosis"] == "Typhoid"
    assert body["notes"] == "Updated after lab results"    

def test_delete_medical_record(client, db_session, user):
    headers = get_auth_headers(user)

    patient = PatientFactory(user_id=user.id)
    db_session.add(patient)

    hospital = HospitalFactory()
    db_session.add(hospital)
    db_session.commit()
    db_session.refresh(hospital)

    doctor_user = user.__class__(
        full_name="Doctor Delete",
        email="doctor_delete@test.com",
        hashed_password=user.hashed_password,
        role="doctor",
        is_active=True,
    )
    db_session.add(doctor_user)
    db_session.commit()
    db_session.refresh(doctor_user)

    doctor = DoctorFactory(
        user_id=doctor_user.id,
        hospital_id=hospital.id,
    )
    db_session.add(doctor)
    db_session.commit()
    db_session.refresh(doctor)

    create_response = client.post(
        "/medical-records",
        json={
            "patient_id": patient.id,
            "doctor_id": doctor.id,
            "diagnosis": "Flu",
            "prescription": "Medicine",
            "notes": "Temporary record",
            "follow_up_date": str(date.today() + timedelta(days=3)),
        },
        headers=headers,
    )

    assert create_response.status_code == 201

    record_id = create_response.json()["id"]

    delete_response = client.delete(
        f"/medical-records/{record_id}",
        headers=headers,
    )

    assert delete_response.status_code == 200
    assert (
        delete_response.json()["message"]
        == "Medical record deleted successfully."
    )    