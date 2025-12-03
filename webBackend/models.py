from sqlalchemy import Column, Integer, String, TEXT
from database import Base # Импортируем  Базу

class Lesson(Base):
    __tablename__ = "lessons" 

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String, index=True)
    slug = Column(String, unique=True, index=True)
    audio_url = Column(String)
    transcript = Column(String)
    level = Column(String, index=True)
    vocabulary = Column(TEXT, nullable=True)
    exercise = Column(TEXT, nullable=True) 
    questions = Column(TEXT, nullable=True)
    preview_image_url = Column(String, nullable=True)