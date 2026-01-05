"""
Property service - Business logic layer for properties
"""

from typing import List, Optional
from app.repositories.property_repository import PropertyRepository
from app.schemas.models import PropertyCreate, PropertyUpdate, PropertyResponse


class PropertyService:
    """Service for property business logic"""
    
    def __init__(self):
        self.repository = PropertyRepository()
    
    def get_all_properties(
        self,
        property_type: Optional[str] = None,
        purpose: Optional[str] = None,
        min_price: Optional[float] = None,
        max_price: Optional[float] = None,
        location: Optional[str] = None,
        status: Optional[str] = None
    ) -> List[PropertyResponse]:
        """Get all properties with filters"""
        properties = self.repository.get_all(
            property_type=property_type,
            purpose=purpose,
            min_price=min_price,
            max_price=max_price,
            location=location,
            status=status
        )
        return [PropertyResponse(**prop) for prop in properties]
    
    def get_property_by_id(self, property_id: str) -> Optional[PropertyResponse]:
        """Get a property by ID"""
        property_item = self.repository.get_by_id(property_id)
        if property_item:
            return PropertyResponse(**property_item)
        return None
    
    def create_property(self, property_data: PropertyCreate) -> PropertyResponse:
        """Create a new property"""
        property_dict = property_data.model_dump()
        new_property = self.repository.create(property_dict)
        return PropertyResponse(**new_property)
    
    def update_property(
        self, 
        property_id: str, 
        update_data: PropertyUpdate
    ) -> Optional[PropertyResponse]:
        """Update a property"""
        update_dict = update_data.model_dump(exclude_unset=True)
        updated_property = self.repository.update(property_id, update_dict)
        if updated_property:
            return PropertyResponse(**updated_property)
        return None
    
    def delete_property(self, property_id: str) -> bool:
        """Delete a property"""
        return self.repository.delete(property_id)
