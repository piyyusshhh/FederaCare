from sqlalchemy import (
    Column,
    ForeignKey,
    Integer,
    String,
)
from sqlalchemy.orm import relationship

from app.db.base import Base


class Patient(Base):
    __tablename__ = "patients"

    medical_records = relationship(
        "MedicalRecord",
        back_populates="patient",
        cascade="all, delete-orphan",
    )

    id = Column(
        Integer,
        primary_key=True,
        index=True,
    )

    user_id = Column(
        Integer,
        ForeignKey("users.id"),
        unique=True,
        nullable=False,
    )

    date_of_birth = Column(String)

    gender = Column(String(20))

    blood_group = Column(String(10))

    height = Column(String(20))

    weight = Column(String(20))

    emergency_contact = Column(String(20))

    allergies = Column(String(255))

    user = relationship(
        "User",
        back_populates="patient",
    )
