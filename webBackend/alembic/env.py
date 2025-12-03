from logging.config import fileConfig

from sqlalchemy import engine_from_config
from sqlalchemy import pool

from alembic import context

import os
import sys
from dotenv import load_dotenv

# this is the Alembic Config object, which provides
# access to the values within the .ini file in use.
config = context.config

# 1. Добавляем корневую папку проекта (webBackend) в PYTHONPATH
#    Это нужно, чтобы Alembic мог найти твои модули `models` и `database`
#    Путь ../ означает "подняться на одну папку вверх" от папки alembic/
sys.path.append(os.path.join(os.path.dirname(__file__), '..'))

# 2. Загружаем переменные окружения из .env файла в корне проекта
BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
load_dotenv(os.path.join(BASE_DIR, '.env'))
# --- ↑↑↑ КОНЕЦ ДОБАВЛЕННЫХ СТРОК ↑↑↑ ---

# Interpret the config file for Python logging.
# This line sets up loggers basically.
if config.config_file_name is not None:
    fileConfig(config.config_file_name)


# 3. Импортируем базовый класс моделей SQLAlchemy
from models import Base # Убедись, что models.py доступен по пути


# add your model's MetaData object here
# for 'autogenerate' support
# from myapp import mymodel
# target_metadata = mymodel.Base.metadata
target_metadata = Base.metadata

# other values from the config, defined by the needs of env.py,
# can be acquired:
# my_important_option = config.get_main_option("my_important_option")
# ... etc.


def run_migrations_offline() -> None:
    """Run migrations in 'offline' mode.

    This configures the context with just a URL
    and not an Engine, though an Engine is acceptable
    here as well.  By skipping the Engine creation
    we don't even need a DBAPI to be available.

    Calls to context.execute() here emit the given string to the
    script output.

    """
    # 4. Собираем URL базы данных из .env
    # Временно читаем переменные Koyeb
    # ✅ ВРЕМЕННЫЙ КОД ДЛЯ ОБНОВЛЕНИЯ KOYEB:
    DB_USER = os.getenv("DB_USER")
    DB_PASS = os.getenv("DB_PASS")
    DB_HOST = os.getenv("DB_HOST")
    DB_NAME = os.getenv("DB_NAME")
    if not all([DB_USER, DB_PASS, DB_HOST, DB_NAME]):
         raise ValueError("Database connection details not found in .env file")
    DATABASE_URL = f"postgresql://{DB_USER}:{DB_PASS}@{DB_HOST}/{DB_NAME}"
    # Передаем собранный URL в конфигурацию Alembic под именем DATABASE_URL
    # Это то самое имя, которое мы использовали в alembic.ini -> %(DATABASE_URL)s
    config.set_main_option('DATABASE_URL', DATABASE_URL)

    url = config.get_main_option("sqlalchemy.url")
    context.configure(
        url=url,
        target_metadata=target_metadata,
        literal_binds=True,
        dialect_opts={"paramstyle": "named"},
    )

    with context.begin_transaction():
        context.run_migrations()


def run_migrations_online() -> None:
    """Run migrations in 'online' mode.

    In this scenario we need to create an Engine
    and associate a connection with the context.

    """
    # --- 👇 СОБИРАЕМ URL ЗДЕСЬ 👇 ---
    DB_USER = os.getenv("DB_USER")
    DB_PASS = os.getenv("DB_PASS")
    DB_HOST = os.getenv("DB_HOST")
    DB_NAME = os.getenv("DB_NAME")
    if not all([DB_USER, DB_PASS, DB_HOST, DB_NAME]):
        raise ValueError("Database connection details not found in .env file")
    DATABASE_URL = f"postgresql://{DB_USER}:{DB_PASS}@{DB_HOST}/{DB_NAME}"
    # --- ↑↑↑ URL СОБРАН ↑↑↑ ---

    # --- 👇 ИЗМЕНЯЕМ engine_from_config 👇 ---
    # Получаем словарь с настройками из секции [alembic]
    configuration = config.get_section(config.config_ini_section) 
    # ЯВНО УСТАНАВЛИВАЕМ ПРАВИЛЬНЫЙ URL В ЭТОТ СЛОВАРЬ
    configuration['sqlalchemy.url'] = DATABASE_URL 

    connectable = engine_from_config(
        configuration, # Передаем измененный словарь
        prefix="sqlalchemy.",
        poolclass=pool.NullPool,
    )
    # --- ↑↑↑ КОНЕЦ ИЗМЕНЕНИЙ engine_from_config ↑↑↑ ---

    with connectable.connect() as connection:
        # --- 👇 УДАЛЯЕМ дублирующую установку URL отсюда 👇 ---
        # config.set_main_option('sqlalchemy.url', DATABASE_URL) # ЭТО БОЛЬШЕ НЕ НУЖНО
        # --- ↑↑↑ КОНЕЦ УДАЛЕНИЯ ↑↑↑ ---

        context.configure(
            connection=connection, target_metadata=target_metadata
        )

        with context.begin_transaction():
            context.run_migrations()


if context.is_offline_mode():
    run_migrations_offline()
else:
    run_migrations_online()
