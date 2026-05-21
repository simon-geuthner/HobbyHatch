from sqlalchemy import Column, Integer, String, Float, ForeignKey, DateTime, Boolean
from sqlalchemy.orm import relationship
from ..database import Base

class Promotion(Base):
    __tablename__ = "promotions"

    id = Column(Integer, primary_key=True, index=True)
    seller_id = Column(Integer, ForeignKey("users.id"))
    code = Column(String, unique=True, nullable=True)
    discount_percentage = Column(Float)
    start_date = Column(DateTime)
    end_date = Column(DateTime)
    is_active = Column(Boolean, default=True)
    product_id = Column(Integer, ForeignKey("products.id"), nullable=True)

    seller = relationship("User", back_populates="promotions")
    product = relationship("Product") # A product can have many promotions, but a promotion is for one product (optional)

    def __repr__(self):
        return f"<Promotion(id={self.id} code=\\'{self.code}\\' discount={self.discount_percentage}%)>"
