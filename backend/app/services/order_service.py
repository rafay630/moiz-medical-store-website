from sqlalchemy.orm import Session
from app import models, schemas
from app.services.whatsapp import whatsapp_service
from datetime import datetime
import logging

logger = logging.getLogger(__name__)


class OrderService:
    """Business logic for order creation and management"""
    
    @staticmethod
    async def create_order(order_data: schemas.OrderCreate, db: Session) -> dict:
        """
        Create a new pharmacy order with all related data
        
        Steps:
        1. Create or get user
        2. Create order
        3. Create prescription record
        4. Send WhatsApp notifications
        5. Return order details
        """
        try:
            # Step 1: Create or get user
            user = db.query(models.User).filter(
                models.User.whatsapp_number == order_data.whatsapp_number
            ).first()
            
            if not user:
                user = models.User(
                    name=order_data.name,
                    whatsapp_number=order_data.whatsapp_number
                )
                db.add(user)
                db.flush()  # Get user ID without committing
            
            # Step 2: Create order
            new_order = models.Order(
                user_id=user.id,
                address=order_data.address,
                message=order_data.message,
                status="pending"
            )
            db.add(new_order)
            db.flush()  # Get order ID
            
            # Step 3: Create prescription record
            prescription = models.Prescription(
                order_id=new_order.id,
                file_url=order_data.prescription_url,
                file_name=order_data.file_name,
                file_size=order_data.file_size
            )
            db.add(prescription)
            
            # Commit all changes
            db.commit()
            db.refresh(new_order)
            db.refresh(prescription)
            
            # Step 4: Send WhatsApp notifications
            whatsapp_sent = False
            try:
                # Send to pharmacy
                await whatsapp_service.send_order_to_pharmacy({
                    'order_id': new_order.id,
                    'customer_name': user.name,
                    'customer_whatsapp': user.whatsapp_number,
                    'address': new_order.address,
                    'message': new_order.message or 'None',
                    'prescription_url': prescription.file_url,
                    'timestamp': new_order.created_at.strftime('%Y-%m-%d %H:%M:%S')
                })
                
                # Send to customer
                await whatsapp_service.send_confirmation_to_customer(
                    user.whatsapp_number,
                    new_order.id
                )
                
                whatsapp_sent = True
            except Exception as e:
                logger.error(f"WhatsApp notification failed: {str(e)}")
                # Don't fail the order creation if WhatsApp fails
            
            # Step 5: Return order details
            return {
                'order_id': new_order.id,
                'message': 'Order created successfully',
                'status': new_order.status,
                'whatsapp_sent': whatsapp_sent
            }
        
        except Exception as e:
            db.rollback()
            logger.error(f"Error creating order: {str(e)}")
            raise
    
    @staticmethod
    def get_order_details(order_id: int, db: Session) -> dict:
        """Get complete order details including user and prescription"""
        order = db.query(models.Order).filter(models.Order.id == order_id).first()
        
        if not order:
            return None
        
        user = db.query(models.User).filter(models.User.id == order.user_id).first()
        prescription = db.query(models.Prescription).filter(
            models.Prescription.order_id == order_id
        ).first()
        
        return {
            'order': order,
            'user': user,
            'prescription': prescription
        }


order_service = OrderService()
