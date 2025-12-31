from fastapi import UploadFile
import re
from typing import Tuple


# Allowed file extensions and MIME types
ALLOWED_EXTENSIONS = {'jpg', 'jpeg', 'png', 'pdf'}
ALLOWED_MIME_TYPES = {
    'image/jpeg',
    'image/jpg',
    'image/png',
    'application/pdf'
}

MAX_FILE_SIZE = 5 * 1024 * 1024  # 5MB in bytes


def validate_file(file: UploadFile) -> Tuple[bool, str]:
    """
    Validate uploaded file
    
    Returns:
        (is_valid, error_message)
    """
    # Check file extension
    if not file.filename:
        return False, "Filename is required"
    
    extension = file.filename.split('.')[-1].lower()
    if extension not in ALLOWED_EXTENSIONS:
        return False, f"Invalid file type. Allowed: {', '.join(ALLOWED_EXTENSIONS).upper()}"
    
    # Check MIME type
    if file.content_type not in ALLOWED_MIME_TYPES:
        return False, f"Invalid content type. Must be JPG, PNG, or PDF"
    
    return True, ""


def validate_file_size(file_size: int) -> Tuple[bool, str]:
    """
    Validate file size
    
    Returns:
        (is_valid, error_message)
    """
    if file_size > MAX_FILE_SIZE:
        size_mb = MAX_FILE_SIZE / (1024 * 1024)
        return False, f"File too large. Maximum size: {size_mb}MB"
    
    return True, ""


def validate_whatsapp_number(number: str) -> Tuple[bool, str]:
    """
    Validate WhatsApp number format
    
    Returns:
        (is_valid, error_message)
    """
    # Remove spaces and special characters
    cleaned = re.sub(r'[^\d+]', '', number)
    
    # Check format: must start with + and have 10-15 digits
    if not re.match(r'^\+?\d{10,15}$', cleaned):
        return False, "Invalid WhatsApp number. Must be 10-15 digits with optional +"
    
    return True, ""


def validate_address(address: str) -> Tuple[bool, str]:
    """
    Validate delivery address
    
    Returns:
        (is_valid, error_message)
    """
    if len(address.strip()) < 10:
        return False, "Address must be at least 10 characters long"
    
    return True, ""


def sanitize_input(text: str) -> str:
    """Remove potentially harmful characters from text input"""
    if not text:
        return text
    
    # Remove any HTML tags
    text = re.sub(r'<[^>]+>', '', text)
    
    # Remove any script-like content
    text = re.sub(r'<script.*?</script>', '', text, flags=re.DOTALL | re.IGNORECASE)
    
    return text.strip()
