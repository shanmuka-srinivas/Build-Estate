"""
Inquiry router
"""

from typing import List, Optional
from fastapi import APIRouter, Depends, HTTPException, status, Query
from app.schemas.models import InquiryCreate, InquiryUpdate, InquiryResponse, MessageResponse
from app.services.inquiry_service import InquiryService
from app.auth.security import require_staff


router = APIRouter(prefix="/api/inquiries", tags=["Inquiries"])
inquiry_service = InquiryService()


@router.post("", response_model=InquiryResponse, status_code=status.HTTP_201_CREATED)
async def create_inquiry(inquiry_data: InquiryCreate):
    """
    Submit a new inquiry (Public)
    
    Public users can submit inquiries for properties
    """
    return inquiry_service.create_inquiry(inquiry_data)


@router.get("", response_model=List[InquiryResponse])
async def get_inquiries(
    property_id: Optional[str] = Query(None, description="Filter by property ID"),
    status_filter: Optional[str] = Query(None, alias="status", description="Filter by status"),
    current_user = Depends(require_staff)
):
    """
    Get all inquiries (Admin/Staff only)
    
    Supports filtering by:
    - property_id: Get inquiries for specific property
    - status: new, contacted, closed
    
    Requires authentication with admin or staff role
    """
    return inquiry_service.get_all_inquiries(
        property_id=property_id,
        status=status_filter
    )


@router.get("/{inquiry_id}", response_model=InquiryResponse)
async def get_inquiry(
    inquiry_id: str,
    current_user = Depends(require_staff)
):
    """
    Get inquiry by ID (Admin/Staff only)
    
    Requires authentication with admin or staff role
    """
    inquiry = inquiry_service.get_inquiry_by_id(inquiry_id)
    if not inquiry:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Inquiry with ID {inquiry_id} not found"
        )
    return inquiry


@router.put("/{inquiry_id}", response_model=InquiryResponse)
async def update_inquiry_status(
    inquiry_id: str,
    update_data: InquiryUpdate,
    current_user = Depends(require_staff)
):
    """
    Update inquiry status (Admin/Staff only)
    
    Status options: new, contacted, closed
    
    Requires authentication with admin or staff role
    """
    updated_inquiry = inquiry_service.update_inquiry_status(inquiry_id, update_data)
    if not updated_inquiry:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Inquiry with ID {inquiry_id} not found"
        )
    return updated_inquiry
