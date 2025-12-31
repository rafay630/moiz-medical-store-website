from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.database import get_db
from app.schemas import OrderCreate, OrderCreateResponse, OrderDetailResponse
from app.services.order_service import order_service
from slowapi import Limiter
from slowapi.util import get_remote_address
import logging

logger = logging.getLogger(__name__)
router = APIRouter()
limiter = Limiter(key_func=get_remote_address)


@router.post("/create-order", response_model=OrderCreateResponse)
@limiter.limit("10/minute")
async def create_order(
    order_data: OrderCreate,
    db: Session = Depends(get_db)
):
    """
    Create a new pharmacy order
    
    - Creates/finds user by WhatsApp number
    - Creates order record
    - Links prescription file
    - Sends WhatsApp notifications (pharmacy + customer)
    - Returns order ID and confirmation
    """
    try:
        result = await order_service.create_order(order_data, db)
        
        return OrderCreateResponse(**result)
    
    except Exception as e:
        logger.error(f"Error creating order: {str(e)}")
        raise HTTPException(status_code=500, detail="Failed to create order")


@router.get("/order-status/{order_id}", response_model=OrderDetailResponse)
async def get_order_status(
    order_id: int,
    db: Session = Depends(get_db)
):
    """
    Get order details and status
    
    - Returns order, user, and prescription information
    - For customer order tracking
    """
    try:
        result = order_service.get_order_details(order_id, db)
        
        if not result:
            raise HTTPException(status_code=404, detail="Order not found")
        
        return OrderDetailResponse(**result)
    
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error fetching order: {str(e)}")
        raise HTTPException(status_code=500, detail="Failed to fetch order details")
