from fastapi import FastAPI, Depends, HTTPException, status, APIRouter, Query
from fastapi.security import OAuth2PasswordBearer, OAuth2PasswordRequestForm
from sqlalchemy.orm import Session
from typing import Annotated, List, Optional, Dict
from datetime import datetime, timedelta

from .database import Base, engine, get_db
from .models import user as user_model
from .models import product as product_model
from .models import order as order_model
from .models import review as review_model
from .models import message as message_model
from .models import promotion as promotion_model
from .schemas import UserCreate, User, Token, ProductCreate, Product, OrderCreate, OrderUpdate, Order, CartItem, Cart, ReviewCreate, Review, MessageCreate, Message, PromotionCreate, Promotion
from .auth_utils import verify_password, get_password_hash, create_access_token, decode_access_token

app = FastAPI()

# Create database tables
Base.metadata.create_all(bind=engine)

oauth2_scheme = OAuth2PasswordBearer(tokenUrl="token")

# In-memory cart for demonstration purposes
cart: Dict[int, CartItem] = {}

async def get_current_user(token: Annotated[str, Depends(oauth2_scheme)], db: Session = Depends(get_db)):
    credentials_exception = HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED,
        detail="Could not validate credentials",
        headers={"WWW-Authenticate": "Bearer"},
    )
    username = decode_access_token(token)
    if username is None:
        raise credentials_exception
    db_user = db.query(user_model.User).filter(user_model.User.username == username).first()
    if db_user is None:
        raise credentials_exception
    return db_user

async def get_current_active_seller(current_user: Annotated[User, Depends(get_current_user)]):
    if not current_user.is_seller:
        raise HTTPException(status_code=403, detail="Only sellers can perform this action")
    return current_user

@app.get("/")
async def root():
    return {"message": "Welcome to HobbyHatch API"}

@app.post("/register", response_model=User)
async def register_user(user: UserCreate, db: Session = Depends(get_db)):
    db_user = db.query(user_model.User).filter(user_model.User.username == user.username).first()
    if db_user:
        raise HTTPException(status_code=400, detail="Username already registered")
    db_user = db.query(user_model.User).filter(user_model.User.email == user.email).first()
    if db_user:
        raise HTTPException(status_code=400, detail="Email already registered")

    hashed_password = get_password_hash(user.password)
    db_user = user_model.User(username=user.username, email=user.email, hashed_password=hashed_password, is_seller=user.is_seller)
    db.add(db_user)
    db.commit()
    db.refresh(db_user)
    return db_user

@app.post("/token", response_model=Token)
async def login_for_access_token(form_data: Annotated[OAuth2PasswordRequestForm, Depends()], db: Session = Depends(get_db)):
    db_user = db.query(user_model.User).filter(user_model.User.username == form_data.username).first()
    if not db_user or not verify_password(form_data.password, db_user.hashed_password):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect username or password",
            headers={"WWW-Authenticate": "Bearer"},
        )
    access_token = create_access_token(data={"sub": db_user.username})
    return {"access_token": access_token, "token_type": "bearer"}

@app.get("/users/me", response_model=User)
async def read_users_me(current_user: Annotated[User, Depends(get_current_user)]):
    return current_user

# Product management endpoints
@app.post("/products", response_model=Product)
async def create_product(product: ProductCreate, current_user: Annotated[User, Depends(get_current_active_seller)], db: Session = Depends(get_db)):
    db_product = product_model.Product(**product.dict(), seller_id=current_user.id)
    db.add(db_product)
    db.commit()
    db.refresh(db_product)
    return db_product

@app.get("/products/{product_id}", response_model=Product)
async def read_product(product_id: int, db: Session = Depends(get_db)):
    db_product = db.query(product_model.Product).filter(product_model.Product.id == product_id).first()
    if db_product is None:
        raise HTTPException(status_code=404, detail="Product not found")
    return db_product

@app.put("/products/{product_id}", response_model=Product)
async def update_product(product_id: int, product: ProductCreate, current_user: Annotated[User, Depends(get_current_active_seller)], db: Session = Depends(get_db)):
    db_product = db.query(product_model.Product).filter(product_model.Product.id == product_id, product_model.Product.seller_id == current_user.id).first()
    if db_product is None:
        raise HTTPException(status_code=404, detail="Product not found or you don\\\"t have permission to edit this product")

    for key, value in product.dict().items():
        setattr(db_product, key, value)

    db.commit()
    db.refresh(db_product)
    return db_product

@app.delete("/products/{product_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_product(product_id: int, current_user: Annotated[User, Depends(get_current_active_seller)], db: Session = Depends(get_db)):
    db_product = db.query(product_model.Product).filter(product_model.Product.id == product_id, product_model.Product.seller_id == current_user.id).first()
    if db_product is None:
        raise HTTPException(status_code=404, detail="Product not found or you don\\\"t have permission to delete this product")

    db.delete(db_product)
    db.commit()
    return

# Customer product browsing and searching endpoints
@app.get("/products", response_model=List[Product])
async def get_all_products(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    products = db.query(product_model.Product).offset(skip).limit(limit).all()
    return products

@app.get("/products/category/{category_name}", response_model=List[Product])
async def get_products_by_category(category_name: str, skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    products = db.query(product_model.Product).filter(product_model.Product.category == category_name).offset(skip).limit(limit).all()
    if not products:
        raise HTTPException(status_code=404, detail="No products found in this category")
    return products

@app.get("/products/search", response_model=List[Product])
async def search_products(
    query: str = Query(..., min_length=1),
    skip: int = 0,
    limit: int = 100,
    db: Session = Depends(get_db)
):
    products = db.query(product_model.Product).filter(
        (product_model.Product.name.contains(query)) | (product_model.Product.description.contains(query))
    ).offset(skip).limit(limit).all()
    if not products:
        raise HTTPException(status_code=404, detail="No products found matching your query")
    return products

@app.get("/products/coming_soon", response_model=List[Product])
async def get_coming_soon_products(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    products = db.query(product_model.Product).filter(product_model.Product.is_coming_soon == True).offset(skip).limit(limit).all()
    return products

# Order management endpoints
@app.post("/orders", response_model=List[Order])
async def create_orders_from_cart(order_items: OrderCreate, current_user: Annotated[User, Depends(get_current_user)], db: Session = Depends(get_db)):
    created_orders = []
    for order_item in order_items.items:
        product = db.query(product_model.Product).filter(product_model.Product.id == order_item.product_id).first()
        if not product:
            raise HTTPException(status_code=404, detail=f"Product with ID {order_item.product_id} not found")

        if product.quantity >= order_item.quantity:
            product.quantity -= order_item.quantity
            estimated_delivery_time = datetime.utcnow()  # In-stock items delivered immediately (conceptually)
        elif product.quantity == 0:
            # Made-to-order logic: seller sets estimated_delivery_time later
            estimated_delivery_time = None
        else:
            raise HTTPException(status_code=400, detail=f"Not enough stock for product ID {order_item.product_id}. Only {product.quantity} available.")

        total_price = product.price * order_item.quantity
        db_order = order_model.Order(
            product_id=order_item.product_id,
            quantity=order_item.quantity,
            customer_id=current_user.id,
            total_price=total_price,
            order_status="pending",
            estimated_delivery_time=estimated_delivery_time
        )
        db.add(db_order)
        created_orders.append(db_order)
    
    db.commit()
    for order in created_orders:
        db.refresh(order)
    
    # Clear the in-memory cart after successful checkout
    cart.clear()

    return created_orders

@app.put("/orders/{order_id}/estimated_delivery_time", response_model=Order)
async def set_estimated_delivery_time(
    order_id: int,
    estimated_delivery_time: datetime,
    current_user: Annotated[User, Depends(get_current_active_seller)],
    db: Session = Depends(get_db)
):
    db_order = db.query(order_model.Order).filter(order_model.Order.id == order_id).first()
    if not db_order:
        raise HTTPException(status_code=404, detail="Order not found")

    product = db.query(product_model.Product).filter(product_model.Product.id == db_order.product_id).first()
    if not product or product.seller_id != current_user.id:
        raise HTTPException(status_code=403, detail="You don\\\"t have permission to modify this order")
    
    if db_order.product.quantity > 0: # Only for made-to-order items (when quantity was 0)
        raise HTTPException(status_code=400, detail="This order is not for a made-to-order item. Stock was available.")

    db_order.estimated_delivery_time = estimated_delivery_time
    db.commit()
    db.refresh(db_order)
    return db_order

@app.put("/orders/{order_id}/status", response_model=Order)
async def update_order_status(
    order_id: int,
    status_update: str,
    current_user: Annotated[User, Depends(get_current_active_seller)],
    db: Session = Depends(get_db)
):
    db_order = db.query(order_model.Order).filter(order_model.Order.id == order_id).first()
    if not db_order:
        raise HTTPException(status_code=404, detail="Order not found")

    product = db.query(product_model.Product).filter(product_model.Product.id == db_order.product_id).first()
    if not product or product.seller_id != current_user.id:
        raise HTTPException(status_code=403, detail="You don\\\"t have permission to modify this order")

    db_order.order_status = status_update
    db.commit()
    db.refresh(db_order)
    return db_order

@app.get("/orders/me", response_model=List[Order])
async def get_my_orders(current_user: Annotated[User, Depends(get_current_user)], db: Session = Depends(get_db)):
    orders = db.query(order_model.Order).filter(order_model.Order.customer_id == current_user.id).all()
    return orders

@app.get("/seller/orders", response_model=List[Order])
async def get_seller_orders(current_user: Annotated[User, Depends(get_current_active_seller)], db: Session = Depends(get_db)):
    orders = db.query(order_model.Order).join(product_model.Product).filter(product_model.Product.seller_id == current_user.id).all()
    return orders

# Shopping cart endpoints (in-memory for demonstration)
@app.post("/cart/add", response_model=CartItem)
async def add_to_cart(item: CartItem, db: Session = Depends(get_db)):
    product = db.query(product_model.Product).filter(product_model.Product.id == item.product_id).first()
    if not product:
        raise HTTPException(status_code=404, detail="Product not found")

    if item.product_id in cart:
        cart[item.product_id].quantity += item.quantity
    else:
        cart[item.product_id] = item
    return item

@app.delete("/cart/remove/{product_id}", status_code=status.HTTP_204_NO_CONTENT)
async def remove_from_cart(product_id: int):
    if product_id not in cart:
        raise HTTPException(status_code=404, detail="Product not in cart")
    del cart[product_id]
    return

@app.put("/cart/update/{product_id}", response_model=CartItem)
async def update_cart_item(product_id: int, quantity: int, db: Session = Depends(get_db)):
    if product_id not in cart:
        raise HTTPException(status_code=404, detail="Product not in cart")
    if quantity <= 0:
        del cart[product_id]
        return
    product = db.query(product_model.Product).filter(product_model.Product.id == product_id).first()
    if not product:
        raise HTTPException(status_code=404, detail="Product not found")
    
    cart[product_id].quantity = quantity
    return cart[product_id]

@app.get("/cart", response_model=Cart)
async def view_cart(db: Session = Depends(get_db)):
    total_price = 0.0
    total_items = 0
    for product_id, item in cart.items():
        product = db.query(product_model.Product).filter(product_model.Product.id == product_id).first()
        if product:
            total_price += product.price * item.quantity
            total_items += item.quantity
    return Cart(items=cart, total_items=total_items, total_price=total_price)

@app.delete("/cart/clear", status_code=status.HTTP_204_NO_CONTENT)
async def clear_cart():
    cart.clear()
    return

# Review and rating endpoints
@app.post("/reviews", response_model=Review)
async def create_review(review: ReviewCreate, current_user: Annotated[User, Depends(get_current_user)], db: Session = Depends(get_db)):
    product = db.query(product_model.Product).filter(product_model.Product.id == review.product_id).first()
    if not product:
        raise HTTPException(status_code=404, detail="Product not found")
    
    db_review = review_model.Review(**review.dict(), reviewer_id=current_user.id)
    db.add(db_review)
    db.commit()
    db.refresh(db_review)
    return db_review

@app.get("/products/{product_id}/reviews", response_model=List[Review])
async def get_product_reviews(product_id: int, skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    reviews = db.query(review_model.Review).filter(review_model.Review.product_id == product_id).offset(skip).limit(limit).all()
    return reviews

@app.get("/users/{user_id}/reviews", response_model=List[Review])
async def get_user_reviews(user_id: int, skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    reviews = db.query(review_model.Review).filter(review_model.Review.reviewer_id == user_id).offset(skip).limit(limit).all()
    return reviews

@app.get("/sellers/{seller_id}/reviews", response_model=List[Review])
async def get_seller_reviews(seller_id: int, skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    reviews = db.query(review_model.Review).join(product_model.Product).filter(product_model.Product.seller_id == seller_id).offset(skip).limit(limit).all()
    return reviews

# Messaging endpoints
@app.post("/messages", response_model=Message)
async def send_message(message: MessageCreate, current_user: Annotated[User, Depends(get_current_user)], db: Session = Depends(get_db)):
    receiver = db.query(user_model.User).filter(user_model.User.id == message.receiver_id).first()
    if not receiver:
        raise HTTPException(status_code=404, detail="Receiver not found")
    
    db_message = message_model.Message(**message.dict(), sender_id=current_user.id)
    db.add(db_message)
    db.commit()
    db.refresh(db_message)
    return db_message

@app.get("/messages/me/sent", response_model=List[Message])
async def get_my_sent_messages(current_user: Annotated[User, Depends(get_current_user)], db: Session = Depends(get_db)):
    messages = db.query(message_model.Message).filter(message_model.Message.sender_id == current_user.id).all()
    return messages

@app.get("/messages/me/received", response_model=List[Message])
async def get_my_received_messages(current_user: Annotated[User, Depends(get_current_user)], db: Session = Depends(get_db)):
    messages = db.query(message_model.Message).filter(message_model.Message.receiver_id == current_user.id).all()
    return messages

@app.put("/messages/{message_id}/read", response_model=Message)
async def mark_message_as_read(message_id: int, current_user: Annotated[User, Depends(get_current_user)], db: Session = Depends(get_db)):
    db_message = db.query(message_model.Message).filter(message_model.Message.id == message_id, message_model.Message.receiver_id == current_user.id).first()
    if not db_message:
        raise HTTPException(status_code=404, detail="Message not found or you are not the receiver")
    
    db_message.is_read = True
    db.commit()
    db.refresh(db_message)
    return db_message

# Promotion management endpoints
@app.post("/promotions", response_model=Promotion)
async def create_promotion(promotion: PromotionCreate, current_user: Annotated[User, Depends(get_current_active_seller)], db: Session = Depends(get_db)):
    if promotion.product_id:
        product = db.query(product_model.Product).filter(product_model.Product.id == promotion.product_id, product_model.Product.seller_id == current_user.id).first()
        if not product:
            raise HTTPException(status_code=404, detail="Product not found or does not belong to you")

    db_promotion = promotion_model.Promotion(**promotion.dict(), seller_id=current_user.id)
    db.add(db_promotion)
    db.commit()
    db.refresh(db_promotion)
    return db_promotion

@app.get("/promotions", response_model=List[Promotion])
async def get_active_promotions(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    current_time = datetime.utcnow()
    promotions = db.query(promotion_model.Promotion).filter(
        promotion_model.Promotion.is_active == True,
        promotion_model.Promotion.start_date <= current_time,
        promotion_model.Promotion.end_date >= current_time
    ).offset(skip).limit(limit).all()
    return promotions

@app.get("/promotions/me", response_model=List[Promotion])
async def get_my_promotions(current_user: Annotated[User, Depends(get_current_active_seller)], db: Session = Depends(get_db)):
    promotions = db.query(promotion_model.Promotion).filter(promotion_model.Promotion.seller_id == current_user.id).all()
    return promotions

@app.put("/promotions/{promotion_id}", response_model=Promotion)
async def update_promotion(promotion_id: int, promotion: PromotionCreate, current_user: Annotated[User, Depends(get_current_active_seller)], db: Session = Depends(get_db)):
    db_promotion = db.query(promotion_model.Promotion).filter(promotion_model.Promotion.id == promotion_id, promotion_model.Promotion.seller_id == current_user.id).first()
    if db_promotion is None:
        raise HTTPException(status_code=404, detail="Promotion not found or you don\\\"t have permission to edit this promotion")
    
    # Check if product_id is being updated and if it belongs to the seller
    if promotion.product_id is not None and promotion.product_id != db_promotion.product_id:
        product = db.query(product_model.Product).filter(product_model.Product.id == promotion.product_id, product_model.Product.seller_id == current_user.id).first()
        if not product:
            raise HTTPException(status_code=404, detail="New product_id not found or does not belong to you")

    for key, value in promotion.dict().items():
        setattr(db_promotion, key, value)
    
    db.commit()
    db.refresh(db_promotion)
    return db_promotion

@app.delete("/promotions/{promotion_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_promotion(promotion_id: int, current_user: Annotated[User, Depends(get_current_active_seller)], db: Session = Depends(get_db)):
    db_promotion = db.query(promotion_model.Promotion).filter(promotion_model.Promotion.id == promotion_id, promotion_model.Promotion.seller_id == current_user.id).first()
    if db_promotion is None:
        raise HTTPException(status_code=404, detail="Promotion not found or you don\\\"t have permission to delete this promotion")

    db.delete(db_promotion)
    db.commit()
    return
