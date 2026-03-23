from sqlalchemy import String, DateTime, Enum as SAEnum, func
from sqlalchemy.orm import Mapped, mapped_column, relationship
from app.db.session import Base
import uuid


class Session(Base):
    __tablename__ = "sessions"

    id:               Mapped[str] = mapped_column(String(36), primary_key=True, default=lambda: str(uuid.uuid4()))
    title:            Mapped[str] = mapped_column(String(200))
    status:           Mapped[str] = mapped_column(SAEnum("live", "ended"), default="live")
    share_code:       Mapped[str] = mapped_column(String(10), unique=True)
    current_track_id: Mapped[str | None] = mapped_column(String(36), nullable=True)
    next_track_id:    Mapped[str | None] = mapped_column(String(36), nullable=True)
    started_at:       Mapped[DateTime] = mapped_column(DateTime, server_default=func.now())
    ended_at:         Mapped[DateTime | None] = mapped_column(DateTime, nullable=True)

    tracks:   Mapped[list["Track"]]       = relationship("Track", back_populates="session", order_by="Track.order")
    requests: Mapped[list["SongRequest"]] = relationship("SongRequest", back_populates="session")
