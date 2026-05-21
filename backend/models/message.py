from sqlalchemy import Column, Integer, String, ForeignKey, DateTime, Boolean
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func
from ..database import Base

class Message(Base):
    __tablename__ = "messages"

    id = Column(Integer, primary_key=True, index=True)
    sender_id = Column(Integer, ForeignKey("users.id"))
    receiver_id = Column(Integer, ForeignKey("users.id"))
    subject = Column(String, nullable=True)
    content = Column(String)
    sent_at = Column(DateTime, server_default=func.now())
    is_read = Column(Boolean, default=False)

    sender = relationship("User", foreign_keys="[Message.sender_id]", back_populates="messages_sent")
    receiver = relationship("User", foreign_keys="[Message.receiver_id]", back_populates="messages_received")

    def __repr__(self):
        return f"<Message(id={self.id} sender={self.sender_id} receiver={self.receiver_id})>"
