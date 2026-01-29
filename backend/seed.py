"""
Database initialization and seed data script.
Run this script to create initial data for testing.
"""
from sqlalchemy.orm import Session
from database import SessionLocal, engine, Base
from models import User, Review
from auth import get_password_hash
from datetime import datetime, timedelta
import random


def seed_database():
    # Create tables
    Base.metadata.create_all(bind=engine)
    
    db = SessionLocal()
    
    try:
        # Check if data already exists
        existing_users = db.query(User).first()
        if existing_users:
            print("Database already has data. Skipping seed.")
            return
        
        # Create demo users
        users = [
            User(
                email="demo@hipsters.bar",
                username="cocktail_connoisseur",
                full_name="Alex Thompson",
                hashed_password=get_password_hash("password123")
            ),
            User(
                email="whiskey@hipsters.bar",
                username="whiskey_wanderer",
                full_name="Jordan Blake",
                hashed_password=get_password_hash("password123")
            ),
            User(
                email="craft@hipsters.bar",
                username="craft_seeker",
                full_name="Sam Rivera",
                hashed_password=get_password_hash("password123")
            ),
        ]
        
        for user in users:
            db.add(user)
        db.commit()
        
        # Refresh to get IDs
        for user in users:
            db.refresh(user)
        
        # Create demo reviews
        reviews_data = [
            {
                "bar_name": "The Whiskey Library",
                "location": "Portland, OR",
                "rating": 5.0,
                "title": "A whiskey lover's paradise",
                "content": "Over 1,500 whiskeys and a speakeasy vibe that actually delivers on the promise. The bartenders here aren't just pouring drinks—they're curating experiences. Asked for something smoky with a hint of sweetness and got a perfect pour of a Japanese whisky I'd never heard of. The leather chairs, dim lighting, and jazz in the background make this the perfect spot for a quiet evening.",
                "atmosphere_rating": 5,
                "drink_quality_rating": 5,
                "service_rating": 5,
                "value_rating": 4,
                "author_id": users[0].id
            },
            {
                "bar_name": "Death & Co",
                "location": "New York, NY",
                "rating": 4.5,
                "title": "The cocktail bar that started it all",
                "content": "The cocktail bar that launched a thousand imitators. Still the original, still the best. The menu is a masterclass in cocktail craftsmanship—each drink tells a story. Yes, you'll wait in line. Yes, it's worth it. The Oaxacan Old Fashioned changed my understanding of what a cocktail could be.",
                "atmosphere_rating": 5,
                "drink_quality_rating": 5,
                "service_rating": 4,
                "value_rating": 3,
                "author_id": users[1].id
            },
            {
                "bar_name": "Bar Agricole",
                "location": "San Francisco, CA",
                "rating": 4.5,
                "title": "Farm-to-glass done right",
                "content": "Farm-to-glass cocktails in a LEED-certified space. Pretentious? Maybe. Worth it? Absolutely. They make their own bitters, source local spirits, and the attention to detail is obsessive. The industrial-chic space with its soaring ceilings and natural light is unlike any other bar I've been to.",
                "atmosphere_rating": 5,
                "drink_quality_rating": 5,
                "service_rating": 4,
                "value_rating": 3,
                "author_id": users[2].id
            },
            {
                "bar_name": "Canon",
                "location": "Seattle, WA",
                "rating": 4.8,
                "title": "Spirits collection of your dreams",
                "content": "If you're serious about spirits, Canon is a pilgrimage. Their collection of rare bottles spans floor to ceiling—literally thousands of options. The bartenders are walking encyclopedias who can guide you through the massive menu. The vintage vibes and low lighting create an atmosphere that transports you back in time.",
                "atmosphere_rating": 5,
                "drink_quality_rating": 5,
                "service_rating": 5,
                "value_rating": 4,
                "author_id": users[0].id
            },
            {
                "bar_name": "Lost Lake",
                "location": "Chicago, IL",
                "rating": 4.6,
                "title": "Tiki perfection in the Midwest",
                "content": "A tiki bar that doesn't rely on kitschy gimmicks to impress. The drinks are complex, balanced, and dangerously drinkable. Their house-made orgeat and falernum elevate every cocktail. The space is cozy without being cramped, and the staff genuinely cares about the craft.",
                "atmosphere_rating": 4,
                "drink_quality_rating": 5,
                "service_rating": 5,
                "value_rating": 4,
                "author_id": users[1].id
            },
            {
                "bar_name": "The Violet Hour",
                "location": "Chicago, IL",
                "rating": 4.4,
                "title": "Speakeasy sophistication",
                "content": "Finding the unmarked door is part of the experience. Inside, the high-backed booths create intimate spaces for conversation, and the no-standing policy means everyone is seated and relaxed. The cocktail menu changes seasonally, always showcasing creative techniques and premium ingredients.",
                "atmosphere_rating": 5,
                "drink_quality_rating": 4,
                "service_rating": 4,
                "value_rating": 3,
                "author_id": users[2].id
            },
        ]
        
        for i, review_data in enumerate(reviews_data):
            review = Review(
                **review_data,
                visit_date=datetime.now() - timedelta(days=random.randint(1, 90))
            )
            db.add(review)
        
        db.commit()
        print("Database seeded successfully!")
        print(f"Created {len(users)} users and {len(reviews_data)} reviews.")
        print("\nDemo login credentials:")
        print("Email: demo@hipsters.bar")
        print("Password: password123")
        
    except Exception as e:
        print(f"Error seeding database: {e}")
        db.rollback()
    finally:
        db.close()


if __name__ == "__main__":
    seed_database()
