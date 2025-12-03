import os
from dotenv import load_dotenv
from sqlalchemy import create_engine
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker

load_dotenv()

DB_USER = os.getenv("DATABASE_USER")
DB_PASS = os.getenv("DATABASE_PASSWORD")
DB_HOST = os.getenv("DATABASE_HOST")
DB_NAME = os.getenv("DATABASE_NAME")

# Проверяем, что они нашлись
if not all([DB_USER, DB_PASS, DB_HOST, DB_NAME]):
    raise ValueError("Не все переменные окружения для БД установлены!")

# Собираем URL
SQLALCHEMY_DATABASE_URL = f"postgresql://{DB_USER}:{DB_PASS}@{DB_HOST}/{DB_NAME}"

# "ДВИЖОК"
engine = create_engine(
    SQLALCHEMY_DATABASE_URL,
    connect_args={"sslmode": "require"}
)

# "ФАБРИКА СЕССИЙ"
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

# "БАЗОВЫЙ КЛАСС"
Base = declarative_base()

# ФУНКЦИЯ-ЗАВИСИМОСТЬ
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()