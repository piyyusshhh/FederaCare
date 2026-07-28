from sqlalchemy import Boolean, Column, Integer, String
from sqlalchemy.orm import relationship

from app.db.base import Base


class Hospital(Base):
    __tablename__ = "hospitals"

    id = Column(
        Integer,
        primary_key=True,
        index=True,
    )

    name = Column(
        String(150),
        nullable=False,
        unique=True,
    )

    hospital_type = Column(
        String(50),
        nullable=False,
    )

    address = Column(
        String(255),
        nullable=False,
    )

    city = Column(
        String(100),
        nullable=False,
    )

    state = Column(
        String(100),
        nullable=False,
    )

    phone = Column(
        String(20),
        nullable=False,
    )

    email = Column(
        String(150),
        nullable=False,
        unique=True,
    )

    total_beds = Column(
        Integer,
        nullable=True,
    )

    emergency_available = Column(
        Boolean,
        default=False,
    )

    is_verified = Column(
        Boolean,
        default=False,
    )

    doctors = relationship(
        "Doctor",
        back_populates="hospital",
    )
