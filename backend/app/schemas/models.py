"""
Pydantic schemas for API request/response models
"""

from pydantic import BaseModel, EmailStr, Field
from typing import Optional, List, Literal
from datetime import datetime


# ============== Authentication Schemas ==============

class Token(BaseModel):
    access_token: str
    token_type: str


class TokenData(BaseModel):
    username: Optional[str] = None
    role: Optional[str] = None


class UserBase(BaseModel):
    username: str
    email: EmailStr
    full_name: str


class UserCreate(UserBase):
    password: str
    role: Literal["admin", "staff"] = "staff"


class UserInDB(UserBase):
    hashed_password: str
    role: str
    is_active: bool = True


class UserResponse(UserBase):
    role: str
    is_active: bool

    class Config:
        from_attributes = True


# ============== Property Schemas ==============

class PropertyBase(BaseModel):
    title: str = Field(..., min_length=1, max_length=200)
    description: str = Field(..., min_length=1)
    property_type: Literal["house", "flat", "plot", "commercial"]
    purpose: Literal["sale", "rent"]
    price: float = Field(..., gt=0)
    location: str = Field(..., min_length=1)
    bedrooms: Optional[int] = Field(None, ge=0)
    bathrooms: Optional[int] = Field(None, ge=0)
    area_sqft: Optional[float] = Field(None, gt=0)
    images: List[str] = Field(default_factory=list)


class PropertyCreate(PropertyBase):
    pass


class PropertyUpdate(BaseModel):
    title: Optional[str] = Field(None, min_length=1, max_length=200)
    description: Optional[str] = Field(None, min_length=1)
    property_type: Optional[Literal["house", "flat", "plot", "commercial"]] = None
    purpose: Optional[Literal["sale", "rent"]] = None
    price: Optional[float] = Field(None, gt=0)
    location: Optional[str] = Field(None, min_length=1)
    bedrooms: Optional[int] = Field(None, ge=0)
    bathrooms: Optional[int] = Field(None, ge=0)
    area_sqft: Optional[float] = Field(None, gt=0)
    images: Optional[List[str]] = None
    status: Optional[Literal["available", "sold", "rented"]] = None


class PropertyResponse(PropertyBase):
    id: str
    status: Literal["available", "sold", "rented"]
    created_at: str
    updated_at: str

    class Config:
        from_attributes = True


# ============== Inquiry Schemas ==============

class InquiryBase(BaseModel):
    property_id: str
    name: str = Field(..., min_length=1, max_length=100)
    phone: str = Field(..., min_length=10, max_length=20)
    email: EmailStr
    message: str = Field(..., min_length=1)


class InquiryCreate(InquiryBase):
    pass


class InquiryUpdate(BaseModel):
    status: Literal["new", "contacted", "closed"]


class InquiryResponse(InquiryBase):
    id: str
    status: Literal["new", "contacted", "closed"]
    created_at: str
    updated_at: str

    class Config:
        from_attributes = True


# ============== Portfolio Schemas ==============

class PortfolioBase(BaseModel):
    title: str = Field(..., min_length=1, max_length=200)
    service_type: Literal["painting", "flooring", "interiors", "construction", "renovation", "other"]
    description: str = Field(..., min_length=1)
    images: List[str] = Field(default_factory=list)
    completion_date: str  # YYYY-MM-DD format


class PortfolioCreate(PortfolioBase):
    pass


class PortfolioUpdate(BaseModel):
    title: Optional[str] = Field(None, min_length=1, max_length=200)
    service_type: Optional[Literal["painting", "flooring", "interiors", "construction", "renovation", "other"]] = None
    description: Optional[str] = Field(None, min_length=1)
    images: Optional[List[str]] = None
    completion_date: Optional[str] = None


class PortfolioResponse(PortfolioBase):
    id: str
    created_at: str
    updated_at: str

    class Config:
        from_attributes = True


# ============== Common Response Schemas ==============

class MessageResponse(BaseModel):
    message: str
    detail: Optional[str] = None


class ErrorResponse(BaseModel):
    error: str
    detail: Optional[str] = None
