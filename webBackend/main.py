from fastapi import FastAPI, Depends, HTTPException, status, BackgroundTasks, APIRouter 
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from typing import List
from fastapi.security import OAuth2PasswordBearer, OAuth2PasswordRequestForm
from passlib.context import CryptContext
from jose import JWTError, jwt
from datetime import datetime, timedelta, timezone
import telegram
import os
from dotenv import load_dotenv

# Новые импорты для раздачи статики
from fastapi.staticfiles import StaticFiles
from starlette.responses import FileResponse 

import models, schemas
from database import SessionLocal, engine, get_db

load_dotenv()

SECRET_KEY = os.getenv("SECRET_KEY")
ALGORITHM = os.getenv("ALGORITHM")
ACCESS_TOKEN_EXPIRE_MINUTES = 60

models.Base.metadata.create_all(bind=engine)

app = FastAPI()

# Настройка CORS
origins = [
    "http://localhost:5173", 
    "https://duolang.cc",  
    "https://www.duolang.cc"
]
app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    #УКАЗЫВАЕМ  МЕТОДЫ
    allow_methods=["GET", "POST", "PUT", "DELETE"],
    
    #УКАЗЫВАЕМ ЗАГОЛОВКИ
    allow_headers=["Content-Type", "Authorization"],
)

# Создаем отдельный роутер для API 
api_router = APIRouter(prefix="/api")

#Настройки хеширования, админа и вспомогательные функции 
pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")
HASHED_ADMIN_PASSWORD = os.getenv("HASHED_ADMIN_PASSWORD") 
ADMIN_USERNAME = "admin"

def verify_password(plain_password, hashed_password):
    return pwd_context.verify(plain_password, hashed_password)

def create_access_token(data: dict, expires_delta: timedelta | None = None):
    """Создает JWT-токен."""
    to_encode = data.copy()
    if expires_delta:
        expire = datetime.now(timezone.utc) + expires_delta
    else:
    
        expire = datetime.now(timezone.utc) + timedelta(minutes=15)
    
    to_encode.update({"exp": expire})
    encoded_jwt = jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM)
    return encoded_jwt

# Схема "считывателя" токенов
oauth2_scheme = OAuth2PasswordBearer(tokenUrl="/api/token")

async def get_current_admin_user(token: str = Depends(oauth2_scheme)):
    """
    Проверяет JWT-токен и возвращает данные, если это админ.
    В противном случае - "выбрасывает" ошибку 401.
    """
    # Стандартная ошибка, если токен невалидный
    credentials_exception = HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED,
        detail="Не удалось проверить учетные данные",
        headers={"WWW-Authenticate": "Bearer"},
    )
    
    try:
        # Пытаемся расшифровать токен нашим секретным ключом
        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
        
        # Извлекаем данные из токена
        username: str = payload.get("sub")
        role: str = payload.get("role")
        
        if username is None or role is None:
            raise credentials_exception # Токен "пустой"
            
        # ГЛАВНАЯ ПРОВЕРКА: Это точно админ?
        if role != "admin":
             raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN, 
                detail="Недостаточно прав"
            )
            
        # "Пропускаем" - возвращаем данные
        return schemas.TokenData(sub=username, role=role)
        
    except JWTError:
        # Если подпись неверная или токен истек
        raise credentials_exception



@api_router.post("/token")
def login_for_access_token(form_data: OAuth2PasswordRequestForm = Depends()):
    """
    Принимает логин/пароль из формы и возвращает JWT-токен.
    OAuth2PasswordRequestForm - это специальный класс FastAPI,
    он ожидает данные в формате x-www-form-urlencoded, а не JSON.
    """
    if not HASHED_ADMIN_PASSWORD:
        raise HTTPException(status_code=500, detail="Сервер не настроен (нет хеша пароля)")

    # Проверяем пользователя
    is_correct_username = (form_data.username == ADMIN_USERNAME)
    is_correct_password = verify_password(form_data.password, HASHED_ADMIN_PASSWORD)
    
    if not (is_correct_username and is_correct_password):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Неверное имя пользователя или пароль",
            headers={"WWW-Authenticate": "Bearer"},
        )
        
    # Создаем токен
    access_token_expires = timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)
    access_token = create_access_token(
        
        data={"sub": ADMIN_USERNAME, "role": "admin"}, 
        expires_delta=access_token_expires
    )
    
    # Отправляем токен 
    return {"access_token": access_token, "token_type": "bearer"}


#Функция для отправки сообщения в Telegram в ФОНЕ
async def send_telegram_notification(bot_token: str, channel_id: str, message: str):
    try:
        bot = telegram.Bot(token=bot_token)
        await bot.send_message(chat_id=channel_id, text=message, parse_mode='Markdown')
        print(f"Sent message to Telegram channel {channel_id}")
    except Exception as e:
        print(f"Error sending Telegram message: {e}") 



@api_router.post("/submit_lead", status_code=status.HTTP_201_CREATED)
async def submit_lead(
    lead_data: schemas.LeadCreate,
    background_tasks: BackgroundTasks 
):
    bot_token = os.getenv("TELEGRAM_BOT_TOKEN")
    channel_id = os.getenv("TELEGRAM_CHANNEL_ID")

    if not bot_token or not channel_id:
        print("Telegram Bot Token or Channel ID not configured in .env")
        return {"message": "Lead received (TG not configured)"}



    message = (
        f"*Новая заявка на курс/тест!*\n\n"
        f"*Имя:* {lead_data.name}\n"
        f"*Email:* {lead_data.email}\n"
        f"*Телефон:* `{lead_data.phone}`" 
    )

    # Добавляем отправку сообщения в фоновую задачу
    background_tasks.add_task(send_telegram_notification, bot_token, channel_id, message)

    print(f"Received lead: {lead_data.name}, scheduling TG notification.") 


    return {"message": "Lead submitted successfully"}



# ПУБЛИЧНЫЕ ЭНДПОИНТЫ
@api_router.get("/lessons/", response_model=List[schemas.Lesson])
def get_all_lessons(db: Session = Depends(get_db)):
    lessons = db.query(models.Lesson).all()
    return lessons

# Получить ОДИН урок
@api_router.get("/lessons/{lesson_slug}", response_model=schemas.Lesson)
def get_one_lesson(lesson_slug: str, db: Session = Depends(get_db)):
    lesson = db.query(models.Lesson).filter(models.Lesson.slug == lesson_slug).first()
    if not lesson:
        raise HTTPException(status_code=404, detail="Lesson not found")
    return lesson



# ТОЛЬКО ДЛЯ АДМИНА
# Создать новый урок
@api_router.post("/lessons/", response_model=schemas.Lesson)
def create_lesson(
    lesson_data: schemas.LessonCreate, 
    db: Session = Depends(get_db), 
    current_admin: schemas.TokenData = Depends(get_current_admin_user)
):
    
    existing = db.query(models.Lesson).filter(models.Lesson.slug == lesson_data.slug).first()
    if existing:
        raise HTTPException(status_code=400, detail="Slug already used")
        
    db_lesson = models.Lesson(**lesson_data.model_dump())
    db.add(db_lesson)
    db.commit()
    db.refresh(db_lesson)
    return db_lesson

@api_router.put("/lessons/{lesson_slug}", response_model=schemas.Lesson)
def update_lesson(
    lesson_slug: str,
    lesson_data: schemas.LessonCreate,
    db: Session = Depends(get_db),
    current_admin: schemas.TokenData = Depends(get_current_admin_user)
):
    """
    🔒 (Админ) Обновить урок по его 'slug'.
    Требует, чтобы в теле запроса (lesson_data) были ВСЕ поля урока.
    """
    
    db_lesson = db.query(models.Lesson).filter(models.Lesson.slug == lesson_slug).first()
    
    if not db_lesson:
        raise HTTPException(status_code=404, detail="Lesson not found")

    if lesson_data.slug != lesson_slug: 
        existing_slug = db.query(models.Lesson).filter(models.Lesson.slug == lesson_data.slug).first()
        if existing_slug:
            raise HTTPException(status_code=400, detail="New slug already used")

    
    for key, value in lesson_data.model_dump().items():
        setattr(db_lesson, key, value)
        
    db.commit()
    db.refresh(db_lesson)
    return db_lesson


@api_router.delete("/lessons/{lesson_slug}", response_model=schemas.Lesson)
def delete_lesson(
    lesson_slug: str,
    db: Session = Depends(get_db),
    current_admin: schemas.TokenData = Depends(get_current_admin_user)
):
    """
    🔒 (Админ) Удалить урок по его 'slug'.
    """
    # Находим урок
    db_lesson = db.query(models.Lesson).filter(models.Lesson.slug == lesson_slug).first()
    
    if not db_lesson:
        raise HTTPException(status_code=404, detail="Lesson not found")
        
    # Удаляем
    db.delete(db_lesson)
    db.commit()
    
    # Возвращаем удаленный объект (это хорошая практика)
    return db_lesson


app.include_router(api_router)



app.mount("/assets", StaticFiles(directory="static/assets"), name="assets")

app.mount("/images", StaticFiles(directory="static/images"), name="images")


@app.get("/{full_path:path}")
async def serve_react_app(full_path: str):
    return FileResponse("static/index.html")