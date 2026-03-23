from sqlalchemy import String, Float, ForeignKey, Enum as SAEnum, DateTime, func
from sqlalchemy.orm import Mapped, mapped_column, relationship
from app.db.session import Base
import uuid

VOTE_TYPES  = ("like", "dislike")
VIBE_TYPES  = ("best", "perfect", "hotter", "chills", "faster", "rest", "meh", "nope")


class Reaction(Base):
    __tablename__ = "reactions"

    id:         Mapped[str] = mapped_column(String(36), primary_key=True, default=lambda: str(uuid.uuid4()))
    session_id: Mapped[str] = mapped_column(String(36), ForeignKey("sessions.id"))
    track_id:   Mapped[str] = mapped_column(String(36), ForeignKey("tracks.id"))
    vote:       Mapped[str] = mapped_column(SAEnum(*VOTE_TYPES))
    vibe:       Mapped[str | None] = mapped_column(SAEnum(*VIBE_TYPES), nullable=True)
    created_at: Mapped[DateTime] = mapped_column(DateTime, server_default=func.now())

    track: Mapped["Track"] = relationship("Track", back_populates="reactions")
