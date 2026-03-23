from sqlalchemy import String, Float, Integer, Boolean, DateTime, ForeignKey, Enum as SAEnum, func
from sqlalchemy.orm import Mapped, mapped_column, relationship
from app.db.session import Base
import uuid


class Track(Base):
    __tablename__ = "tracks"

    id:         Mapped[str]  = mapped_column(String(36), primary_key=True, default=lambda: str(uuid.uuid4()))
    session_id: Mapped[str]  = mapped_column(String(36), ForeignKey("sessions.id"))
    title:      Mapped[str]  = mapped_column(String(300))
    artist:     Mapped[str]  = mapped_column(String(300))
    bpm:        Mapped[float | None] = mapped_column(Float, nullable=True)
    deck:       Mapped[str | None]   = mapped_column(SAEnum("A", "B"), nullable=True)
    order:      Mapped[int]  = mapped_column(Integer, default=0)
    is_manual:  Mapped[bool] = mapped_column(Boolean, default=False)
    played_at:  Mapped[DateTime]      = mapped_column(DateTime, server_default=func.now())
    ended_at:   Mapped[DateTime | None] = mapped_column(DateTime, nullable=True)

    session:   Mapped["Session"]      = relationship("Session", back_populates="tracks")
    reactions: Mapped[list["Reaction"]] = relationship("Reaction", back_populates="track")
