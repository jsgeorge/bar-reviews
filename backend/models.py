from sqlalchemy import Column, Integer, String, Text, DateTime, ForeignKey, Float
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func
from database import Base


class User(Base):
    __tablename__ = "users"
    
    id = Column(Integer, primary_key=True, index=True)
    email = Column(String(255), unique=True, index=True, nullable=False)
    username = Column(String(100), unique=True, index=True, nullable=False)
    hashed_password = Column(String(255), nullable=False)
    full_name = Column(String(255), nullable=True)
    avatar_url = Column(String(500), nullable=True)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())
    
    reviews = relationship("Review", back_populates="author")


class Review(Base):
    __tablename__ = "reviews"
    
    id = Column(Integer, primary_key=True, index=True)
    bar_name = Column(String(255), nullable=False, index=True)
    location = Column(String(255), nullable=False)
    neighborhood = Column(String(255), nullable=True, index=True)
    rating = Column(Float, nullable=False)
    title = Column(String(255), nullable=False)
    content = Column(Text, nullable=False)
    atmosphere_rating = Column(Integer, nullable=True)  # 1-5
    drink_quality_rating = Column(Integer, nullable=True)  # 1-5
    service_rating = Column(Integer, nullable=True)  # 1-5
    value_rating = Column(Integer, nullable=True)  # 1-5
    image_url = Column(String(500), nullable=True)
    visit_date = Column(DateTime(timezone=True), nullable=True)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())
    
    author_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    author = relationship("User", back_populates="reviews")
