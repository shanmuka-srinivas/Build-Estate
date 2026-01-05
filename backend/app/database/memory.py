"""
In-memory database for the prototype
Simulates a database with Python dictionaries
"""

from typing import Dict, List
from datetime import datetime

# Storage dictionaries
users_db: Dict[str, dict] = {}
properties_db: Dict[str, dict] = {}
inquiries_db: Dict[str, dict] = {}
portfolio_db: Dict[str, dict] = {}

# Auto-increment counters
counters = {
    "property": 1,
    "inquiry": 1,
    "portfolio": 1,
}


def init_database():
    """Initialize database with default data"""
    import bcrypt
    
    def hash_password(password: str) -> str:
        return bcrypt.hashpw(password.encode('utf-8'), bcrypt.gensalt()).decode('utf-8')
    
    # Create default users
    users_db.clear()
    users_db["admin"] = {
        "username": "admin",
        "email": "admin@realestate.com",
        "full_name": "Admin User",
        "hashed_password": hash_password("admin123"),
        "role": "admin",
        "is_active": True,
    }
    
    users_db["staff"] = {
        "username": "staff",
        "email": "staff@realestate.com",
        "full_name": "Staff User",
        "hashed_password": hash_password("staff123"),
        "role": "staff",
        "is_active": True,
    }
    
    # Create sample properties
    properties_db.clear()
    properties_db["1"] = {
        "id": "1",
        "title": "Luxury 3BHK Apartment in Downtown",
        "description": "Spacious 3BHK apartment with modern amenities, located in the heart of the city. Features include modular kitchen, marble flooring, and balcony with city view.",
        "property_type": "flat",
        "purpose": "sale",
        "price": 8500000,
        "location": "Downtown, City Center",
        "bedrooms": 3,
        "bathrooms": 2,
        "area_sqft": 1450,
        "images": [
            "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800",
            "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800"
        ],
        "status": "available",
        "created_at": datetime.now().isoformat(),
        "updated_at": datetime.now().isoformat(),
    }
    
    properties_db["2"] = {
        "id": "2",
        "title": "Modern 2BHK Flat for Rent",
        "description": "Well-maintained 2BHK flat in a gated community with 24/7 security, gym, and swimming pool.",
        "property_type": "flat",
        "purpose": "rent",
        "price": 25000,
        "location": "Greenfield Society, North Zone",
        "bedrooms": 2,
        "bathrooms": 2,
        "area_sqft": 1100,
        "images": [
            "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800"
        ],
        "status": "available",
        "created_at": datetime.now().isoformat(),
        "updated_at": datetime.now().isoformat(),
    }
    
    properties_db["3"] = {
        "id": "3",
        "title": "Spacious Villa with Garden",
        "description": "Independent 4BHK villa with private garden, parking for 2 cars, and premium fixtures.",
        "property_type": "house",
        "purpose": "sale",
        "price": 15000000,
        "location": "Palm Grove, West District",
        "bedrooms": 4,
        "bathrooms": 3,
        "area_sqft": 2500,
        "images": [
            "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=800"
        ],
        "status": "available",
        "created_at": datetime.now().isoformat(),
        "updated_at": datetime.now().isoformat(),
    }
    
    # Create sample inquiries
    inquiries_db.clear()
    inquiries_db["1"] = {
        "id": "1",
        "property_id": "1",
        "name": "John Doe",
        "phone": "+91-9876543210",
        "email": "john.doe@example.com",
        "message": "I'm interested in viewing this property. Please contact me.",
        "status": "new",
        "created_at": datetime.now().isoformat(),
        "updated_at": datetime.now().isoformat(),
    }
    
    # Create sample portfolio
    portfolio_db.clear()
    portfolio_db["1"] = {
        "id": "1",
        "title": "Modern Office Interior Design",
        "service_type": "interiors",
        "description": "Complete interior renovation of a 3000 sq ft corporate office with modern aesthetics and ergonomic design.",
        "images": [
            "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800"
        ],
        "completion_date": "2025-11-15",
        "created_at": datetime.now().isoformat(),
        "updated_at": datetime.now().isoformat(),
    }
    
    portfolio_db["2"] = {
        "id": "2",
        "title": "Residential Flooring Project",
        "service_type": "flooring",
        "description": "Premium marble and wooden flooring installation for luxury apartments spanning 5000 sq ft.",
        "images": [
            "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800"
        ],
        "completion_date": "2025-10-20",
        "created_at": datetime.now().isoformat(),
        "updated_at": datetime.now().isoformat(),
    }
    
    portfolio_db["3"] = {
        "id": "3",
        "title": "Exterior Painting - Villa Complex",
        "service_type": "painting",
        "description": "Weather-resistant exterior painting for 10 villas with premium Asian Paints products.",
        "images": [
            "https://images.unsplash.com/photo-1562259949-e8e7689d7828?w=800"
        ],
        "completion_date": "2025-09-30",
        "created_at": datetime.now().isoformat(),
        "updated_at": datetime.now().isoformat(),
    }
    
    # Reset counters
    counters["property"] = 4
    counters["inquiry"] = 2
    counters["portfolio"] = 4


def get_next_id(entity_type: str) -> str:
    """Generate next ID for an entity"""
    next_id = str(counters[entity_type])
    counters[entity_type] += 1
    return next_id
