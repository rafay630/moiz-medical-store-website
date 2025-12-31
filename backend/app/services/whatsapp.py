from twilio.rest import Client
from app.config import settings
from datetime import datetime
import logging

logger = logging.getLogger(__name__)


class WhatsAppService:
    """Service for sending WhatsApp messages via Twilio"""
    
    def __init__(self):
        self.client = Client(
            settings.twilio_account_sid,
            settings.twilio_auth_token
        )
        self.from_number = settings.twilio_whatsapp_from
        self.pharmacy_number = settings.pharmacy_whatsapp_number
    
    async def send_order_to_pharmacy(self, order_data: dict) -> bool:
        """
        Send new order notification to pharmacy WhatsApp
        
        Args:
            order_data: dict containing order_id, customer_name, customer_whatsapp,
                       address, message, prescription_url, timestamp
        """
        try:
            message_body = f"""🏥 NEW PHARMACY ORDER #{order_data['order_id']}

📋 Customer Information:
Name: {order_data['customer_name']}
WhatsApp: {order_data['customer_whatsapp']}
Address: {order_data['address']}

💬 Message: {order_data.get('message', 'None')}

📄 Prescription: {order_data['prescription_url']}
🕐 Ordered: {order_data['timestamp']}

Status: PENDING REVIEW
"""
            
            message = self.client.messages.create(
                from_=self.from_number,
                to=self.pharmacy_number,
                body=message_body
            )
            
            logger.info(f"WhatsApp sent to pharmacy: {message.sid}")
            return True
        
        except Exception as e:
            logger.error(f"Error sending WhatsApp to pharmacy: {str(e)}")
            return False
    
    async def send_confirmation_to_customer(self, customer_whatsapp: str, order_id: int) -> bool:
        """
        Send order confirmation to customer WhatsApp
        
        Args:
            customer_whatsapp: Customer's WhatsApp number
            order_id: Order ID
        """
        try:
            # Ensure number has whatsapp: prefix
            if not customer_whatsapp.startswith('whatsapp:'):
                customer_whatsapp = f'whatsapp:{customer_whatsapp}'
            
            message_body = f"""✅ Order Confirmation

Thank you for your order #{order_id}!

Your prescription has been received and is being reviewed by our licensed pharmacist.

We will contact you shortly on this number with:
- Order confirmation
- Total amount
- Estimated delivery time

VitaCare Pharmacy
Questions? Reply to this message.
"""
            
            message = self.client.messages.create(
                from_=self.from_number,
                to=customer_whatsapp,
                body=message_body
            )
            
            logger.info(f"WhatsApp sent to customer: {message.sid}")
            return True
        
        except Exception as e:
            logger.error(f"Error sending WhatsApp to customer: {str(e)}")
            return False


# Singleton instance
whatsapp_service = WhatsAppService()
