from sqlalchemy import create_engine
from sqlalchemy import URL
from sqlalchemy.orm import sessionmaker

url_object = URL.create(
    "postgresql+psycopg2",
    username="postgres",
    password="password",  # plain (unescaped) text
    host="localhost",
    database="postgres",
)
engine = create_engine(url_object, echo=False)

SessionLocal = sessionmaker(bind=engine, autoflush=False, autocommit=False)


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()