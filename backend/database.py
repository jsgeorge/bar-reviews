from sqlalchemy import create_engine, text
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker
from config import settings

engine = create_engine(settings.database_url)
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

Base = declarative_base()


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

def check_db_connection():
    """Check if database connection is successful"""
    try:
        with engine.connect() as connection:
            connection.execute(text("SELECT 1"))
        print("Connected to database successfully")
        return True
    except Exception as e:
        print("DB not connected")
        return False