from sqlalchemy import Column, Integer, String, Boolean
from sqlalchemy.orm import relationship
from ..database import Base

class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    username = Column(String, unique=True, index=True)
    email = Column(String, unique=True, index=True)
    hashed_password = Column(String)
    is_seller = Column(Boolean, default=False)

    products = relationship("Product", back_populates="seller")
    orders = relationship("Order", back_populates="customer")
    reviews = relationship("Review", back_populates="reviewer")
    messages_sent = relationship("Message", foreign_keys="[Message.sender_id]", back_populates="sender")
    messages_received = relationship("Message", foreign_keys="[Message.receiver_id]", back_populates="receiver")
    promotions = relationship("Promotion", back_populates="seller")

    def __repr__(self):
        return f"<User(username=\\'{self.username}\\' email=\\'{self.email}\\')>"
