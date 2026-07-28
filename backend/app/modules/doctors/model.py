from sqlalchemy import (
    Column,
    ForeignKey,
    Integer,
    String,
)
from sqlalchemy.orm import relationship

from app.db.base import Base


class Doctor(Base):
    __tablename__ = "doctors"

    medical_records = relationship(
        "MedicalRecord",
        back_populates="doctor",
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

    specialization = Column(
        String(100),
        nullable=False,
    )

    experience = Column(
        Integer,
        nullable=False,
    )

    qualification = Column(
        String(100),
        nullable=False,
    )

    consultation_fee = Column(
        Integer,
        nullable=False,
    )

    availability = Column(
        String(100),
        nullable=False,
    )

    user = relationship(
        "User",
        back_populates="doctor",
    )
    hospital_id = Column(
        Integer,
        ForeignKey("hospitals.id"),
        nullable=True,
    )
    hospital = relationship(
        "Hospital",
        back_populates="doctors",
    )
