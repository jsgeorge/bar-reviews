from fastapi import APIRouter, Depends, HTTPException, status, Query
from sqlalchemy.orm import Session
from sqlalchemy import desc
from typing import List, Optional

from database import get_db
from models import User, Review
from schemas import ReviewCreate, ReviewUpdate, ReviewResponse
from auth import get_current_user

router = APIRouter(prefix="/reviews", tags=["Reviews"])


@router.get("/", response_model=List[ReviewResponse])
async def get_reviews(
    skip: int = Query(0, ge=0),
    limit: int = Query(10, ge=1, le=100),
    search: Optional[str] = None,
    location: Optional[str] = None,
    min_rating: Optional[float] = Query(None, ge=1, le=5),
    db: Session = Depends(get_db)
):
    """Get all reviews with optional filtering"""
    query = db.query(Review)
    
    if search:
        search_term = f"%{search}%"
        query = query.filter(
            (Review.bar_name.ilike(search_term)) |
            (Review.title.ilike(search_term)) |
            (Review.content.ilike(search_term))
        )
    
    if location:
        query = query.filter(Review.location.ilike(f"%{location}%"))
    
    if min_rating:
        query = query.filter(Review.rating >= min_rating)
    
    reviews = query.order_by(desc(Review.created_at)).offset(skip).limit(limit).all()
    return reviews


@router.get("/featured", response_model=List[ReviewResponse])
async def get_featured_reviews(
    limit: int = Query(6, ge=1, le=20),
    db: Session = Depends(get_db)
):
    """Get top-rated featured reviews"""
    reviews = db.query(Review).order_by(
        desc(Review.rating),
        desc(Review.created_at)
    ).limit(limit).all()
    return reviews


@router.get("/my-reviews", response_model=List[ReviewResponse])
async def get_my_reviews(
    skip: int = Query(0, ge=0),
    limit: int = Query(10, ge=1, le=100),
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Get current user's reviews"""
    reviews = db.query(Review).filter(
        Review.author_id == current_user.id
    ).order_by(desc(Review.created_at)).offset(skip).limit(limit).all()
    return reviews


@router.get("/{review_id}", response_model=ReviewResponse)
async def get_review(review_id: int, db: Session = Depends(get_db)):
    """Get a specific review by ID"""
    review = db.query(Review).filter(Review.id == review_id).first()
    if not review:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Review not found"
        )
    return review


@router.post("/", response_model=ReviewResponse, status_code=status.HTTP_201_CREATED)
async def create_review(
    review_data: ReviewCreate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Create a new review (requires authentication)"""
    new_review = Review(
        **review_data.model_dump(),
        author_id=current_user.id
    )
    
    db.add(new_review)
    db.commit()
    db.refresh(new_review)
    
    return new_review


@router.put("/{review_id}", response_model=ReviewResponse)
async def update_review(
    review_id: int,
    review_data: ReviewUpdate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Update a review (only the author can update)"""
    review = db.query(Review).filter(Review.id == review_id).first()
    
    if not review:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Review not found"
        )
    
    if review.author_id != current_user.id:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="You can only update your own reviews"
        )
    
    update_data = review_data.model_dump(exclude_unset=True)
    for field, value in update_data.items():
        setattr(review, field, value)
    
    db.commit()
    db.refresh(review)
    
    return review


@router.delete("/{review_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_review(
    review_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Delete a review (only the author can delete)"""
    review = db.query(Review).filter(Review.id == review_id).first()
    
    if not review:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Review not found"
        )
    
    if review.author_id != current_user.id:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="You can only delete your own reviews"
        )
    
    db.delete(review)
    db.commit()
    
    return None


@router.get("/cities", response_model=List[str])
async def get_cities(db: Session = Depends(get_db)):
    """Get unique cities from bar locations"""
    cities = db.query(Review.location).distinct().order_by(Review.location).all()
    return [city[0] for city in cities if city[0]]


@router.get("/stats/summary", response_model=dict)
async def get_review_stats(db: Session = Depends(get_db)):
    """Get review statistics"""
    total_reviews = db.query(Review).count()
    total_users = db.query(User).count()

    # Get unique locations count
    locations = db.query(Review.location).distinct().count()

    # Get average rating
    from sqlalchemy import func
    avg_rating = db.query(func.avg(Review.rating)).scalar() or 0

    return {
        "total_reviews": total_reviews,
        "total_users": total_users,
        "total_locations": locations,
        "average_rating": round(float(avg_rating), 2)
    }
