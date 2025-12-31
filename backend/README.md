# VitaCare Pharmacy Backend API

Production-ready FastAPI backend for pharmacy order system with prescription upload and WhatsApp automation.

## Features

- 🏥 Prescription file upload (JPG, PNG, PDF)
- 💾 PostgreSQL database for order management
- ☁️ Cloud storage (AWS S3 or Cloudinary)
- 📱 WhatsApp automation via Twilio
- 🔒 Security features (HTTPS, rate limiting, validation)
- 📊 Auto-generated API documentation

## Tech Stack

- **Framework**: FastAPI
- **Database**: PostgreSQL + SQLAlchemy
- **Storage**: AWS S3 / Cloudinary
- **Messaging**: Twilio WhatsApp API
- **Validation**: Pydantic

## Setup

### 1. Install Dependencies

```bash
cd backend
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt
```

### 2. Configure Environment

Copy `.env.example` to `.env` and fill in your credentials:

```bash
cp .env.example .env
```

Required variables:
- `DATABASE_URL`: PostgreSQL connection string
- `TWILIO_ACCOUNT_SID`, `TWILIO_AUTH_TOKEN`: Twilio credentials
- `AWS_ACCESS_KEY_ID`, `AWS_SECRET_ACCESS_KEY`: For S3 storage
- OR `CLOUDINARY_*`: For Cloudinary storage

### 3. Set Up Database

```bash
# Install PostgreSQL (if not installed)
# macOS: brew install postgresql
# Ubuntu: sudo apt-get install postgresql

# Create database
createdb pharmacy_db

# Tables will be created automatically on first run
```

### 4. Run Server

```bash
uvicorn app.main:app --reload --port 8000
```

The API will be available at `http://localhost:8000`

## API Documentation

- **Swagger UI**: http://localhost:8000/docs
- **ReDoc**: http://localhost:8000/redoc

## API Endpoints

### File Upload
- `POST /api/upload-prescription` - Upload prescription file

### Orders
- `POST /api/create-order` - Create new order
- `GET /api/order-status/{order_id}` - Get order details

## Security

- ✅ HTTPS only (in production)
- ✅ CORS configuration
- ✅ Rate limiting (10 req/min)
- ✅ File type validation
- ✅ Input sanitization
- ✅ Private cloud storage
- ✅ Security headers

## Project Structure

```
backend/
├── app/
│   ├── main.py              # FastAPI app
│   ├── config.py            # Configuration
│   ├── database.py          # Database setup
│   ├── models.py            # SQLAlchemy models
│   ├── schemas.py           # Pydantic schemas
│   ├── api/
│   │   └── endpoints/       # API endpoints
│   ├── services/            # Business logic
│   └── utils/               # Utilities
├── requirements.txt
└── .env.example
```

## Development

```bash
# Run with auto-reload
uvicorn app.main:app --reload

# Run on different port
uvicorn app.main:app --port 8080
```

## Deployment

1. Set environment variables in production
2. Use managed PostgreSQL service (AWS RDS, Heroku Postgres, etc.)
3. Deploy to cloud platform (Render, Railway, AWS, etc.)
4. Enable HTTPS/SSL
5. Set up monitoring and logging

## License

Proprietary - VitaCare Pharmacy
