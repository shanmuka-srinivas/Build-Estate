"""
Portfolio router
"""

from typing import List, Optional
from fastapi import APIRouter, Depends, HTTPException, status, Query
from app.schemas.models import PortfolioCreate, PortfolioUpdate, PortfolioResponse, MessageResponse
from app.services.portfolio_service import PortfolioService
from app.auth.security import require_staff, require_admin


router = APIRouter(prefix="/api/portfolio", tags=["Portfolio"])
portfolio_service = PortfolioService()


@router.get("", response_model=List[PortfolioResponse])
async def get_portfolio(
    service_type: Optional[str] = Query(None, description="Filter by service type")
):
    """
    Get all portfolio items (Public)
    
    Supports filtering by:
    - service_type: painting, flooring, interiors, construction, renovation, other
    """
    return portfolio_service.get_all_portfolio_items(service_type=service_type)


@router.get("/{portfolio_id}", response_model=PortfolioResponse)
async def get_portfolio_item(portfolio_id: str):
    """
    Get portfolio item by ID (Public)
    """
    portfolio_item = portfolio_service.get_portfolio_by_id(portfolio_id)
    if not portfolio_item:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Portfolio item with ID {portfolio_id} not found"
        )
    return portfolio_item


@router.post("", response_model=PortfolioResponse, status_code=status.HTTP_201_CREATED)
async def create_portfolio_item(
    portfolio_data: PortfolioCreate,
    current_user = Depends(require_staff)
):
    """
    Create a new portfolio item (Admin/Staff only)
    
    Requires authentication with admin or staff role
    """
    return portfolio_service.create_portfolio_item(portfolio_data)


@router.put("/{portfolio_id}", response_model=PortfolioResponse)
async def update_portfolio_item(
    portfolio_id: str,
    portfolio_data: PortfolioUpdate,
    current_user = Depends(require_staff)
):
    """
    Update a portfolio item (Admin/Staff only)
    
    Requires authentication with admin or staff role
    """
    updated_portfolio = portfolio_service.update_portfolio_item(portfolio_id, portfolio_data)
    if not updated_portfolio:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Portfolio item with ID {portfolio_id} not found"
        )
    return updated_portfolio


@router.delete("/{portfolio_id}", response_model=MessageResponse)
async def delete_portfolio_item(
    portfolio_id: str,
    current_user = Depends(require_admin)
):
    """
    Delete a portfolio item (Admin only)
    
    Requires authentication with admin role
    """
    success = portfolio_service.delete_portfolio_item(portfolio_id)
    if not success:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Portfolio item with ID {portfolio_id} not found"
        )
    return MessageResponse(message="Portfolio item deleted successfully")
