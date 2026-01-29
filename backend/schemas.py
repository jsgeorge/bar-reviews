from pydantic import BaseModel, EmailStr, Field
from typing import Optional, List
from datetime import datetime


# ============ User Schemas ============

class UserBase(BaseModel):
    email: EmailStr
    username: str = Field(..., min_length=3, max_length=100)
    full_name: Optional[str] = None


class UserCreate(UserBase):
    password: str = Field(..., min_length=6)


class UserLogin(BaseModel):
    email: EmailStr
    password: str


class UserResponse(UserBase):
    id: int
    avatar_url: Optional[str] = None
    created_at: datetime
    
    class Config:
        from_attributes = True


class UserWithReviews(UserResponse):
    reviews: List["ReviewResponse"] = []


# ============ Review Schemas ============

class ReviewBase(BaseModel):
    bar_name: str = Field(..., min_length=1, max_length=255)
    location: str = Field(..., min_length=1, max_length=255)
    neighborhood: Optional[str] = Field(None, max_length=255)
    rating: float = Field(..., ge=1, le=5)
    title: str = Field(..., min_length=1, max_length=255)
    content: str = Field(..., min_length=10)
    atmosphere_rating: Optional[int] = Field(None, ge=1, le=5)
    drink_quality_rating: Optional[int] = Field(None, ge=1, le=5)
    service_rating: Optional[int] = Field(None, ge=1, le=5)
    value_rating: Optional[int] = Field(None, ge=1, le=5)
    image_url: Optional[str] = None
    visit_date: Optional[datetime] = None


class ReviewCreate(ReviewBase):
    pass


class ReviewUpdate(BaseModel):
    bar_name: Optional[str] = Field(None, min_length=1, max_length=255)
    location: Optional[str] = Field(None, min_length=1, max_length=255)
    neighborhood: Optional[str] = Field(None, max_length=255)
    rating: Optional[float] = Field(None, ge=1, le=5)
    title: Optional[str] = Field(None, min_length=1, max_length=255)
    content: Optional[str] = Field(None, min_length=10)
    atmosphere_rating: Optional[int] = Field(None, ge=1, le=5)
    drink_quality_rating: Optional[int] = Field(None, ge=1, le=5)
    service_rating: Optional[int] = Field(None, ge=1, le=5)
    value_rating: Optional[int] = Field(None, ge=1, le=5)
    image_url: Optional[str] = None
    visit_date: Optional[datetime] = None


class ReviewResponse(ReviewBase):
    id: int
    author_id: int
    created_at: datetime
    updated_at: Optional[datetime] = None
    author: Optional[UserResponse] = None
    
    class Config:
        from_attributes = True


# ============ Auth Schemas ============

class Token(BaseModel):
    access_token: str
    token_type: str = "bearer"


class TokenData(BaseModel):
    user_id: Optional[int] = None
    email: Optional[str] = None


# Update forward references
UserWithReviews.model_rebuild()
