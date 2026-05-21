from pydantic import BaseModel
from typing import Optional, Dict, List
from datetime import datetime

class UserBase(BaseModel):
    username: str
    email: str
    is_seller: bool = False

class UserCreate(UserBase):
    password: str

class User(UserBase):
    id: int

    class Config:
        orm_mode = True

class Token(BaseModel):
    access_token: str
    token_type: str

class TokenData(BaseModel):
    username: Optional[str] = None

class ProductBase(BaseModel):
    name: str
    description: str
    price: float
    quantity: int
    category: str
    image_url: Optional[str] = None
    is_coming_soon: bool = False

class ProductCreate(ProductBase):
    pass

class Product(ProductBase):
    id: int
    seller_id: int

    class Config:
        orm_mode = True

class CartItem(BaseModel):
    product_id: int
    quantity: int

class Cart(BaseModel):
    items: Dict[int, CartItem]
    total_items: int
    total_price: float

class OrderBase(BaseModel):
    product_id: int
    quantity: int

class OrderCreate(BaseModel):
    items: List[CartItem]

class OrderUpdate(BaseModel):
    estimated_delivery_time: Optional[datetime] = None
    order_status: Optional[str] = None

class Order(OrderBase):
    id: int
    customer_id: int
    total_price: float
    order_status: str
    created_at: datetime
    estimated_delivery_time: Optional[datetime] = None

    class Config:
        orm_mode = True

class ReviewBase(BaseModel):
    product_id: int
    rating: int
    comment: Optional[str] = None

class ReviewCreate(ReviewBase):
    pass

class Review(ReviewBase):
    id: int
    reviewer_id: int
    created_at: datetime

    class Config:
        orm_mode = True

class MessageBase(BaseModel):
    receiver_id: int
    subject: Optional[str] = None
    content: str

class MessageCreate(MessageBase):
    pass

class Message(MessageBase):
    id: int
    sender_id: int
    sent_at: datetime
    is_read: bool

    class Config:
        orm_mode = True

class PromotionBase(BaseModel):
    code: Optional[str] = None
    discount_percentage: float
    start_date: datetime
    end_date: datetime
    is_active: bool = True
    product_id: Optional[int] = None

class PromotionCreate(PromotionBase):
    pass

class Promotion(PromotionBase):
    id: int
    seller_id: int

    class Config:
        orm_mode = True
