from sqlalchemy import Column, Integer, String, Float, ForeignKey, DateTime
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func
from ..database import Base

class Order(Base):
    __tablename__ = "orders"

    id = Column(Integer, primary_key=True, index=True)
    product_id = Column(Integer, ForeignKey("products.id"))
    customer_id = Column(Integer, ForeignKey("users.id"))
    quantity = Column(Integer)
    total_price = Column(Float)
    order_status = Column(String, default="pending")
    created_at = Column(DateTime, server_default=func.now())
    estimated_delivery_time = Column(DateTime, nullable=True)

    product = relationship("Product", back_populates="orders")
    customer = relationship("User", back_populates="orders")

    def __repr__(self):
        return f"<Order(id={self.id} status=\\'{self.order_status}\\' customer_id={self.customer_id})>"
