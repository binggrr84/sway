from sqlalchemy import String, ForeignKey, Enum as SAEnum, DateTime, func
from sqlalchemy.orm import Mapped, mapped_column, relationship
from app.db.session import Base
import uuid


class SongRequest(Base):
    __tablename__ = "song_requests"

    id:         Mapped[str] = mapped_column(String(36), primary_key=True, default=lambda: str(uuid.uuid4()))
    session_id: Mapped[str] = mapped_column(String(36), ForeignKey("sessions.id"))
    title:      Mapped[str] = mapped_column(String(300))
    artist:     Mapped[str | None] = mapped_column(String(300), nullable=True)
    status:     Mapped[str] = mapped_column(SAEnum("pending", "accepted", "passed"), default="pending")
    created_at: Mapped[DateTime] = mapped_column(DateTime, server_default=func.now())
    updated_at: Mapped[DateTime] = mapped_column(DateTime, server_default=func.now(), onupdate=func.now())

    session: Mapped["Session"] = relationship("Session", back_populates="requests")
