# 📚 API Documentation

## Base URL
```
http://localhost:8000
```

## Authentication

All protected endpoints require a Bearer token in the Authorization header:
```
Authorization: Bearer <your_jwt_token>
```

Get the token by calling the login endpoint.

---

## 🔐 Authentication Endpoints

### Login
**POST** `/api/auth/login`

Login and receive JWT access token.

**Request Body (form-data)**:
```
username: admin
password: admin123
```

**Response** (200 OK):
```json
{
  "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "token_type": "bearer"
}
```

### Get Current User
**GET** `/api/auth/me`

Get information about the currently authenticated user.

**Headers**:
```
Authorization: Bearer <token>
```

**Response** (200 OK):
```json
{
  "username": "admin",
  "email": "admin@realestate.com",
  "full_name": "Admin User",
  "role": "admin",
  "is_active": true
}
```

---

## 🏠 Property Endpoints

### List All Properties
**GET** `/api/properties`

Get all properties with optional filters (Public access).

**Query Parameters**:
- `property_type` (optional): house, flat, plot, commercial
- `purpose` (optional): sale, rent
- `min_price` (optional): Minimum price filter
- `max_price` (optional): Maximum price filter
- `location` (optional): Location text search (partial match)
- `status` (optional): available, sold, rented

**Example**:
```
GET /api/properties?purpose=sale&min_price=5000000&max_price=10000000
```

**Response** (200 OK):
```json
[
  {
    "id": "1",
    "title": "Luxury 3BHK Apartment in Downtown",
    "description": "Spacious 3BHK apartment...",
    "property_type": "flat",
    "purpose": "sale",
    "price": 8500000,
    "location": "Downtown, City Center",
    "bedrooms": 3,
    "bathrooms": 2,
    "area_sqft": 1450,
    "images": ["https://..."],
    "status": "available",
    "created_at": "2026-01-05T19:00:00",
    "updated_at": "2026-01-05T19:00:00"
  }
]
```

### Get Property by ID
**GET** `/api/properties/{property_id}`

Get details of a specific property (Public access).

**Response** (200 OK):
```json
{
  "id": "1",
  "title": "Luxury 3BHK Apartment in Downtown",
  "description": "Spacious 3BHK apartment...",
  "property_type": "flat",
  "purpose": "sale",
  "price": 8500000,
  "location": "Downtown, City Center",
  "bedrooms": 3,
  "bathrooms": 2,
  "area_sqft": 1450,
  "images": ["https://..."],
  "status": "available",
  "created_at": "2026-01-05T19:00:00",
  "updated_at": "2026-01-05T19:00:00"
}
```

### Create Property
**POST** `/api/properties`

Create a new property (Admin/Staff only).

**Headers**:
```
Authorization: Bearer <token>
Content-Type: application/json
```

**Request Body**:
```json
{
  "title": "Beautiful 2BHK Apartment",
  "description": "Well-maintained apartment in prime location",
  "property_type": "flat",
  "purpose": "rent",
  "price": 20000,
  "location": "Central Avenue",
  "bedrooms": 2,
  "bathrooms": 1,
  "area_sqft": 950,
  "images": ["https://example.com/image1.jpg"]
}
```

**Response** (201 Created):
```json
{
  "id": "4",
  "title": "Beautiful 2BHK Apartment",
  "description": "Well-maintained apartment in prime location",
  "property_type": "flat",
  "purpose": "rent",
  "price": 20000,
  "location": "Central Avenue",
  "bedrooms": 2,
  "bathrooms": 1,
  "area_sqft": 950,
  "images": ["https://example.com/image1.jpg"],
  "status": "available",
  "created_at": "2026-01-05T19:10:00",
  "updated_at": "2026-01-05T19:10:00"
}
```

### Update Property
**PUT** `/api/properties/{property_id}`

Update a property (Admin/Staff only).

**Headers**:
```
Authorization: Bearer <token>
Content-Type: application/json
```

**Request Body** (all fields optional):
```json
{
  "price": 22000,
  "status": "rented"
}
```

**Response** (200 OK):
```json
{
  "id": "4",
  "title": "Beautiful 2BHK Apartment",
  "price": 22000,
  "status": "rented",
  ...
}
```

### Delete Property
**DELETE** `/api/properties/{property_id}`

Delete a property (Admin only).

**Headers**:
```
Authorization: Bearer <token>
```

**Response** (200 OK):
```json
{
  "message": "Property deleted successfully"
}
```

---

## 📝 Inquiry Endpoints

### Submit Inquiry
**POST** `/api/inquiries`

Submit a new inquiry for a property (Public access).

**Request Body**:
```json
{
  "property_id": "1",
  "name": "Jane Smith",
  "phone": "+91-9876543210",
  "email": "jane.smith@example.com",
  "message": "I would like to schedule a viewing for this property."
}
```

**Response** (201 Created):
```json
{
  "id": "2",
  "property_id": "1",
  "name": "Jane Smith",
  "phone": "+91-9876543210",
  "email": "jane.smith@example.com",
  "message": "I would like to schedule a viewing for this property.",
  "status": "new",
  "created_at": "2026-01-05T19:15:00",
  "updated_at": "2026-01-05T19:15:00"
}
```

### List All Inquiries
**GET** `/api/inquiries`

Get all inquiries with optional filters (Admin/Staff only).

**Headers**:
```
Authorization: Bearer <token>
```

**Query Parameters**:
- `property_id` (optional): Filter by property ID
- `status` (optional): new, contacted, closed

**Example**:
```
GET /api/inquiries?status=new
```

**Response** (200 OK):
```json
[
  {
    "id": "1",
    "property_id": "1",
    "name": "John Doe",
    "phone": "+91-9876543210",
    "email": "john.doe@example.com",
    "message": "I'm interested in viewing this property.",
    "status": "new",
    "created_at": "2026-01-05T18:00:00",
    "updated_at": "2026-01-05T18:00:00"
  }
]
```

### Get Inquiry by ID
**GET** `/api/inquiries/{inquiry_id}`

Get details of a specific inquiry (Admin/Staff only).

**Headers**:
```
Authorization: Bearer <token>
```

**Response** (200 OK):
Same format as list response item.

### Update Inquiry Status
**PUT** `/api/inquiries/{inquiry_id}`

Update the status of an inquiry (Admin/Staff only).

**Headers**:
```
Authorization: Bearer <token>
Content-Type: application/json
```

**Request Body**:
```json
{
  "status": "contacted"
}
```

**Response** (200 OK):
```json
{
  "id": "1",
  "property_id": "1",
  "name": "John Doe",
  "phone": "+91-9876543210",
  "email": "john.doe@example.com",
  "message": "I'm interested in viewing this property.",
  "status": "contacted",
  "created_at": "2026-01-05T18:00:00",
  "updated_at": "2026-01-05T19:20:00"
}
```

---

## 🎨 Portfolio Endpoints

### List All Portfolio Items
**GET** `/api/portfolio`

Get all portfolio items with optional filters (Public access).

**Query Parameters**:
- `service_type` (optional): painting, flooring, interiors, construction, renovation, other

**Example**:
```
GET /api/portfolio?service_type=interiors
```

**Response** (200 OK):
```json
[
  {
    "id": "1",
    "title": "Modern Office Interior Design",
    "service_type": "interiors",
    "description": "Complete interior renovation of a 3000 sq ft corporate office...",
    "images": ["https://..."],
    "completion_date": "2025-11-15",
    "created_at": "2026-01-05T19:00:00",
    "updated_at": "2026-01-05T19:00:00"
  }
]
```

### Get Portfolio Item by ID
**GET** `/api/portfolio/{portfolio_id}`

Get details of a specific portfolio item (Public access).

**Response** (200 OK):
Same format as list response item.

### Create Portfolio Item
**POST** `/api/portfolio`

Create a new portfolio item (Admin/Staff only).

**Headers**:
```
Authorization: Bearer <token>
Content-Type: application/json
```

**Request Body**:
```json
{
  "title": "Luxury Home Renovation",
  "service_type": "renovation",
  "description": "Complete renovation of 4BHK villa including modern interiors",
  "images": ["https://example.com/image1.jpg", "https://example.com/image2.jpg"],
  "completion_date": "2025-12-20"
}
```

**Response** (201 Created):
```json
{
  "id": "4",
  "title": "Luxury Home Renovation",
  "service_type": "renovation",
  "description": "Complete renovation of 4BHK villa including modern interiors",
  "images": ["https://example.com/image1.jpg", "https://example.com/image2.jpg"],
  "completion_date": "2025-12-20",
  "created_at": "2026-01-05T19:25:00",
  "updated_at": "2026-01-05T19:25:00"
}
```

### Update Portfolio Item
**PUT** `/api/portfolio/{portfolio_id}`

Update a portfolio item (Admin/Staff only).

**Headers**:
```
Authorization: Bearer <token>
Content-Type: application/json
```

**Request Body** (all fields optional):
```json
{
  "description": "Updated description with more details"
}
```

**Response** (200 OK):
Updated portfolio item in same format.

### Delete Portfolio Item
**DELETE** `/api/portfolio/{portfolio_id}`

Delete a portfolio item (Admin only).

**Headers**:
```
Authorization: Bearer <token>
```

**Response** (200 OK):
```json
{
  "message": "Portfolio item deleted successfully"
}
```

---

## 🔒 Access Control Summary

| Endpoint | Public | Staff | Admin |
|----------|--------|-------|-------|
| GET /properties | ✅ | ✅ | ✅ |
| POST /properties | ❌ | ✅ | ✅ |
| PUT /properties | ❌ | ✅ | ✅ |
| DELETE /properties | ❌ | ❌ | ✅ |
| POST /inquiries | ✅ | ✅ | ✅ |
| GET /inquiries | ❌ | ✅ | ✅ |
| PUT /inquiries | ❌ | ✅ | ✅ |
| GET /portfolio | ✅ | ✅ | ✅ |
| POST /portfolio | ❌ | ✅ | ✅ |
| PUT /portfolio | ❌ | ✅ | ✅ |
| DELETE /portfolio | ❌ | ❌ | ✅ |

---

## ⚠️ Error Responses

### 400 Bad Request
```json
{
  "detail": "Validation error message"
}
```

### 401 Unauthorized
```json
{
  "detail": "Not authenticated"
}
```

### 403 Forbidden
```json
{
  "detail": "Admin access required"
}
```

### 404 Not Found
```json
{
  "detail": "Property with ID 999 not found"
}
```

### 422 Unprocessable Entity
```json
{
  "detail": [
    {
      "loc": ["body", "price"],
      "msg": "ensure this value is greater than 0",
      "type": "value_error.number.not_gt"
    }
  ]
}
```

---

## 📌 Notes

- All timestamps are in ISO 8601 format
- Data is stored in-memory and will reset on server restart
- For production, replace in-memory storage with a real database
- Image URLs can be external links or base64 encoded data URLs
