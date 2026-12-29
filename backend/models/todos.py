from sqlmodel import SQLModel, Field
from dependancies import random_string
from datetime import datetime, timezone

class todos(SQLModel, table=True):
    id: str = Field(default_factory=random_string, unique=True, nullable=False, primary_key=True)
    the_task: str = Field(min_length=1, max_length=250, nullable=False, unique=True)
    done: bool = Field(default=False)
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class todosGet(SQLModel):
    id: str
    the_task: str
    done: bool

class todosPost(SQLModel):
    the_task: str

class todosDelete(SQLModel):
    id: str

class todosUpdate(SQLModel):
    id: str
    the_task: str
    done: bool
