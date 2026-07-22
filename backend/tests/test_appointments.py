from datetime import date, timedelta

from app.core.security import create_access_token
from app.modules.doctors.model import Doctor
from app.modules.hospitals.model import Hospital
from app.modules.patients.model import Patient
from tests.factories import (
    DoctorFactory,
    HospitalFactory,
    PatientFactory,
)


def get_auth_headers(user):
    token = create_access_token(
        user_id=user.id,
        subject=user.email,
        role=user.role,
    )

    return {
        "Authorization": f"Bearer {token}"
    }


def test_create_appointment_success(client, db_session, user):
    headers = get_auth_headers(user)

    hospital = HospitalFactory()
    db_session.add(hospital)
    db_session.commit()
    db_session.refresh(hospital)

    doctor_user = user.__class__(
        full_name="Doctor User",
        email="doctor@test.com",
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

    patient = PatientFactory(
        user_id=user.id,
    )
    db_session.add(patient)
    db_session.commit()
    db_session.refresh(patient)

    payload = {
        "doctor_id": doctor.id,
        "appointment_date": str(date.today() + timedelta(days=1)),
        "appointment_time": "10:00:00",
        "reason": "General Checkup",
        "notes": "Routine visit",
    }

    response = client.post(
        "/appointments/",
        json=payload,
        headers=headers,
    )

    assert response.status_code == 200

    body = response.json()

    assert body["message"] == "Appointment created successfully."
    assert body["data"]["doctor_id"] == doctor.id
    assert body["data"]["patient_id"] == patient.id


def test_patient_profile_not_found(client, user):
    headers = get_auth_headers(user)

    payload = {
        "doctor_id": 1,
        "appointment_date": str(date.today() + timedelta(days=1)),
        "appointment_time": "10:00:00",
        "reason": "General Checkup",
        "notes": "Routine visit",
    }

    response = client.post(
        "/appointments/",
        json=payload,
        headers=headers,
    )

    assert response.status_code == 404

    body = response.json()

    assert body["message"] == "Patient profile not found."    

def test_doctor_not_found(client, db_session, user):
    headers = get_auth_headers(user)

    patient = PatientFactory(
        user_id=user.id,
    )

    db_session.add(patient)
    db_session.commit()
    db_session.refresh(patient)

    payload = {
        "doctor_id": 99999,
        "appointment_date": str(date.today() + timedelta(days=1)),
        "appointment_time": "10:00:00",
        "reason": "General Checkup",
        "notes": "Routine visit",
    }

    response = client.post(
        "/appointments/",
        json=payload,
        headers=headers,
    )

    assert response.status_code == 404

    body = response.json()

    assert body["message"] == "Doctor not found."    

def test_appointment_date_in_past(client, db_session, user):
    headers = get_auth_headers(user)

    patient = PatientFactory(
        user_id=user.id,
    )
    db_session.add(patient)

    hospital = HospitalFactory()
    db_session.add(hospital)
    db_session.commit()
    db_session.refresh(hospital)

    doctor_user = user.__class__(
        full_name="Doctor User",
        email="doctorpast@test.com",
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
        "doctor_id": doctor.id,
        "appointment_date": str(date.today() - timedelta(days=1)),
        "appointment_time": "10:00:00",
        "reason": "General Checkup",
        "notes": "Routine visit",
    }

    response = client.post(
        "/appointments/",
        json=payload,
        headers=headers,
    )

    assert response.status_code == 400

    body = response.json()

    assert body["message"] == "Appointment date cannot be in the past."    

def test_appointment_outside_working_hours(client, db_session, user):
    headers = get_auth_headers(user)

    patient = PatientFactory(
        user_id=user.id,
    )
    db_session.add(patient)

    hospital = HospitalFactory()
    db_session.add(hospital)
    db_session.commit()
    db_session.refresh(hospital)

    doctor_user = user.__class__(
        full_name="Doctor User",
        email="doctorhours@test.com",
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
        "doctor_id": doctor.id,
        "appointment_date": str(date.today() + timedelta(days=1)),
        "appointment_time": "08:00:00",
        "reason": "General Checkup",
        "notes": "Routine visit",
    }

    response = client.post(
        "/appointments/",
        json=payload,
        headers=headers,
    )

    assert response.status_code == 400

    body = response.json()

    assert (
        body["message"]
        == "Appointments can only be booked between 09:00 and 18:00."
    )    

def test_double_booking(client, db_session, user):
    headers = get_auth_headers(user)

    patient = PatientFactory(
        user_id=user.id,
    )
    db_session.add(patient)

    hospital = HospitalFactory()
    db_session.add(hospital)
    db_session.commit()
    db_session.refresh(hospital)

    doctor_user = user.__class__(
        full_name="Doctor User",
        email="doctordouble@test.com",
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

    appointment_payload = {
        "doctor_id": doctor.id,
        "appointment_date": str(date.today() + timedelta(days=1)),
        "appointment_time": "10:30:00",
        "reason": "General Checkup",
        "notes": "First booking",
    }

    response1 = client.post(
        "/appointments/",
        json=appointment_payload,
        headers=headers,
    )

    assert response1.status_code == 200

    response2 = client.post(
        "/appointments/",
        json=appointment_payload,
        headers=headers,
    )

    assert response2.status_code == 400

    body = response2.json()

    assert (
        body["message"]
        == "Doctor already has an appointment at this time."
    )    

from app.modules.appointments.model import AppointmentStatus


def test_update_appointment_status(client, db_session, user):
    headers = get_auth_headers(user)

    patient = PatientFactory(user_id=user.id)
    db_session.add(patient)

    hospital = HospitalFactory()
    db_session.add(hospital)
    db_session.commit()
    db_session.refresh(hospital)

    doctor_user = user.__class__(
        full_name="Doctor User",
        email="doctorstatus@test.com",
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
        "doctor_id": doctor.id,
        "appointment_date": str(date.today() + timedelta(days=1)),
        "appointment_time": "11:00:00",
        "reason": "General Checkup",
        "notes": "Routine visit",
    }

    create_response = client.post(
        "/appointments/",
        json=payload,
        headers=headers,
    )

    assert create_response.status_code == 200

    appointment_id = create_response.json()["data"]["id"]

    response = client.patch(
        f"/appointments/{appointment_id}/status",
        json={
            "status": AppointmentStatus.COMPLETED.value,
        },
        headers=headers,
    )

    assert response.status_code == 200

    body = response.json()

    assert body["message"] == "Appointment status updated successfully."
    assert body["data"]["status"] == AppointmentStatus.COMPLETED.value    

def test_delete_completed_appointment(client, db_session, user):
    headers = get_auth_headers(user)

    patient = PatientFactory(user_id=user.id)
    db_session.add(patient)

    hospital = HospitalFactory()
    db_session.add(hospital)
    db_session.commit()
    db_session.refresh(hospital)

    doctor_user = user.__class__(
        full_name="Doctor User",
        email="doctordelete@test.com",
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
        "doctor_id": doctor.id,
        "appointment_date": str(date.today() + timedelta(days=1)),
        "appointment_time": "12:00:00",
        "reason": "General Checkup",
        "notes": "Routine visit",
    }

    create_response = client.post(
        "/appointments/",
        json=payload,
        headers=headers,
    )

    assert create_response.status_code == 200

    appointment_id = create_response.json()["data"]["id"]

    # Mark appointment as completed
    update_response = client.patch(
        f"/appointments/{appointment_id}/status",
        json={
            "status": AppointmentStatus.COMPLETED.value,
        },
        headers=headers,
    )

    assert update_response.status_code == 200

    # Try deleting completed appointment
    delete_response = client.delete(
        f"/appointments/{appointment_id}",
        headers=headers,
    )

    assert delete_response.status_code == 400

    body = delete_response.json()

    assert body["message"] == "Completed appointments cannot be deleted."    