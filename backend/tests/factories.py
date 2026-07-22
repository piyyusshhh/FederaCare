import factory
from faker import Faker

from app.core.security import hash_password
from app.modules.users.model import User
from app.modules.patients.model import Patient
from app.modules.doctors.model import Doctor
from app.modules.hospitals.model import Hospital

fake = Faker()


# ==========================
# User Factory
# ==========================
class UserFactory(factory.Factory):
    class Meta:
        model = User

    full_name = factory.LazyFunction(fake.name)
    email = factory.LazyFunction(fake.email)
    hashed_password = factory.LazyFunction(
        lambda: hash_password("Password123")
    )
    role = "patient"
    is_active = True


# ==========================
# Patient Factory
# ==========================
class PatientFactory(factory.Factory):
    class Meta:
        model = Patient

    user_id = None

    date_of_birth = "2000-01-01"
    gender = "Male"
    blood_group = "O+"
    height = "175"
    weight = "70"
    emergency_contact = "9999999999"
    allergies = "None"


# ==========================
# Hospital Factory
# ==========================
class HospitalFactory(factory.Factory):
    class Meta:
        model = Hospital

    name = factory.Sequence(
        lambda n: f"Hospital {n}"
    )

    hospital_type = "General"

    address = factory.LazyFunction(
        fake.address
    )

    city = factory.LazyFunction(
        fake.city
    )

    state = factory.LazyFunction(
        fake.state
    )

    phone = factory.Sequence(
        lambda n: f"9999900{n:04d}"
    )

    email = factory.Sequence(
        lambda n: f"hospital{n}@test.com"
    )

    total_beds = 100

    emergency_available = True

    is_verified = True


# ==========================
# Doctor Factory
# ==========================
class DoctorFactory(factory.Factory):
    class Meta:
        model = Doctor

    user_id = None

    hospital_id = None

    specialization = "Cardiologist"

    experience = 10

    qualification = "MBBS, MD"

    consultation_fee = 1000

    availability = "Mon-Fri"