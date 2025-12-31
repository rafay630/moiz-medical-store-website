from pydantic_settings import BaseSettings
from typing import List


class Settings(BaseSettings):
    # Database
    database_url: str = "postgresql://user:password@localhost:5432/pharmacy_db"
    
    # Twilio WhatsApp
    twilio_account_sid: str
    twilio_auth_token: str
    twilio_whatsapp_from: str
    pharmacy_whatsapp_number: str
    
    # Cloud Storage - AWS S3
    aws_access_key_id: str = ""
    aws_secret_access_key: str = ""
    s3_bucket_name: str = ""
    s3_region: str = "us-east-1"
    
    # Cloud Storage - Cloudinary
    cloudinary_cloud_name: str = ""
    cloudinary_api_key: str = ""
    cloudinary_api_secret: str = ""
    
    # Security
    secret_key: str
    allowed_origins: str = "http://localhost:5173,http://localhost:5174"
    
    # Server
    port: int = 8000
    
    # Rate Limiting
    rate_limit_per_minute: int = 10
    
    @property
    def cors_origins(self) -> List[str]:
        return [origin.strip() for origin in self.allowed_origins.split(",")]
    
    class Config:
        env_file = ".env"
        case_sensitive = False


settings = Settings()
