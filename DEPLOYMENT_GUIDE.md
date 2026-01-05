# 🚀 Deployment Guide - Property Listing Portal

This guide explains how to run the Property Listing Portal locally and considerations for production deployment.

## 📋 Prerequisites

Before running the application, ensure you have:

- **Python 3.9+** installed
- **Node.js 18+** and npm installed
- A terminal/command prompt
- Text editor (VS Code recommended)

## 🔧 Backend Setup (FastAPI)

### 1. Navigate to Backend Directory

```powershell
cd c:\Users\Softsuave\Projects\build_estate\backend
```

### 2. Create Virtual Environment

```powershell
# Create virtual environment
python -m venv venv

# Activate virtual environment (Windows PowerShell)
.\venv\Scripts\Activate.ps1

# If you get execution policy error, run:
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```

### 3. Install Dependencies

```powershell
pip install -r requirements.txt
```

### 4. Run the Backend Server

```powershell
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

**Backend will be available at:**
- API: `http://localhost:8000`
- Swagger Docs: `http://localhost:8000/docs`
- ReDoc: `http://localhost:8000/redoc`

### Backend Verification

Open your browser and visit `http://localhost:8000/docs` to see the interactive API documentation.

---

## 💻 Frontend Setup (Next.js)

### 1. Open New Terminal

Keep the backend running and open a new terminal window.

### 2. Navigate to Frontend Directory

```powershell
cd c:\Users\Softsuave\Projects\build_estate\frontend
```

### 3. Install Dependencies

```powershell
npm install
```

This will install:
- Next.js 14
- React 18
- TypeScript
- Axios

### 4. Run the Development Server

```powershell
npm run dev
```

**Frontend will be available at:**
- Application: `http://localhost:3000`

### Frontend Verification

Open `http://localhost:3000` in your browser to see the homepage.

---

## 🎯 Testing the Application

### 1. Public Access (No Login Required)

- **Homepage**: `http://localhost:3000`
- **Browse Properties**: Click "Browse Properties" or visit `/properties`
- **View Portfolio**: Click "View Portfolio" or visit `/portfolio`
- **Submit Inquiry**: Click on any property and fill the inquiry form
- **Contact Page**: Visit `/contact`

### 2. Admin Access (Login Required)

#### Admin Login
1. Go to `http://localhost:3000/admin/login`
2. Use credentials:
   - **Username**: `admin`
   - **Password**: `admin123`
3. You'll be redirected to `/admin/dashboard`

#### Staff Login
1. Go to `http://localhost:3000/admin/login`
2. Use credentials:
   - **Username**: `staff`
   - **Password**: `staff123`

#### Admin Features
- **Manage Properties**: Create, edit, delete properties
- **View Inquiries**: See all customer inquiries and update status
- **Manage Portfolio**: Add construction projects
- **Admin-only**: Delete operations (properties, portfolio)

---

## 🧪 API Testing with Swagger

### 1. Open Swagger UI
Visit `http://localhost:8000/docs`

### 2. Test Authentication
1. Find the **POST /api/auth/login** endpoint
2. Click "Try it out" 3. Enter credentials (username: `admin`, password: `admin123`)
4. Click "Execute"
5. Copy the `access_token` from the response

### 3. Authorize Requests
1. Click the "Authorize" button at the top
2. Enter: `Bearer <your_token>`
3. Click "Authorize"
4. Now you can test protected endpoints

### 4. Test Endpoints
- **Properties**: Try creating a new property
- **Inquiries**: View all inquiries
- **Portfolio**: Create a new portfolio item

---

## 📁 Project Structure Overview

```
build_estate/
├── backend/
│   ├── app/
│   │   ├── main.py              # FastAPI app entry point
│   │   ├── routers/             # API endpoints
│   │   │   ├── auth.py          # Authentication routes
│   │   │   ├── properties.py    # Property routes
│   │   │   ├── inquiries.py     # Inquiry routes
│   │   │   └── portfolio.py     # Portfolio routes
│   │   ├── services/            # Business logic
│   │   ├── repositories/        # Data access layer
│   │   ├── schemas/             # Pydantic models
│   │   ├── auth/                # JWT authentication
│   │   └── database/            # In-memory storage
│   └── requirements.txt
│
└── frontend/
    ├── pages/                   # Next.js pages
    │   ├── index.tsx            # Homepage
    │   ├── properties/          # Property pages
    │   ├── portfolio/           # Portfolio pages
    │   ├── contact.tsx          # Contact page
    │   └── admin/               # Admin pages
    ├── components/              # Reusable components
    ├── services/                # API client
    └── styles/                  # CSS files
```

---

## 🔒 Security Notes

### Current Implementation (Prototype)
- JWT tokens with HS256 algorithm
- Password hashing with bcrypt
- Role-based access control (Admin, Staff, Public)

### For Production
⚠️ **Important changes needed:**

1. **Change SECRET_KEY** in `backend/app/auth/security.py`
   ```python
   SECRET_KEY = os.getenv("SECRET_KEY", "your-production-secret")
   ```

2. **Use Environment Variables**
   Create `.env` file:
   ```
   SECRET_KEY=your-super-secret-key-change-this
   DATABASE_URL=postgresql://user:pass@host:5432/db
   ```

3. **HTTPS in Production**
   - Use HTTPS for all API calls
   - Secure cookie settings

4. **CORS Configuration**
   Update allowed origins in `main.py`:
   ```python
   allow_origins=["https://yourdomain.com"]
   ```

---

## 🗄️ Database Migration (Production)

### Current: In-Memory Storage
Data is stored in Python dictionaries and resets on restart.

### Production: Real Database

#### Option 1: PostgreSQL

1. Install SQLAlchemy and PostgreSQL driver:
```powershell
pip install sqlalchemy psycopg2-binary
```

2. Create database models
3. Update repositories to use SQLAlchemy ORM
4. Run migrations with Alembic

#### Option 2: MongoDB

1. Install pymongo:
```powershell
pip install pymongo
```

2. Update repositories to use MongoDB collections
3. Configure MongoDB connection string

---

## 🐳 Docker Deployment (Optional)

### Backend Dockerfile

Create `backend/Dockerfile`:
```dockerfile
FROM python:3.11-slim

WORKDIR /app

COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

COPY app/ ./app/

CMD ["uvicorn", "app.main:app", "--host", "0.0.0.0", "--port", "8000"]
```

### Frontend Dockerfile

Create `frontend/Dockerfile`:
```dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . .
RUN npm run build

CMD ["npm", "start"]
```

### Docker Compose

Create `docker-compose.yml`:
```yaml
version: '3.8'

services:
  backend:
    build: ./backend
    ports:
      - "8000:8000"
    environment:
      - SECRET_KEY=your-secret-key

  frontend:
    build: ./frontend
    ports:
      - "3000:3000"
    environment:
      - NEXT_PUBLIC_API_URL=http://localhost:8000
    depends_on:
      - backend
```

Run with:
```powershell
docker-compose up
```

---

## 🌐 Production Deployment Options

### Backend Deployment

1. **Render.com** (Free tier available)
   - Create new Web Service
   - Connect GitHub repository
   - Build command: `pip install -r requirements.txt`
   - Start command: `uvicorn app.main:app --host 0.0.0.0 --port $PORT`

2. **Railway.app**
   - Connect repository
   - Auto-detects FastAPI
   - Set environment variables

3. **AWS EC2 / DigitalOcean**
   - Use systemd service
   - Nginx reverse proxy
   - SSL with Let's Encrypt

### Frontend Deployment

1. **Vercel** (Recommended for Next.js)
   - Connect GitHub repository
   - Auto-deploys on push
   - Set environment variable: `NEXT_PUBLIC_API_URL`

2. **Netlify**
   - Build command: `npm run build`
   - Publish directory: `.next`

3. **AWS Amplify**
   - Connect repository
   - Configure build settings

---

## 🔍 Troubleshooting

### Backend Issues

**Problem**: `uvicorn: command not found`
```powershell
# Ensure virtual environment is activated
.\venv\Scripts\Activate.ps1
pip install uvicorn
```

**Problem**: `ModuleNotFoundError: No module named 'app'`
```powershell
# Make sure you're in the backend directory
cd backend
uvicorn app.main:app --reload
```

**Problem**: Port 8000 already in use
```powershell
# Use a different port
uvicorn app.main:app --reload --port 8001
```

### Frontend Issues

**Problem**: `Cannot find module 'next'`
```powershell
# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install
```

**Problem**: API connection refused
- Ensure backend is running on port 8000
- Check `services/api.ts` has correct `API_BASE_URL`

**Problem**: CORS errors
- Verify CORS middleware in `backend/app/main.py`
- Add frontend URL to `allow_origins`

---

## 📊 Performance Optimization

### Backend
- Enable response caching for public endpoints
- Use database connection pooling
- Implement pagination for large datasets
- Add rate limiting

### Frontend
- Use Next.js Image optimization
- Implement lazy loading for property images
- Add service worker for offline support
- Enable static page generation for SEO

---

## 📝 Next Steps

### Immediate Improvements
1. Add image upload functionality (Cloudinary, AWS S3)
2. Implement email notifications for inquiries
3. Add property search with Elasticsearch
4. Create admin analytics dashboard

### Future Enhancements
1. WhatsApp integration for inquiries
2. Virtual property tours (360° images)
3. Property comparison feature
4. Mortgage calculator
5. Multi-language support
6. Mobile app (React Native)

---

## 🆘 Support

For issues or questions:
1. Check API documentation at `/docs`
2. Review error logs in terminal
3. Verify all dependencies are installed
4. Ensure correct Python/Node.js versions

---

## 📄 License

Proprietary - Real Estate Business Internal Use

**Note**: This is a prototype for demonstration. For production use, implement proper security, testing, and monitoring.
