"""
Portfolio repository - Data access layer for portfolio items
"""

from typing import List, Optional
from datetime import datetime
from app.database.memory import portfolio_db, get_next_id


class PortfolioRepository:
    """Repository for portfolio data access"""
    
    @staticmethod
    def get_all(service_type: Optional[str] = None) -> List[dict]:
        """Get all portfolio items with optional filters"""
        portfolio_items = list(portfolio_db.values())
        
        # Apply filters
        if service_type:
            portfolio_items = [p for p in portfolio_items if p["service_type"] == service_type]
        
        # Sort by completion_date descending (newest first)
        portfolio_items.sort(key=lambda x: x["completion_date"], reverse=True)
        
        return portfolio_items
    
    @staticmethod
    def get_by_id(portfolio_id: str) -> Optional[dict]:
        """Get a portfolio item by ID"""
        return portfolio_db.get(portfolio_id)
    
    @staticmethod
    def create(portfolio_data: dict) -> dict:
        """Create a new portfolio item"""
        portfolio_id = get_next_id("portfolio")
        new_portfolio = {
            "id": portfolio_id,
            **portfolio_data,
            "created_at": datetime.now().isoformat(),
            "updated_at": datetime.now().isoformat(),
        }
        portfolio_db[portfolio_id] = new_portfolio
        return new_portfolio
    
    @staticmethod
    def update(portfolio_id: str, update_data: dict) -> Optional[dict]:
        """Update a portfolio item"""
        portfolio_item = portfolio_db.get(portfolio_id)
        if not portfolio_item:
            return None
        
        # Update fields
        for key, value in update_data.items():
            if value is not None:
                portfolio_item[key] = value
        
        portfolio_item["updated_at"] = datetime.now().isoformat()
        portfolio_db[portfolio_id] = portfolio_item
        return portfolio_item
    
    @staticmethod
    def delete(portfolio_id: str) -> bool:
        """Delete a portfolio item"""
        if portfolio_id in portfolio_db:
            del portfolio_db[portfolio_id]
            return True
        return False
