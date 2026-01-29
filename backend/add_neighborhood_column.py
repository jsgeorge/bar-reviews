"""
Migration script to add neighborhood column to reviews table
Run this script once to add the new column to the existing database
"""
from sqlalchemy import text
from database import engine

def add_neighborhood_column():
    """Add neighborhood column to reviews table"""
    with engine.connect() as connection:
        try:
            # Check if column already exists
            check_query = text("""
                SELECT column_name
                FROM information_schema.columns
                WHERE table_name='reviews' AND column_name='neighborhood'
            """)
            result = connection.execute(check_query)
            if result.fetchone():
                print("Column 'neighborhood' already exists in reviews table")
                return

            # Add the neighborhood column
            alter_query = text("""
                ALTER TABLE reviews
                ADD COLUMN neighborhood VARCHAR(255)
            """)
            connection.execute(alter_query)

            # Add index for searchability
            index_query = text("""
                CREATE INDEX IF NOT EXISTS ix_reviews_neighborhood
                ON reviews (neighborhood)
            """)
            connection.execute(index_query)

            connection.commit()
            print("Successfully added 'neighborhood' column to reviews table with index")

        except Exception as e:
            print(f"Error adding neighborhood column: {e}")
            connection.rollback()
            raise

if __name__ == "__main__":
    add_neighborhood_column()
