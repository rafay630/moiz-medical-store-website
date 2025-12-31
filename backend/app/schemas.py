from pydantic import BaseModel, Field, validator
from datetime import datetime
from typing import Optional
import re


class UserCreate(BaseModel):
    name: str = Field(..., min_length=2, max_length=255)
    whatsapp_number: str = Field(..., min_length=10, max_length=20)
    
    @validator('whatsapp_number')
    def validate_whatsapp(cls, v):
        # Remove spaces and special characters for validation
        cleaned = re.sub(r'[^\d+]', '', v)
        if not re.match(r'^\+?\d{10,15}$', cleaned):
            raise ValueError('Invalid WhatsApp number format')
        return cleaned


class UserResponse(BaseModel):
    id: int
    name: str
    whatsapp_number: str
    created_at: datetime
    
    class Config:
        from_attributes = True


class OrderCreate(BaseModel):
    name: str = Field(..., min_length=2, max_length=255)
    whatsapp_number: str = Field(..., min_length=10, max_length=20)
    address: str = Field(..., min_length=10)
    message: Optional[str] = None
    prescription_url: str
    file_name: str
    file_size: int
    
    @validator('whatsapp_number')
    def validate_whatsapp(cls, v):
        cleaned = re.sub(r'[^\d+]', '', v)
        if not re.match(r'^\+?\d{10,15}$', cleaned):
            raise ValueError('Invalid WhatsApp number format')
        return cleaned


class OrderResponse(BaseModel):
    id: int
    user_id: int
    address: str
    message: Optional[str]
    status: str
    created_at: datetime
    updated_at: datetime
    
    class Config:
        from_attributes = True


class PrescriptionResponse(BaseModel):
    id: int
    order_id: int
    file_url: str
    file_name: str
    file_size: int
    uploaded_at: datetime
    
    class Config:
        from_attributes = True


class OrderDetailResponse(BaseModel):
    order: OrderResponse
    user: UserResponse
    prescription: PrescriptionResponse
    
    class Config:
        from_attributes = True


class FileUploadResponse(BaseModel):
    file_url: str
    file_name: str
    file_size: int
    message: str = "File uploaded successfully"


class OrderCreateResponse(BaseModel):
    order_id: int
    message: str
    status: str
    whatsapp_sent: bool
