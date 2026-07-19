from typing import Generic, Type, TypeVar

from sqlalchemy.orm import Session

ModelType = TypeVar("ModelType")


class BaseRepository(Generic[ModelType]):
    """
    Generic repository containing common database operations.
    """

    def __init__(
        self,
        model: Type[ModelType],
    ):
        self.model = model

    def create(
        self,
        db: Session,
        obj: ModelType,
    ) -> ModelType:

        db.add(obj)
        db.commit()
        db.refresh(obj)

        return obj

    def get_by_id(
        self,
        db: Session,
        obj_id: int,
    ):

        return (
            db.query(self.model)
            .filter(self.model.id == obj_id)
            .first()
        )

    def get_all(
        self,
        db: Session,
    ):

        return db.query(self.model).all()

    def update(
        self,
        db: Session,
        obj: ModelType,
    ) -> ModelType:

        db.commit()
        db.refresh(obj)

        return obj

    def delete(
        self,
        db: Session,
        obj: ModelType,
    ):

        db.delete(obj)
        db.commit()