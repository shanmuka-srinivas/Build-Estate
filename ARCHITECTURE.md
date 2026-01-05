# 🏗️ System Architecture Document

## Property Listing Portal - Real Estate Management System

---

## 📊 Architecture Overview

This system follows a **Clean Architecture** pattern with clear separation of concerns between frontend, backend, and data layers.

```
┌─────────────────────────────────────────────────────────────────┐
│                         Frontend Layer                           │
│                      (Next.js + React)                           │
│  ┌──────────────────────────────────────────────────────────┐   │
│  │  Pages: Home, Properties, Portfolio, Contact, Admin     │   │
│  │  Components: Navbar, Footer, Cards, Forms               │   │
│  │  Services: API Client (Axios)                           │   │
│  └──────────────────────────────────────────────────────────┘   │
│                              ↓ HTTP/REST                         │
└─────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────┐
│                         Backend Layer                            │
│                      (FastAPI + Python)                          │
│  ┌──────────────────────────────────────────────────────────┐   │
│  │  Routers (API Endpoints)                                 │   │
│  │  ├── /api/auth        - Authentication                   │   │
│  │  ├── /api/properties  - Property CRUD                    │   │
│  │  ├── /api/inquiries   - Inquiry Management               │   │
│  │  └── /api/portfolio   - Portfolio CRUD                   │   │
│  └──────────────────────────────────────────────────────────┘   │
│                              ↓                                   │
│  ┌──────────────────────────────────────────────────────────┐   │
│  │  Services (Business Logic)                               │   │
│  │  ├── PropertyService                                     │   │
│  │  ├── InquiryService                                      │   │
│  │  └── PortfolioService                                    │   │
│  └──────────────────────────────────────────────────────────┘   │
│                              ↓                                   │
│  ┌──────────────────────────────────────────────────────────┐   │
│  │  Repositories (Data Access)                              │   │
│  │  ├── PropertyRepository                                  │   │
│  │  ├── InquiryRepository                                   │   │
│  │  └── PortfolioRepository                                 │   │
│  └──────────────────────────────────────────────────────────┘   │
│                              ↓                                   │
└─────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────┐
│                         Data Layer                               │
│                     (In-Memory Storage)                          │
│  ┌──────────────────────────────────────────────────────────┐   │
│  │  Python Dictionaries                                     │   │
│  │  ├── users_db: {username → user_data}                    │   │
│  │  ├── properties_db: {id → property_data}                 │   │
│  │  ├── inquiries_db: {id → inquiry_data}                   │   │
│  │  └── portfolio_db: {id → portfolio_data}                 │   │
│  └──────────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────┘
```

---

## 🎯 Design Patterns

### 1. **Repository Pattern**
- Abstracts data access logic
- Easy to swap in-memory storage with real database
- Each entity has dedicated repository

### 2. **Service Layer Pattern**
- Business logic separated from API layer
- Validates data and enforces business rules
- Coordinates between repositories

### 3. **Dependency Injection**
- FastAPI's built-in DI for authentication
- Clean function signatures
- Easy to test and mock

### 4. **MVC-like Architecture** (Frontend)
- Pages = Views
- Components = Reusable UI elements
- Services = API communication logic

---

## 🔐 Authentication & Authorization

### JWT Token Flow

```
1. User Login (POST /api/auth/login)
   ├── Validate credentials
   ├── Generate JWT token (HS256)
   ├── Token includes: username, role, expiration
   └── Return token to client

2. Client Stores Token
   └── localStorage.setItem('token', token)

3. Protected API Call
   ├── Client: Authorization: Bearer <token>
   ├── Server: Decode & validate token
   ├── Extract user info
   └── Check role permissions

4. Access Control
   ├── Public: Anyone (properties list, portfolio view)
   ├── Staff: Authenticated users (create/update)
   └── Admin: Full access (delete operations)
```

### Role-Based Access Control (RBAC)

| Feature | Public | Staff | Admin |
|---------|--------|-------|-------|
| View Properties | ✅ | ✅ | ✅ |
| Create Property | ❌ | ✅ | ✅ |
| Update Property | ❌ | ✅ | ✅ |
| Delete Property | ❌ | ❌ | ✅ |
| Submit Inquiry | ✅ | ✅ | ✅ |
| View Inquiries | ❌ | ✅ | ✅ |
| Update Inquiry Status | ❌ | ✅ | ✅ |
| View Portfolio | ✅ | ✅ | ✅ |
| Create Portfolio Item | ❌ | ✅ | ✅ |
| Delete Portfolio Item | ❌ | ❌ | ✅ |

---

## 📦 Data Models

### Property
```python
{
  "id": "string",
  "title": "string",
  "description": "string",
  "property_type": "house" | "flat" | "plot" | "commercial",
  "purpose": "sale" | "rent",
  "price": float,
  "location": "string",
  "bedrooms": int (optional),
  "bathrooms": int (optional),
  "area_sqft": float (optional),
  "images": ["url1", "url2"],
  "status": "available" | "sold" | "rented",
  "created_at": "ISO timestamp",
  "updated_at": "ISO timestamp"
}
```

### Inquiry
```python
{
  "id": "string",
  "property_id": "string",
  "name": "string",
  "phone": "string",
  "email": "string",
  "message": "string",
  "status": "new" | "contacted" | "closed",
  "created_at": "ISO timestamp",
  "updated_at": "ISO timestamp"
}
```

### Portfolio
```python
{
  "id": "string",
  "title": "string",
  "service_type": "painting" | "flooring" | "interiors" | "construction" | "renovation" | "other",
  "description": "string",
  "images": ["url1", "url2"],
  "completion_date": "YYYY-MM-DD",
  "created_at": "ISO timestamp",
  "updated_at": "ISO timestamp"
}
```

### User
```python
{
  "username": "string",
  "email": "string",
  "full_name": "string",
  "hashed_password": "string",
  "role": "admin" | "staff",
  "is_active": boolean
}
```

---

## 🔄 API Request/Response Flow

### Example: Create Property

**1. Client Request**
```javascript
// Frontend (services/api.ts)
const response = await propertyAPI.create({
  title: "Luxury Villa",
  description: "Beautiful 4BHK villa",
  property_type: "house",
  purpose: "sale",
  price: 15000000,
  location: "Palm Grove",
  bedrooms: 4,
  bathrooms: 3,
  area_sqft: 2500,
  images: ["https://..."]
});
```

**2. Backend Processing**
```python
# Router (routers/properties.py)
@router.post("/api/properties")
async def create_property(
    property_data: PropertyCreate,
    current_user = Depends(require_staff)  # Auth check
):
    return property_service.create_property(property_data)

# Service (services/property_service.py)
def create_property(self, property_data):
    property_dict = property_data.model_dump()  # Pydantic validation
    return self.repository.create(property_dict)

# Repository (repositories/property_repository.py)
def create(self, property_data):
    property_id = get_next_id("property")
    new_property = {
        "id": property_id,
        **property_data,
        "status": "available",
        "created_at": datetime.now().isoformat(),
        "updated_at": datetime.now().isoformat()
    }
    properties_db[property_id] = new_property
    return new_property
```

**3. Response**
```json
{
  "id": "4",
  "title": "Luxury Villa",
  "description": "Beautiful 4BHK villa",
  "property_type": "house",
  "purpose": "sale",
  "price": 15000000,
  "location": "Palm Grove",
  "bedrooms": 4,
  "bathrooms": 3,
  "area_sqft": 2500,
  "images": ["https://..."],
  "status": "available",
  "created_at": "2026-01-05T19:30:00",
  "updated_at": "2026-01-05T19:30:00"
}
```

---

## 🎨 Frontend Architecture

### Page Structure
```
pages/
├── index.tsx                    # Homepage (Hero, Services, Featured)
├── properties/
│   ├── index.tsx               # Property listing with filters
│   └── [id].tsx                # Property detail page (to be added)
├── portfolio/
│   └── index.tsx               # Portfolio showcase
├── contact.tsx                  # Contact/Inquiry form
└── admin/
    ├── login.tsx               # Admin authentication
    ├── dashboard.tsx           # Dashboard overview
    ├── properties.tsx          # Property management (to be added)
    ├── inquiries.tsx           # Inquiry management (to be added)
    └── portfolio.tsx           # Portfolio management (to be added)
```

### Component Hierarchy
```
App
├── Navbar (Authenticated state aware)
├── Page Components
│   ├── Cards (Property, Portfolio)
│   ├── Forms (Inquiry, Login)
│   ├── Filters (Property search)
│   └── Tables (Admin inquiries)
└── Footer
```

### State Management
- **Local State** (useState): Component-specific data
- **LocalStorage**: JWT token, user info
- **API Calls** (useEffect): Data fetching on mount

---

## 🚀 Performance Considerations

### Backend Optimizations
1. **Async/Await**: Non-blocking I/O operations
2. **Pydantic Validation**: Fast data validation
3. **In-memory Storage**: Quick read/write (prototype only)
4. **Response Models**: Consistent API responses

### Frontend Optimizations
1. **Next.js SSR**: Server-side rendering for SEO
2. **Code Splitting**: Automatic by Next.js
3. **Image Optimization**: Next.js Image component (where used)
4. **CSS Modules**: Scoped styles, no conflicts

### Future Optimizations (Production)
1. Database indexing on search fields
2. Caching frequently accessed data (Redis)
3. CDN for static assets
4. API rate limiting
5. Pagination for large datasets

---

## 🔒 Security Best Practices

### Current Implementation
✅ JWT tokens with expiration  
✅ Password hashing (bcrypt)  
✅ Role-based access control  
✅ Input validation (Pydantic)  
✅ CORS configuration  
✅ SQL injection prevention (no SQL used)

### Production Enhancements
⚠️ Use environment variables for secrets  
⚠️ HTTPS only  
⚠️ Rate limiting  
⚠️ CSRF protection  
⚠️ Security headers (Helmet.js equivalent)  
⚠️ Input sanitization  
⚠️ API key rotation

---

## 📈 Scalability Path

### Phase 1: Prototype (Current)
- In-memory storage
- Single server
- Development mode

### Phase 2: Production MVP
- PostgreSQL/MongoDB database
- DigitalOcean/AWS deployment
- Basic monitoring

### Phase 3: Growth
- Database replication
- Load balancer
- Caching layer (Redis)
- CDN for images
- Automated backups

### Phase 4: Scale
- Microservices architecture
- Message queue (RabbitMQ)
- Kubernetes orchestration
- Multiple regions
- Advanced analytics

---

## 🧪 Testing Strategy

### Backend Testing (Future)
```python
# pytest example
def test_create_property():
    property_data = PropertyCreate(...)
    result = property_service.create_property(property_data)
    assert result.id is not None
    assert result.status == "available"
```

### Frontend Testing (Future)
```javascript
// Jest + React Testing Library
test('renders property card', () => {
  render(<PropertyCard property={mockProperty} />);
  expect(screen.getByText('Luxury Villa')).toBeInTheDocument();
});
```

### Testing Levels
1. **Unit Tests**: Services, repositories
2. **Integration Tests**: API endpoints
3. **E2E Tests**: User workflows (Playwright)
4. **Load Tests**: Performance benchmarks

---

## 🛠️ Technology Stack Summary

| Layer | Technology | Purpose |
|-------|-----------|---------|
| Frontend Framework | Next.js 14 | React framework with SSR |
| UI Library | React 18 | Component-based UI |
| Styling | CSS Modules | Scoped, modular CSS |
| API Client | Axios | HTTP requests |
| Backend Framework | FastAPI | High-performance Python API |
| Validation | Pydantic | Data validation |
| Authentication | JWT (python-jose) | Stateless auth |
| Password Hashing | bcrypt (passlib) | Secure password storage |
| Server | Uvicorn | ASGI server |
| Language (Backend) | Python 3.9+ | Backend logic |
| Language (Frontend) | TypeScript | Type-safe JavaScript |
| Package Manager (Backend) | pip | Python dependencies |
| Package Manager (Frontend) | npm | JavaScript dependencies |

---

## 📝 Development Workflow

### Local Development
1. Start backend: `uvicorn app.main:app --reload`
2. Start frontend: `npm run dev`
3. Test API: Visit `http://localhost:8000/docs`
4. Test UI: Visit `http://localhost:3000`

### Code Organization
- **Backend**: Layered architecture (Router → Service → Repository)
- **Frontend**: Feature-based organization (by page/feature)
- **Shared**: Reusable components and utilities

### Version Control (Recommended)
```bash
git init
git add .
git commit -m "Initial commit: Property Listing Portal"
```

---

## 🎓 Key Learnings & Best Practices

1. **Separation of Concerns**: Each layer has single responsibility
2. **Type Safety**: Pydantic (backend) + TypeScript (frontend)
3. **RESTful Design**: Standard HTTP methods and status codes
4. **Clean Code**: Meaningful names, small functions
5. **Documentation**: Comprehensive README and API docs
6. **Modularity**: Easy to extend and maintain

---

## 📚 References

- FastAPI Documentation: https://fastapi.tiangolo.com/
- Next.js Documentation: https://nextjs.org/docs
- Pydantic Documentation: https://docs.pydantic.dev/
- JWT.io: https://jwt.io/

---

**Document Version**: 1.0  
**Last Updated**: 2026-01-05  
**Author**: System Architecture Team
