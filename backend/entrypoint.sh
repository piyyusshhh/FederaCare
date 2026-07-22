#!/bin/sh

set -e

echo "⏳ Waiting for PostgreSQL..."

until python -c "
from sqlalchemy import create_engine, text
from app.core.settings import settings

engine = create_engine(settings.database_url)

with engine.connect() as conn:
    conn.execute(text('SELECT 1'))
"
do
    echo "Database is unavailable - sleeping..."
    sleep 2
done

echo "✅ Database is ready"

echo "🚀 Running Alembic migrations..."
alembic upgrade head

echo "✅ Starting FastAPI..."

exec uvicorn main:app \
    --host 0.0.0.0 \
    --port 8000