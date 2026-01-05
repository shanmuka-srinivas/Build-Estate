"""
Property router
"""

from typing import List, Optional
from fastapi import APIRouter, Depends, HTTPException, status, Query
from app.schemas.models import PropertyCreate, PropertyUpdate, PropertyResponse, MessageResponse
from app.services.property_service import PropertyService
from app.auth.security import require_staff, require_admin


router = APIRouter(prefix="/api/properties", tags=["Properties"])
property_service = PropertyService()


@router.get("", response_model=List[PropertyResponse])
async def get_properties(
    property_type: Optional[str] = Query(None, description="Filter by property type"),
    purpose: Optional[str] = Query(None, description="Filter by purpose (sale/rent)"),
    min_price: Optional[float] = Query(None, description="Minimum price"),
    max_price: Optional[float] = Query(None, description="Maximum price"),
    location: Optional[str] = Query(None, description="Filter by location (partial match)"),
    status: Optional[str] = Query(None, description="Filter by status")
):
    """
    Get all properties (Public)
    
    Supports filtering by:
    - property_type: house, flat, plot, commercial
    - purpose: sale, rent
    - price range: min_price, max_price
    - location: partial text match
    - status: available, sold, rented
    """
    return property_service.get_all_properties(
        property_type=property_type,
        purpose=purpose,
        min_price=min_price,
        max_price=max_price,
        location=location,
        status=status
    )


@router.get("/{property_id}", response_model=PropertyResponse)
async def get_property(property_id: str):
    """
    Get property by ID (Public)
    """
    property_item = property_service.get_property_by_id(property_id)
    if not property_item:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Property with ID {property_id} not found"
        )
    return property_item


@router.post("", response_model=PropertyResponse, status_code=status.HTTP_201_CREATED)
async def create_property(
    property_data: PropertyCreate,
    current_user = Depends(require_staff)
):
    """
    Create a new property (Admin/Staff only)
    
    Requires authentication with admin or staff role
    """
    return property_service.create_property(property_data)


@router.put("/{property_id}", response_model=PropertyResponse)
async def update_property(
    property_id: str,
    property_data: PropertyUpdate,
    current_user = Depends(require_staff)
):
    """
    Update a property (Admin/Staff only)
    
    Requires authentication with admin or staff role
    """
    updated_property = property_service.update_property(property_id, property_data)
    if not updated_property:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Property with ID {property_id} not found"
        )
    return updated_property


@router.delete("/{property_id}", response_model=MessageResponse)
async def delete_property(
    property_id: str,
    current_user = Depends(require_admin)
):
    """
    Delete a property (Admin only)
    
    Requires authentication with admin role
    """
    success = property_service.delete_property(property_id)
    if not success:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Property with ID {property_id} not found"
        )
    return MessageResponse(message="Property deleted successfully")
