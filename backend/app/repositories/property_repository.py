"""
Property repository - Data access layer for properties
"""

from typing import List, Optional, Dict
from datetime import datetime
from app.database.memory import properties_db, get_next_id


class PropertyRepository:
    """Repository for property data access"""
    
    @staticmethod
    def get_all(
        property_type: Optional[str] = None,
        purpose: Optional[str] = None,
        min_price: Optional[float] = None,
        max_price: Optional[float] = None,
        location: Optional[str] = None,
        status: Optional[str] = None
    ) -> List[dict]:
        """Get all properties with optional filters"""
        properties = list(properties_db.values())
        
        # Apply filters
        if property_type:
            properties = [p for p in properties if p["property_type"] == property_type]
        if purpose:
            properties = [p for p in properties if p["purpose"] == purpose]
        if min_price is not None:
            properties = [p for p in properties if p["price"] >= min_price]
        if max_price is not None:
            properties = [p for p in properties if p["price"] <= max_price]
        if location:
            properties = [p for p in properties if location.lower() in p["location"].lower()]
        if status:
            properties = [p for p in properties if p["status"] == status]
        
        return properties
    
    @staticmethod
    def get_by_id(property_id: str) -> Optional[dict]:
        """Get a property by ID"""
        return properties_db.get(property_id)
    
    @staticmethod
    def create(property_data: dict) -> dict:
        """Create a new property"""
        property_id = get_next_id("property")
        new_property = {
            "id": property_id,
            **property_data,
            "status": "available",
            "created_at": datetime.now().isoformat(),
            "updated_at": datetime.now().isoformat(),
        }
        properties_db[property_id] = new_property
        return new_property
    
    @staticmethod
    def update(property_id: str, update_data: dict) -> Optional[dict]:
        """Update a property"""
        property_item = properties_db.get(property_id)
        if not property_item:
            return None
        
        # Update fields
        for key, value in update_data.items():
            if value is not None:
                property_item[key] = value
        
        property_item["updated_at"] = datetime.now().isoformat()
        properties_db[property_id] = property_item
        return property_item
    
    @staticmethod
    def delete(property_id: str) -> bool:
        """Delete a property"""
        if property_id in properties_db:
            del properties_db[property_id]
            return True
        return False
