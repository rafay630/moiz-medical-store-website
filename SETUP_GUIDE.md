# VitaCare Pharmacy - Complete Setup Guide

Production-ready pharmacy order system with prescription upload and WhatsApp automation.

## 🏗 Architecture Overview

```
Frontend (React + Vite)  →  Backend (FastAPI)  →  PostgreSQL Database
                                ↓
                         Cloud Storage (S3/Cloudinary)
                                ↓
                         Twilio WhatsApp API
```

---

## 📋 Prerequisites

- **Node.js** 18+ (for frontend)
- **Python** 3.9+ (for backend)
- **PostgreSQL** 13+ (for database)
- **Twilio Account** (for WhatsApp)
- **AWS S3** or **Cloudinary** account (for file storage)

---

## 🚀 Backend Setup

### 1. Install Python Dependencies

```bash
cd backend
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate
pip install -r requirements.txt
```

### 2. Set Up PostgreSQL Database

```bash
# Install PostgreSQL
# macOS: brew install postgresql
# Ubuntu: sudo apt-get install postgresql

# Start PostgreSQL service
# macOS: brew services start postgresql
# Ubuntu: sudo service postgresql start

# Create database
createdb pharmacy_db
```

### 3. Configure Environment Variables

```bash
# Copy example environment file
cp .env.example .env

# Edit .env with your credentials
nano .env  # or use your preferred editor
```

**Required Environment Variables:**

```env
# Database
DATABASE_URL=postgresql://yourusername:yourpassword@localhost:5432/pharmacy_db

# Twilio WhatsApp (Get from console.twilio.com)
TWILIO_ACCOUNT_SID=ACxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
TWILIO_AUTH_TOKEN=your_auth_token_here
TWILIO_WHATSAPP_FROM=whatsapp:+14155238886  # Twilio sandbox number
PHARMACY_WHATSAPP_NUMBER=whatsapp:+1234567890  # Your pharmacy WhatsApp

# Cloud Storage - Choose ONE option:

# Option 1: AWS S3
AWS_ACCESS_KEY_ID=your_aws_access_key
AWS_SECRET_ACCESS_KEY=your_aws_secret_key
S3_BUCKET_NAME=pharmacy-prescriptions
S3_REGION=us-east-1

# Option 2: Cloudinary
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

# Security
SECRET_KEY=generate-a-random-secret-key-here
ALLOWED_ORIGINS=http://localhost:5173,http://localhost:5174,http://localhost:5175
```

### 4. Initialize Database

The database tables will be created automatically when you first run the server.

### 5. Run Backend Server

```bash
# Make sure you're in the backend directory with venv activated
uvicorn app.main:app --reload --port 8000
```

Server will start at: **http://localhost:8000**

API Documentation: **http://localhost:8000/docs**

---

## 💻 Frontend Setup

### 1. Install Dependencies

```bash
# From project root
cd "/Users/abdurrafayfarooqui/dev/moiz medical website"
npm install
```

### 2. Configure API Endpoint

The frontend is configured to connect to `http://localhost:8000/api`

If your backend runs on a different port, update the `API_URL` in:
- `src/pages/UploadPrescription.jsx`

### 3. Run Frontend

```bash
npm run dev
```

Frontend will start at: **http://localhost:5173** (or next available port)

---

## 🔧 Service Setup Guides

### Twilio WhatsApp Setup

1. **Create Twilio Account**
   - Go to [twilio.com](https://www.twilio.com)
   - Sign up for free trial ($15 credit)

2. **Set Up WhatsApp Sandbox** (for testing)
   - Go to Console → Messaging → Try it out → Send a WhatsApp message
   - Send the join code from your phone to `+1 (415) 523-8886`
   - Use this number as `TWILIO_WHATSAPP_FROM`

3. **Production Setup** (later)
   - Request WhatsApp Business API access
   - Get approved messaging templates
   - Use your own WhatsApp Business number

### AWS S3 Setup

1. **Create AWS Account**
   - Go to [aws.amazon.com](https://aws.amazon.com)
   - Create account (free tier available)

2. **Create S3 Bucket**
   ```bash
   # Using AWS CLI
   aws s3 mb s3://pharmacy-prescriptions --region us-east-1
   ```

3. **Set Bucket Policy** (Private access only)
   - Go to S3 → Bucket → Permissions
   - Block all public access
   - Objects will be accessed via presigned URLs

4. **Get Access Keys**
   - Go to IAM → Users → Create user
   - Attach policy: `AmazonS3FullAccess`
   - Create access key → Copy to `.env`

### Cloudinary Setup (Alternative to S3)

1. **Create Cloudinary Account**
   - Go to [cloudinary.com](https://cloudinary.com)
   - Sign up (free tier: 25GB storage)

2. **Get API Credentials**
   - Go to Dashboard
   - Copy: Cloud Name, API Key, API Secret
   - Add to `.env`

---

## ✅ Testing the System

### 1. Test Backend API

```bash
# Test health check
curl http://localhost:8000/health

# View API documentation
open http://localhost:8000/docs
```

### 2. Test Complete Flow

1. **Open Frontend**
   - Navigate to http://localhost:5173/upload-prescription

2. **Upload Prescription**
   - Drag and drop a JPG/PNG/PDF file
   - File should upload immediately

3. **Fill Form**
   - Name: Your name
   - WhatsApp: Your WhatsApp number with country code (e.g., +923001234567)
   - Address: Full delivery address
   - Message: Optional notes

4. **Submit Order**
   - Click "Submit Prescription"
   - Should see loading spinner
   - Then success screen with order ID

5. **Check WhatsApp**
   - You should receive confirmation message
   - Pharmacy number should receive order details

6. **Check Database**
   ```bash
   psql pharmacy_db
  \dt  # List tables
   SELECT * FROM users;
   SELECT * FROM orders;
   SELECT * FROM prescriptions;
   ```

---

## 🗄️ Database Schema

```sql
-- Users table
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    whatsapp_number VARCHAR(20) NOT NULL UNIQUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Orders table
CREATE TABLE orders (
    id SERIAL PRIMARY KEY,
    user_id INTEGER REFERENCES users(id),
    address TEXT NOT NULL,
    message TEXT,
    status VARCHAR(50) DEFAULT 'pending',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Prescriptions table
CREATE TABLE prescriptions (
    id SERIAL PRIMARY KEY,
    order_id INTEGER REFERENCES orders(id),
    file_url TEXT NOT NULL,
    file_name VARCHAR(255) NOT NULL,
    file_size INTEGER NOT NULL,
    uploaded_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

---

## 📱 API Endpoints

### Upload Prescription
```
POST /api/upload-prescription
Content-Type: multipart/form-data

Body: file (JPG/PNG/PDF, max 5MB)

Response: {
  "file_url": "https://...",
  "file_name": "prescription_xxx.jpg",
  "file_size": 123456,
  "message": "File uploaded successfully"
}
```

### Create Order
```
POST /api/create-order
Content-Type: application/json

Body: {
  "name": "John Doe",
  "whatsapp_number": "+923001234567",
  "address": "123 Main St, City, Country",
  "message": "Optional notes",
  "prescription_url": "https://...",
  "file_name": "prescription_xxx.jpg",
  "file_size": 123456
}

Response: {
  "order_id": 123,
  "message": "Order created successfully",
  "status": "pending",
  "whatsapp_sent": true
}
```

### Get Order Status
```
GET /api/order-status/{order_id}

Response: {
  "order": {...},
  "user": {...},
  "prescription": {...}
}
```

---

## 🔒 Security Features

- ✅ File type validation (JPG, PNG, PDF only)
- ✅ File size limit (5MB max)
- ✅ Rate limiting (10 requests/minute)
- ✅ CORS protection
- ✅ Input sanitization
- ✅ SQL injection prevention (SQLAlchemy ORM)
- ✅ Private cloud storage (no public URLs)
- ✅ Secure headers (HSTS, CSP, etc.)
- ✅ Environment variables for sensitive data

---

## 🐛 Troubleshooting

### Backend Issues

**Database Connection Error**
```bash
# Check if PostgreSQL is running
pg_isready

# Check DATABASE_URL in .env
echo $DATABASE_URL
```

**Import Errors**
```bash
# Reinstall dependencies
pip install -r requirements.txt
```

**Twilio 403 Error**
- Check account SID and auth token
- Verify WhatsApp sandbox is active
- Ensure phone number format includes country code

### Frontend Issues

**CORS Error**
- Check `ALLOWED_ORIGINS` in backend `.env`
- Ensure frontend URL is included

**API Connection Failed**
- Verify backend is running on port 8000
- Check `API_URL` in UploadPrescription.jsx

---

## 🚀 Production Deployment

### Backend

1. **Deploy to Cloud Platform**
   - Recommended: Render, Railway, AWS, Digital Ocean
   - Set environment variables in platform dashboard
   - Enable HTTPS/SSL

2. **Use Managed PostgreSQL**
   - AWS RDS, Heroku Postgres, or similar
   - Update `DATABASE_URL`

3. **Configure Production Storage**
   - Use production S3 bucket or Cloudinary
   - Set proper IAM permissions

### Frontend

1. **Build Production Bundle**
   ```bash
   npm run build
   ```

2. **Deploy to Static Hosting**
   - Recommended: Vercel, Netlify, Cloudflare Pages
   - Set environment variables
   - Configure custom domain

3. **Update API URL**
   - Change `API_URL` to production backend URL
   - Update CORS origins in backend

---

## 📊 Monitoring

- Set up logging (e.g., LogRocket, Sentry)
- Monitor API performance
- Track order metrics
- Set up alerts for failed WhatsApp messages

---

## 📞 Support

For issues or questions:
- Backend API Docs: http://localhost:8000/docs
- Check logs: `tail -f logs/app.log`
- Database queries: `psql pharmacy_db`

---

## 📝 License

Proprietary - VitaCare Pharmacy
