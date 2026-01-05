"""
Inquiry service - Business logic layer for inquiries
"""

from typing import List, Optional
from app.repositories.inquiry_repository import InquiryRepository
from app.repositories.property_repository import PropertyRepository
from app.schemas.models import InquiryCreate, InquiryUpdate, InquiryResponse
from fastapi import HTTPException, status


class InquiryService:
    """Service for inquiry business logic"""
    
    def __init__(self):
        self.repository = InquiryRepository()
        self.property_repository = PropertyRepository()
    
    def get_all_inquiries(
        self,
        property_id: Optional[str] = None,
        status: Optional[str] = None
    ) -> List[InquiryResponse]:
        """Get all inquiries with filters"""
        inquiries = self.repository.get_all(property_id=property_id, status=status)
        return [InquiryResponse(**inq) for inq in inquiries]
    
    def get_inquiry_by_id(self, inquiry_id: str) -> Optional[InquiryResponse]:
        """Get an inquiry by ID"""
        inquiry = self.repository.get_by_id(inquiry_id)
        if inquiry:
            return InquiryResponse(**inquiry)
        return None
    
    def create_inquiry(self, inquiry_data: InquiryCreate) -> InquiryResponse:
        """Create a new inquiry"""
        # Verify property exists
        property_item = self.property_repository.get_by_id(inquiry_data.property_id)
        if not property_item:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail=f"Property with ID {inquiry_data.property_id} not found"
            )
        
        inquiry_dict = inquiry_data.model_dump()
        new_inquiry = self.repository.create(inquiry_dict)
        return InquiryResponse(**new_inquiry)
    
    def update_inquiry_status(
        self,
        inquiry_id: str,
        update_data: InquiryUpdate
    ) -> Optional[InquiryResponse]:
        """Update inquiry status"""
        updated_inquiry = self.repository.update_status(inquiry_id, update_data.status)
        if updated_inquiry:
            return InquiryResponse(**updated_inquiry)
        return None
