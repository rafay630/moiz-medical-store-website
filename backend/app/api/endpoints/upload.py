from fastapi import APIRouter, UploadFile, File, HTTPException
from app.services.storage import storage_service
from app.utils.validators import validate_file, validate_file_size
from app.schemas import FileUploadResponse
from slowapi import Limiter
from slowapi.util import get_remote_address
import logging

logger = logging.getLogger(__name__)
router = APIRouter()
limiter = Limiter(key_func=get_remote_address)


@router.post("/upload-prescription", response_model=FileUploadResponse)
@limiter.limit("10/minute")
async def upload_prescription(
    file: UploadFile = File(...)
):
    """
    Upload prescription file to cloud storage
    
    - Validates file type (JPG, PNG, PDF)
    - Validates file size (max 5MB)
    - Uploads to S3 or Cloudinary
    - Returns secure file URL
    """
    try:
        # Validate file type
        is_valid, error_msg = validate_file(file)
        if not is_valid:
            raise HTTPException(status_code=400, detail=error_msg)
        
        # Read file to check size
        file_content = await file.read()
        file_size = len(file_content)
        
        # Validate file size
        is_valid_size, size_error = validate_file_size(file_size)
        if not is_valid_size:
            raise HTTPException(status_code=400, detail=size_error)
        
        # Reset file pointer
        await file.seek(0)
        
        # Upload to cloud storage
        result = await storage_service.upload_prescription(file)
        
        logger.info(f"File uploaded successfully: {result['file_name']}")
        
        return FileUploadResponse(**result)
    
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Upload error: {str(e)}")
        raise HTTPException(status_code=500, detail="Failed to upload file")
