"""
Portfolio service - Business logic layer for portfolio
"""

from typing import List, Optional
from app.repositories.portfolio_repository import PortfolioRepository
from app.schemas.models import PortfolioCreate, PortfolioUpdate, PortfolioResponse


class PortfolioService:
    """Service for portfolio business logic"""
    
    def __init__(self):
        self.repository = PortfolioRepository()
    
    def get_all_portfolio_items(
        self,
        service_type: Optional[str] = None
    ) -> List[PortfolioResponse]:
        """Get all portfolio items with filters"""
        portfolio_items = self.repository.get_all(service_type=service_type)
        return [PortfolioResponse(**item) for item in portfolio_items]
    
    def get_portfolio_by_id(self, portfolio_id: str) -> Optional[PortfolioResponse]:
        """Get a portfolio item by ID"""
        portfolio_item = self.repository.get_by_id(portfolio_id)
        if portfolio_item:
            return PortfolioResponse(**portfolio_item)
        return None
    
    def create_portfolio_item(self, portfolio_data: PortfolioCreate) -> PortfolioResponse:
        """Create a new portfolio item"""
        portfolio_dict = portfolio_data.model_dump()
        new_portfolio = self.repository.create(portfolio_dict)
        return PortfolioResponse(**new_portfolio)
    
    def update_portfolio_item(
        self,
        portfolio_id: str,
        update_data: PortfolioUpdate
    ) -> Optional[PortfolioResponse]:
        """Update a portfolio item"""
        update_dict = update_data.model_dump(exclude_unset=True)
        updated_portfolio = self.repository.update(portfolio_id, update_dict)
        if updated_portfolio:
            return PortfolioResponse(**updated_portfolio)
        return None
    
    def delete_portfolio_item(self, portfolio_id: str) -> bool:
        """Delete a portfolio item"""
        return self.repository.delete(portfolio_id)
