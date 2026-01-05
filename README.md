# 🏘️ Property Listing Portal - Real Estate Management System

A full-stack prototype for managing property listings, customer inquiries, and construction portfolio for a local real estate business.

## 🎯 Features

- **Property Management**: List, search, and filter properties for sale/rent
- **Customer Inquiries**: Public inquiry submission with admin management
- **Work Portfolio**: Showcase construction projects (flooring, painting, interiors)
- **Role-Based Access**: Admin, Staff, and Public user roles
- **JWT Authentication**: Secure API access

## 🏗️ Architecture

```
Frontend (Next.js) ← REST API → Backend (FastAPI) → In-Memory DB
```

### Tech Stack

**Backend**:
- Python 3.9+
- FastAPI (REST API framework)
- Pydantic (Data validation)
- JWT (Authentication)
- In-memory storage

**Frontend**:
- Next.js 14
- React 18
- Tailwind CSS (optional styling)

## 📁 Project Structure

```
build_estate/
├── backend/                 # FastAPI backend
│   ├── app/
│   │   ├── main.py         # Application entry point
│   │   ├── routers/        # API endpoints
│   │   ├── schemas/        # Pydantic models
│   │   ├── services/       # Business logic
│   │   ├── repositories/   # Data access layer
│   │   ├── auth/           # Authentication & authorization
│   │   └── database/       # In-memory database
│   └── requirements.txt
├── frontend/               # Next.js frontend
│   ├── pages/              # Page components
│   ├── components/         # Reusable components
│   ├── services/           # API client
│   └── styles/             # CSS styles
└── README.md
```

## 🚀 Getting Started

### Prerequisites

- Python 3.9+
- Node.js 18+
- npm or yarn

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Create virtual environment:
```bash
python -m venv venv
```

3. Activate virtual environment:
```bash
# Windows
venv\Scripts\activate

# Linux/Mac
source venv/bin/activate
```

4. Install dependencies:
```bash
pip install -r requirements.txt
```

5. Run the backend:
```bash
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

Backend will be available at: `http://localhost:8000`

API Documentation (Swagger): `http://localhost:8000/docs`

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

Frontend will be available at: `http://localhost:3000`

## 🔐 Default Credentials

**Admin Account**:
- Username: `admin`
- Password: `admin123`

**Staff Account**:
- Username: `staff`
- Password: `staff123`

## 📚 API Documentation

### Authentication Endpoints

- `POST /api/auth/login` - User login (returns JWT token)
- `GET /api/auth/me` - Get current user info

### Property Endpoints

- `GET /api/properties` - List all properties (public)
- `GET /api/properties/{id}` - Get property details (public)
- `POST /api/properties` - Create property (admin/staff)
- `PUT /api/properties/{id}` - Update property (admin/staff)
- `DELETE /api/properties/{id}` - Delete property (admin)

### Inquiry Endpoints

- `POST /api/inquiries` - Submit inquiry (public)
- `GET /api/inquiries` - List all inquiries (admin/staff)
- `GET /api/inquiries/{id}` - Get inquiry details (admin/staff)
- `PUT /api/inquiries/{id}` - Update inquiry status (admin/staff)

### Portfolio Endpoints

- `GET /api/portfolio` - List all portfolio items (public)
- `GET /api/portfolio/{id}` - Get portfolio details (public)
- `POST /api/portfolio` - Create portfolio item (admin/staff)
- `PUT /api/portfolio/{id}` - Update portfolio item (admin/staff)
- `DELETE /api/portfolio/{id}` - Delete portfolio item (admin)

## 🎨 Features Detail

### Public Features
- Browse property listings
- Search and filter by location, price, type, purpose
- View property details with images
- Submit inquiries for properties
- View construction portfolio

### Admin/Staff Features
- Full property CRUD operations
- View and manage customer inquiries
- Update inquiry status (new/contacted/closed)
- Manage work portfolio
- Admin-only: Delete properties and portfolio items

## 🐳 Docker Deployment (Optional)

Docker configuration can be added for containerized deployment. Contact for implementation.

## 📝 Notes

- This is a **prototype** with in-memory storage
- Data will reset when the backend restarts
- For production, integrate with PostgreSQL/MongoDB
- Add image upload to cloud storage (AWS S3, Cloudinary)

## 🤝 Contributing

This is a business prototype. For features or issues, contact the development team.

## 📄 License

Proprietary - Real Estate Business Internal Use
