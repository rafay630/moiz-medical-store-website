import boto3
from botocore.exceptions import ClientError
import cloudinary
import cloudinary.uploader
from app.config import settings
from fastapi import UploadFile
import uuid
from typing import Optional
import logging

logger = logging.getLogger(__name__)


class CloudStorageService:
    """Service for uploading files to cloud storage (S3 or Cloudinary)"""
    
    def __init__(self):
        self.use_s3 = bool(settings.aws_access_key_id and settings.s3_bucket_name)
        self.use_cloudinary = bool(settings.cloudinary_cloud_name and settings.cloudinary_api_key)
        
        if self.use_s3:
            self.s3_client = boto3.client(
                's3',
                aws_access_key_id=settings.aws_access_key_id,
                aws_secret_access_key=settings.aws_secret_access_key,
                region_name=settings.s3_region
            )
        elif self.use_cloudinary:
            cloudinary.config(
                cloud_name=settings.cloudinary_cloud_name,
                api_key=settings.cloudinary_api_key,
                api_secret=settings.cloudinary_api_secret,
                secure=True
            )
    
    async def upload_prescription(self, file: UploadFile) -> dict:
        """
        Upload prescription file to cloud storage
        Returns: dict with file_url, file_name, file_size
        """
        try:
            # Generate unique filename
            file_extension = file.filename.split('.')[-1]
            unique_filename = f"prescription_{uuid.uuid4().hex}.{file_extension}"
            
            # Read file content
            file_content = await file.read()
            file_size = len(file_content)
            
            if self.use_s3:
                file_url = await self._upload_to_s3(unique_filename, file_content, file.content_type)
            elif self.use_cloudinary:
                file_url = await self._upload_to_cloudinary(unique_filename, file_content)
            else:
                raise Exception("No cloud storage configured. Set either S3 or Cloudinary credentials.")
            
            return {
                "file_url": file_url,
                "file_name": unique_filename,
                "file_size": file_size
            }
        
        except Exception as e:
            logger.error(f"Error uploading file: {str(e)}")
            raise
    
    async def _upload_to_s3(self, filename: str, file_content: bytes, content_type: str) -> str:
        """Upload file to AWS S3"""
        try:
            self.s3_client.put_object(
                Bucket=settings.s3_bucket_name,
                Key=f"prescriptions/{filename}",
                Body=file_content,
                ContentType=content_type,
                ServerSideEncryption='AES256',  # Encrypt at rest
                ACL='private'  # Not publicly accessible
            )
            
# Generate presigned URL (valid for 24 hours)
            file_url = self.s3_client.generate_presigned_url(
                'get_object',
                Params={
                    'Bucket': settings.s3_bucket_name,
                    'Key': f"prescriptions/{filename}"
                },
                ExpiresIn=86400  # 24 hours
            )
            
            return file_url
        
        except ClientError as e:
            logger.error(f"S3 upload error: {str(e)}")
            raise
    
    async def _upload_to_cloudinary(self, filename: str, file_content: bytes) -> str:
        """Upload file to Cloudinary"""
        try:
            result = cloudinary.uploader.upload(
                file_content,
                public_id=filename,
                folder="prescriptions",
                resource_type="auto",
                type="private"  # Not publicly accessible
            )
            
            return result['secure_url']
        
        except Exception as e:
            logger.error(f"Cloudinary upload error: {str(e)}")
            raise


# Singleton instance
storage_service = CloudStorageService()
