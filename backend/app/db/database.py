from sqlalchemy import create_engine  # Creates a database engine.
from sqlalchemy.orm import sessionmaker  # Creates a session maker.

from app.core.settings import settings  # Imports the settings from the settings file.

_connect_args = (
    {"check_same_thread": False}
    if settings.database_url.startswith("sqlite")
    else {}
)

engine = create_engine(
    settings.database_url,
    pool_pre_ping=True,
    connect_args=_connect_args,
)  # Creates a database engine.

SessionLocal = sessionmaker(  # Creates a session maker.
    autocommit=False,  # Autocommit is disabled.
    autoflush=False,  # Autoflush is disabled.
    bind=engine,  # Binds the session maker to the database engine.
)  # Creates a session maker.


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
