# schemas.py
from pydantic import BaseModel
from typing import Optional
from pydantic import EmailStr

class LeadCreate(BaseModel):
    name: str
    email: EmailStr
    phone: str

# Базовая схема: общие поля
class LessonBase(BaseModel):
    title: str
    slug: str
    audio_url: str
    transcript: str
    level: str
    vocabulary: Optional[str] = None
    exercise: Optional[str] = None
    questions: Optional[str] = None
    preview_image_url: Optional[str] = None

# Схема для СОЗДАНИЯ (POST)
# Наследуется от базовой, т.к. при создании нужны все поля
class LessonCreate(LessonBase):
    pass

# Схема для ЧТЕНИЯ (GET)
# Добавляет 'id' и разрешает "режим ORM"
class Lesson(LessonBase):
    id: int

    class Config:
        from_attributes = True # Раньше называлось orm_mode
        # Эта строка - магия. Она говорит Pydantic
        # читать данные не только из dict, но и из
        # объектов SQLAlchemy (т.е. lesson.id вместо lesson['id'])

class TokenData(BaseModel):
    sub: Optional[str] = None # "sub" (subject) - это стандартное имя для username
    role: Optional[str] = None