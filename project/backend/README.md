# Company Registration Backend API

Backend API for the Company Registration & Verification Module.

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment Variables

Create a `.env` file in the backend directory:

```env
PORT=5000
NODE_ENV=development

# Supabase Configuration
SUPABASE_URL=your_supabase_url
SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key

# JWT Configuration
JWT_SECRET=your_jwt_secret_key_change_this_in_production
JWT_EXPIRY=90d

# Cloudinary Configuration
CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret

# Frontend URL for CORS
FRONTEND_URL=http://localhost:5173
```

### 3. Run the Server

Development mode with auto-reload:
```bash
npm run dev
```

Production mode:
```bash
npm start
```

## API Endpoints

### Authentication Routes

#### POST /api/auth/register
Register a new user.

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "Password123!",
  "full_name": "John Doe",
  "gender": "m",
  "mobile_no": "+919876543210",
  "signup_type": "e"
}
```

**Response:**
```json
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "user_id": "uuid",
    "email": "user@example.com",
    "full_name": "John Doe",
    "token": "jwt_token"
  }
}
```

#### POST /api/auth/login
Login with email and password.

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "Password123!"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "user_id": "uuid",
    "email": "user@example.com",
    "full_name": "John Doe",
    "token": "jwt_token"
  }
}
```

#### GET /api/auth/profile
Get user profile (requires authentication).

**Headers:**
```
Authorization: Bearer <jwt_token>
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "uuid",
    "email": "user@example.com",
    "full_name": "John Doe",
    "gender": "m",
    "mobile_no": "+919876543210",
    "is_mobile_verified": false,
    "is_email_verified": false,
    "created_at": "2024-01-01T00:00:00Z"
  }
}
```

### Company Routes

#### POST /api/company/register
Create a company profile (requires authentication).

**Headers:**
```
Authorization: Bearer <jwt_token>
```

**Request Body:**
```json
{
  "company_name": "Tech Corp",
  "address": "123 Main St",
  "city": "Mumbai",
  "state": "Maharashtra",
  "country": "India",
  "postal_code": "400001",
  "website": "https://techcorp.com",
  "industry": "Technology",
  "founded_date": "2020-01-01",
  "description": "A tech company",
  "social_links": {
    "linkedin": "https://linkedin.com/company/techcorp",
    "twitter": "https://twitter.com/techcorp"
  }
}
```

#### GET /api/company/profile
Get company profile (requires authentication).

**Headers:**
```
Authorization: Bearer <jwt_token>
```

#### PUT /api/company/profile
Update company profile (requires authentication).

**Headers:**
```
Authorization: Bearer <jwt_token>
```

#### POST /api/company/upload-logo
Upload company logo (requires authentication).

**Headers:**
```
Authorization: Bearer <jwt_token>
Content-Type: multipart/form-data
```

**Form Data:**
- `logo`: Image file (max 5MB)

#### POST /api/company/upload-banner
Upload company banner (requires authentication).

**Headers:**
```
Authorization: Bearer <jwt_token>
Content-Type: multipart/form-data
```

**Form Data:**
- `banner`: Image file (max 5MB)

## Project Structure

```
backend/
├── src/
│   ├── config/
│   │   ├── database.js          # Supabase configuration
│   │   └── cloudinary.js        # Cloudinary configuration
│   ├── controllers/
│   │   ├── authController.js    # Authentication logic
│   │   └── companyController.js # Company profile logic
│   ├── middleware/
│   │   ├── auth.js              # JWT authentication middleware
│   │   └── validation.js        # Input validation & sanitization
│   ├── routes/
│   │   ├── authRoutes.js        # Authentication routes
│   │   └── companyRoutes.js     # Company routes
│   ├── utils/
│   │   └── jwt.js               # JWT utilities
│   └── server.js                # Main server file
├── .env.example                 # Environment variables template
├── package.json                 # Dependencies
└── README.md                    # This file
```

## Security Features

- Password hashing with bcrypt
- JWT authentication with 90-day validity
- Input validation and sanitization
- Helmet for secure HTTP headers
- CORS configuration
- Rate limiting ready (can be added)

## Error Handling

All errors return a standardized JSON response:

```json
{
  "success": false,
  "error": "Error message here"
}
```

HTTP Status Codes:
- 200: Success
- 201: Created
- 400: Bad Request
- 401: Unauthorized
- 404: Not Found
- 500: Server Error
