# backend/database.py
from sqlmodel import SQLModel, create_engine, Session

engine = create_engine("sqlite:///./todos.db", connect_args={"check_same_thread": False})

def init_db() -> None:
    SQLModel.metadata.create_all(engine)

def get_session():
    with Session(engine) as session:
        yield session