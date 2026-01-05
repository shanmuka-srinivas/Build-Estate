"""
Inquiry repository - Data access layer for inquiries
"""

from typing import List, Optional
from datetime import datetime
from app.database.memory import inquiries_db, get_next_id


class InquiryRepository:
    """Repository for inquiry data access"""
    
    @staticmethod
    def get_all(property_id: Optional[str] = None, status: Optional[str] = None) -> List[dict]:
        """Get all inquiries with optional filters"""
        inquiries = list(inquiries_db.values())
        
        # Apply filters
        if property_id:
            inquiries = [i for i in inquiries if i["property_id"] == property_id]
        if status:
            inquiries = [i for i in inquiries if i["status"] == status]
        
        # Sort by created_at descending (newest first)
        inquiries.sort(key=lambda x: x["created_at"], reverse=True)
        
        return inquiries
    
    @staticmethod
    def get_by_id(inquiry_id: str) -> Optional[dict]:
        """Get an inquiry by ID"""
        return inquiries_db.get(inquiry_id)
    
    @staticmethod
    def create(inquiry_data: dict) -> dict:
        """Create a new inquiry"""
        inquiry_id = get_next_id("inquiry")
        new_inquiry = {
            "id": inquiry_id,
            **inquiry_data,
            "status": "new",
            "created_at": datetime.now().isoformat(),
            "updated_at": datetime.now().isoformat(),
        }
        inquiries_db[inquiry_id] = new_inquiry
        return new_inquiry
    
    @staticmethod
    def update_status(inquiry_id: str, status: str) -> Optional[dict]:
        """Update inquiry status"""
        inquiry = inquiries_db.get(inquiry_id)
        if not inquiry:
            return None
        
        inquiry["status"] = status
        inquiry["updated_at"] = datetime.now().isoformat()
        inquiries_db[inquiry_id] = inquiry
        return inquiry
