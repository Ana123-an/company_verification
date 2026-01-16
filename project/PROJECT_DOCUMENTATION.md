# Company Registration & Verification Module - Technical Documentation

## Project Overview

This is a full-stack web application designed for an internship warm-up assignment at Bluestock Fintech. The application enables companies to register, log in, and manage their profiles through a secure, scalable, and responsive interface.

**Assignment Deadline**: August 13, 2025
**Demo**: Via Microsoft Teams/Google Meet

## Key Features Implemented

### 1. User Authentication
- Email/password registration with comprehensive validation
- Secure login with JWT tokens (90-day validity)
- Password requirements: minimum 8 characters, uppercase, lowercase, and number
- Mobile number input with country code selection
- Gender selection
- Bcrypt password hashing (10 rounds)

### 2. Company Profile Management
- Multi-step registration form (3 steps)
  - Step 1: Basic Information (company name, industry, website)
  - Step 2: Address Details (full address, city, state, country, postal code)
  - Step 3: Additional Information (founded date, description)
- Progress indicator for better user experience
- Form validation at each step

### 3. Dashboard
- User profile display
- Company profile overview
- Company logo and banner display
- Quick access to settings
- Secure logout functionality

### 4. Settings & Profile Editing
- Edit all company information
- Upload company logo (max 5MB, stored on Cloudinary)
- Upload company banner (max 5MB, stored on Cloudinary)
- Real-time updates with Redux state management
- Image optimization on upload

### 5. Security Features
- JWT authentication with 90-day token validity
- Password hashing with bcrypt
- Input validation and sanitization
- SQL injection prevention with parameterized queries
- XSS protection
- CSRF protection with CORS configuration
- Helmet for secure HTTP headers
- Row Level Security (RLS) policies in Supabase

## Technology Stack

### Frontend
| Technology | Version | Purpose |
|------------|---------|---------|
| React | 18.3.1 | UI library |
| TypeScript | 5.5.3 | Type safety |
| Vite | 5.4.2 | Build tool |
| Redux Toolkit | 2.1.0 | State management |
| Material-UI | 5.15.10 | UI components |
| React Hook Form | 7.50.0 | Form handling |
| React Router | 6.22.0 | Navigation |
| Axios | 1.6.7 | HTTP client |
| React Query | 5.17.19 | Data fetching |
| React Toastify | 10.0.4 | Notifications |
| React Phone Input 2 | 2.15.1 | Phone input |

### Backend
| Technology | Version | Purpose |
|------------|---------|---------|
| Node.js | 20.x | Runtime |
| Express | 4.18.2 | Web framework |
| PostgreSQL | 15+ | Database |
| Supabase | 2.39.0 | Database hosting |
| JWT | 9.0.2 | Authentication |
| Bcrypt | 5.1.1 | Password hashing |
| Cloudinary | 1.41.0 | Image storage |
| Express Validator | 7.0.1 | Input validation |
| Multer | 1.4.5 | File upload |
| Helmet | 7.1.0 | Security headers |
| CORS | 2.8.5 | Cross-origin requests |

## Database Schema

### Table: users
| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | uuid | PK, Auto | Unique user identifier |
| email | text | NOT NULL, UNIQUE | User's email address |
| password | text | NOT NULL | Hashed password (bcrypt) |
| full_name | text | NOT NULL | User's full name |
| signup_type | text | NOT NULL, DEFAULT 'e' | Signup type |
| gender | text | NOT NULL | Gender (m/f/o) |
| mobile_no | text | NOT NULL, UNIQUE | Mobile with country code |
| is_mobile_verified | boolean | DEFAULT false | Mobile verification status |
| is_email_verified | boolean | DEFAULT false | Email verification status |
| created_at | timestamptz | DEFAULT now() | Record creation timestamp |
| updated_at | timestamptz | DEFAULT now() | Record update timestamp |

### Table: company_profile
| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | uuid | PK, Auto | Unique company identifier |
| owner_id | uuid | FK users(id), NOT NULL | User who owns company |
| company_name | text | NOT NULL | Company name |
| address | text | NOT NULL | Company address |
| city | text | NOT NULL | City |
| state | text | NOT NULL | State |
| country | text | NOT NULL | Country |
| postal_code | text | NOT NULL | Postal code |
| website | text | NULL | Company website URL |
| logo_url | text | NULL | Cloudinary URL for logo |
| banner_url | text | NULL | Cloudinary URL for banner |
| industry | text | NOT NULL | Industry type |
| founded_date | date | NULL | Company founding date |
| description | text | NULL | Company description |
| social_links | jsonb | NULL | Social media links |
| created_at | timestamptz | DEFAULT now() | Record creation timestamp |
| updated_at | timestamptz | DEFAULT now() | Record update timestamp |

### Database Features
- Normalized schema with proper foreign key relationships
- Auto-updating timestamps using triggers
- Row Level Security (RLS) policies for data protection
- Users can only access their own data
- Cascade deletion (deleting user deletes their company profile)

## API Documentation

### Base URL
```
http://localhost:5000/api
```

### Authentication Endpoints

#### POST /auth/register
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

**Response (201):**
```json
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "user_id": "uuid",
    "email": "user@example.com",
    "full_name": "John Doe",
    "token": "eyJhbGciOiJIUzI1NiIs..."
  }
}
```

**Validation Rules:**
- Email: Must be valid email format
- Password: Min 8 chars, must contain uppercase, lowercase, and number
- Full Name: Min 2 characters
- Gender: Must be 'm', 'f', or 'o'
- Mobile: Valid phone number with country code

#### POST /auth/login
Login with email and password.

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "Password123!"
}
```

**Response (200):**
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "user_id": "uuid",
    "email": "user@example.com",
    "full_name": "John Doe",
    "token": "eyJhbGciOiJIUzI1NiIs..."
  }
}
```

#### GET /auth/profile
Get user profile (requires authentication).

**Headers:**
```
Authorization: Bearer <jwt_token>
```

**Response (200):**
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

### Company Profile Endpoints

#### POST /company/register
Create company profile (requires authentication).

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
  "description": "A tech company"
}
```

**Response (201):**
```json
{
  "success": true,
  "message": "Company profile created successfully",
  "data": {
    "id": "uuid",
    "owner_id": "uuid",
    "company_name": "Tech Corp",
    ...
  }
}
```

#### GET /company/profile
Get company profile (requires authentication).

**Headers:**
```
Authorization: Bearer <jwt_token>
```

**Response (200):**
```json
{
  "success": true,
  "data": {
    "id": "uuid",
    "owner_id": "uuid",
    "company_name": "Tech Corp",
    "address": "123 Main St",
    ...
  }
}
```

#### PUT /company/profile
Update company profile (requires authentication).

**Headers:**
```
Authorization: Bearer <jwt_token>
```

**Request Body:** (all fields optional)
```json
{
  "company_name": "Updated Tech Corp",
  "description": "Updated description"
}
```

#### POST /company/upload-logo
Upload company logo (requires authentication).

**Headers:**
```
Authorization: Bearer <jwt_token>
Content-Type: multipart/form-data
```

**Form Data:**
- `logo`: Image file (max 5MB)

**Response (200):**
```json
{
  "success": true,
  "message": "Logo uploaded successfully",
  "data": {
    "logo_url": "https://res.cloudinary.com/..."
  }
}
```

#### POST /company/upload-banner
Upload company banner (requires authentication).

**Headers:**
```
Authorization: Bearer <jwt_token>
Content-Type: multipart/form-data
```

**Form Data:**
- `banner`: Image file (max 5MB)

### Error Responses

All endpoints return standardized error responses:

**400 Bad Request:**
```json
{
  "success": false,
  "error": "Validation error message"
}
```

**401 Unauthorized:**
```json
{
  "success": false,
  "error": "Invalid or expired token"
}
```

**500 Internal Server Error:**
```json
{
  "success": false,
  "error": "Server error message"
}
```

## Project Structure

```
company-registration-module/
├── backend/                          # Backend API
│   ├── src/
│   │   ├── config/
│   │   │   ├── database.js          # Supabase configuration
│   │   │   └── cloudinary.js        # Cloudinary configuration
│   │   ├── controllers/
│   │   │   ├── authController.js    # Authentication logic
│   │   │   └── companyController.js # Company profile logic
│   │   ├── middleware/
│   │   │   ├── auth.js              # JWT authentication
│   │   │   └── validation.js        # Input validation & sanitization
│   │   ├── routes/
│   │   │   ├── authRoutes.js        # Authentication routes
│   │   │   └── companyRoutes.js     # Company routes
│   │   ├── utils/
│   │   │   └── jwt.js               # JWT utilities
│   │   └── server.js                # Main server file
│   ├── .env.example                 # Environment variables template
│   ├── package.json
│   └── README.md
├── src/                              # Frontend application
│   ├── components/
│   │   ├── PrivateRoute.tsx         # Protected route wrapper
│   │   └── CompanyRegistrationForm.tsx # Multi-step form
│   ├── pages/
│   │   ├── Home.tsx                 # Landing page
│   │   ├── Login.tsx                # Login page
│   │   ├── Register.tsx             # Registration page
│   │   ├── Dashboard.tsx            # Main dashboard
│   │   └── Settings.tsx             # Profile settings
│   ├── services/
│   │   ├── authService.ts           # Auth API calls
│   │   └── companyService.ts        # Company API calls
│   ├── store/
│   │   ├── store.ts                 # Redux store configuration
│   │   └── slices/
│   │       ├── authSlice.ts         # Auth state management
│   │       └── companySlice.ts      # Company state management
│   ├── config/
│   │   └── api.ts                   # Axios configuration
│   ├── App.tsx                      # Main app component
│   └── main.tsx                     # Entry point
├── .env.example                     # Frontend environment variables
├── package.json
├── README.md                        # Main documentation
├── SETUP_GUIDE.md                   # Quick setup guide
└── PROJECT_DOCUMENTATION.md         # This file
```

## Implementation Highlights

### Frontend Architecture
- **Component-based**: Modular React components for reusability
- **Type-safe**: Full TypeScript implementation
- **State management**: Redux Toolkit with slices for auth and company
- **Form handling**: React Hook Form with real-time validation
- **API integration**: Axios with interceptors for token management
- **Routing**: React Router with protected routes
- **UI framework**: Material-UI for consistent design
- **Notifications**: Toast notifications for user feedback

### Backend Architecture
- **RESTful API**: Clean API design with proper HTTP methods
- **Middleware pattern**: Authentication and validation middleware
- **Error handling**: Centralized error handling
- **Input validation**: Express Validator with custom rules
- **File upload**: Multer for multipart/form-data
- **Image processing**: Cloudinary with automatic optimization
- **Security**: Helmet, CORS, bcrypt, JWT

### Security Implementation
1. **Password Security**
   - Bcrypt hashing with 10 salt rounds
   - Strong password requirements enforced
   - Passwords never stored in plain text

2. **Authentication**
   - JWT tokens with 90-day expiry
   - Token stored securely in localStorage
   - Automatic token refresh on API calls
   - Token validation on every protected endpoint

3. **Input Validation**
   - Server-side validation with Express Validator
   - Client-side validation with React Hook Form
   - Sanitization of all user inputs
   - XSS protection with sanitize-html

4. **Database Security**
   - Row Level Security (RLS) policies
   - Parameterized queries (SQL injection prevention)
   - Foreign key constraints
   - Cascade deletion policies

5. **API Security**
   - CORS configuration
   - Helmet security headers
   - Rate limiting ready
   - HTTPS ready (SSL/TLS)

## Testing Guide

### Manual Testing Flow

#### 1. User Registration
```
1. Navigate to http://localhost:5173
2. Click "Register"
3. Fill in all fields:
   - Full Name: John Doe
   - Email: john@example.com
   - Mobile: +919876543210 (with country code)
   - Gender: Male
   - Password: Password123!
   - Confirm Password: Password123!
4. Click "Register"
5. Should redirect to Dashboard
```

#### 2. Company Registration
```
1. On Dashboard, see Company Registration Form
2. Step 1 - Basic Information:
   - Company Name: Tech Corp
   - Industry: Technology
   - Website: https://techcorp.com
   - Click "Next"
3. Step 2 - Address Details:
   - Address: 123 Main Street
   - City: Mumbai
   - State: Maharashtra
   - Country: India
   - Postal Code: 400001
   - Click "Next"
4. Step 3 - Additional Information:
   - Founded Date: 2020-01-01
   - Description: A technology company
   - Click "Submit"
5. Should see company profile in Dashboard
```

#### 3. Profile Editing
```
1. Click "Settings" button
2. Modify company details
3. Upload logo (test with a small image < 5MB)
4. Upload banner (test with a wide image < 5MB)
5. Click "Save Changes"
6. Should see success notification
7. Click "Back to Dashboard"
8. Verify changes are displayed
```

#### 4. Logout and Login
```
1. Click "Logout" button
2. Should redirect to home page
3. Click "Login"
4. Enter credentials
5. Should redirect to Dashboard with existing data
```

### API Testing with Postman

Import the following collection:

```json
{
  "info": {
    "name": "Company Registration API",
    "schema": "https://schema.getpostman.com/json/collection/v2.1.0/collection.json"
  },
  "item": [
    {
      "name": "Auth",
      "item": [
        {
          "name": "Register",
          "request": {
            "method": "POST",
            "url": "http://localhost:5000/api/auth/register",
            "body": {
              "mode": "raw",
              "raw": "{\n  \"email\": \"test@example.com\",\n  \"password\": \"Password123!\",\n  \"full_name\": \"John Doe\",\n  \"gender\": \"m\",\n  \"mobile_no\": \"+919876543210\"\n}"
            }
          }
        },
        {
          "name": "Login",
          "request": {
            "method": "POST",
            "url": "http://localhost:5000/api/auth/login",
            "body": {
              "mode": "raw",
              "raw": "{\n  \"email\": \"test@example.com\",\n  \"password\": \"Password123!\"\n}"
            }
          }
        }
      ]
    }
  ]
}
```

## Performance Considerations

- **Frontend**:
  - Code splitting with React.lazy (can be added)
  - Image optimization on Cloudinary
  - Redux for efficient state updates
  - React Query for caching API responses

- **Backend**:
  - Connection pooling with Supabase
  - Compression middleware for response compression
  - Efficient database queries with proper indexing
  - Image optimization on Cloudinary

## Future Enhancements

1. **Authentication**
   - Email verification with verification links
   - SMS OTP verification for mobile
   - Password reset functionality
   - Social login (Google, Facebook)
   - Two-factor authentication (2FA)

2. **Features**
   - Advanced search and filtering
   - Company analytics dashboard
   - Team member management
   - Document uploads and management
   - Activity logs and audit trail
   - Email notifications

3. **Technical**
   - Comprehensive test suite (Jest, React Testing Library)
   - CI/CD pipeline
   - Docker containerization
   - API rate limiting
   - WebSocket for real-time updates
   - GraphQL API option

4. **UI/UX**
   - Dark mode support
   - Advanced theming
   - Accessibility improvements (WCAG compliance)
   - Progressive Web App (PWA) features
   - Internationalization (i18n)

## Deployment Considerations

### Frontend Deployment (Vercel/Netlify)
1. Build the project: `npm run build`
2. Deploy the `dist` folder
3. Set environment variable: `VITE_API_URL`
4. Configure redirects for SPA routing

### Backend Deployment (Heroku/Railway/Render)
1. Set all environment variables
2. Use Node.js 20.x buildpack
3. Set start script: `node src/server.js`
4. Configure domain and SSL

### Database (Supabase)
- Already hosted on Supabase cloud
- Configure production connection strings
- Enable connection pooling
- Set up backups

### Images (Cloudinary)
- Already hosted on Cloudinary
- Configure production credentials
- Set up CDN
- Enable auto-optimization

## Troubleshooting

See `SETUP_GUIDE.md` for common issues and solutions.

## Credits

This project was developed as part of the Bluestock Fintech internship warm-up assignment.

**Technologies**: React, TypeScript, Node.js, Express, PostgreSQL, Supabase, Cloudinary, Material-UI

**Developer**: [Your Name]
**Date**: January 2026
**Assignment Deadline**: August 13, 2025

## License

This project is confidential and proprietary to Bluestock Fintech. Do not share publicly per the NDA agreement.
