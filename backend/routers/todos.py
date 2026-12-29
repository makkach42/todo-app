from fastapi import APIRouter, HTTPException, Depends, Body
import services.todos as crud # todos_get, todos_post, todos_delete
from sqlmodel import Session
from database import get_session
from models.todos import todosGet, todosPost, todosDelete, todosUpdate, todosUpdate
from typing import Annotated

router = APIRouter(prefix="/todos", tags=["todos"])

@router.get("/", response_model=list[todosGet])
def get_todos(session: Session = Depends(get_session)):
    try:
        data = crud.todos_get(session)
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))
    return data

@router.post("/", response_model=todosPost)
def post_todos(element: todosPost, session: Session = Depends(get_session)):
    try:
        data = crud.todos_post(session, element)
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))
    return data

@router.delete("/", response_model=todosDelete)
def delete_todos(id: Annotated[str, Body()], session: Session = Depends(get_session)):
    try:
        data = crud.todos_delete(id, session)
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))
    return data

@router.put("/", response_model=todosUpdate)
def update_todos(id: Annotated[todosUpdate, Body()], session: Session = Depends(get_session)):
    try:
        data = crud.todos_update(id, session)
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))
    return data