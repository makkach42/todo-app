from sqlmodel import select, Session
from models.todos import todos, todosGet, todosPost, todosDelete, todosUpdate
from sqlalchemy.exc import IntegrityError, SQLAlchemyError


def todos_get(session: Session):
    query = select(todos).order_by(todos.created_at, todos.id)
    res = session.exec(query).all()
    return [todosGet.model_validate(todo) for todo in res]

def todos_post(session: Session, element: todosPost):
    new_element = todos.model_validate(element)
    session.add(new_element)
    try:
        session.commit()
    except IntegrityError as exc:
        session.rollback()
        raise ValueError("Todo already exists or violates a constraint") from exc
    except SQLAlchemyError:
        session.rollback()
        raise
    session.refresh(new_element)
    return todosPost(the_task=new_element.the_task)


def todos_delete(id: str, session: Session):
    new_element = session.exec(select(todos).where(todos.id == id)).first()
    if new_element is None:
        raise ValueError(f"Todo {id} not found")

    session.delete(new_element)
    try:
        session.commit()
    except SQLAlchemyError:
        session.rollback()
        raise
    return todosDelete(id=id)

def todos_update(element: todosUpdate, session: Session):
    new_element = session.exec(select(todos).where(todos.id == element.id)).first()
    if new_element is None:
        raise ValueError(f"Todo {element.id} not found")
    new_element.the_task = element.the_task
    new_element.done = element.done
    session.add(new_element)
    try:
        session.commit()
    except SQLAlchemyError:
        session.rollback()
        raise
    session.refresh(new_element)
    return todosUpdate(id=new_element.id, the_task=new_element.the_task, done=new_element.done)