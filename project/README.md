# Company Registration & Verification Module

A full-stack web application for company registration and profile management with secure authentication and image uploads.

## Features

- **User Authentication**: Email/password registration and login with JWT tokens
- **Multi-Step Company Registration**: Intuitive step-by-step form for company profile creation
- **Profile Management**: Edit company details, upload logo and banner images
- **Secure Backend**: Express API with input validation, sanitization, and JWT authentication
- **Image Storage**: Cloudinary integration for logo and banner uploads
- **Responsive Design**: Mobile-friendly Material-UI components
- **State Management**: Redux Toolkit for global state
- **Database**: PostgreSQL with Supabase

## Tech Stack

### Frontend
- React 18+ with TypeScript
- Vite for build tooling
- Redux Toolkit for state management
- Material-UI (MUI) for components
- React Hook Form for form handling
- React Router for navigation
- Axios for API requests
- React Toastify for notifications

### Backend
- Node.js 20+ with Express
- PostgreSQL with Supabase
- JWT authentication (90-day validity)
- Bcrypt for password hashing
- Cloudinary for image storage
- Express Validator for input validation
- Helmet for security headers
- CORS enabled

## Project Structure

```
project/
├── backend/                  # Backend API
│   ├── src/
│   │   ├── config/          # Database & Cloudinary config
│   │   ├── controllers/     # Request handlers
│   │   ├── middleware/      # Auth & validation middleware
│   │   ├── routes/          # API routes
│   │   ├── utils/           # JWT utilities
│   │   └── server.js        # Main server file
│   ├── .env.example         # Environment variables template
│   └── package.json
├── src/                      # Frontend application
│   ├── components/          # Reusable components
│   ├── pages/              # Page components
│   ├── services/           # API service functions
│   ├── store/              # Redux store & slices
│   ├── config/             # API configuration
│   └── App.tsx             # Main app component
├── .env.example            # Frontend environment variables
└── package.json
```

## Setup Instructions

### Prerequisites

- Node.js 20.x or higher
- npm or yarn
- Supabase account (for database)
- Cloudinary account (for image uploads)

### 1. Clone and Install Dependencies

```bash
# Install frontend dependencies
npm install

# Install backend dependencies
cd backend
npm install
cd ..
```

### 2. Configure Environment Variables

#### Frontend (.env)
```env
VITE_API_URL=http://localhost:5000/api
```

#### Backend (backend/.env)
```env
PORT=5000
NODE_ENV=development

# Supabase Configuration
SUPABASE_URL=your_supabase_project_url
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

### 3. Database Setup

The database schema is already created in Supabase with the following tables:
- `users`: User authentication and profile information
- `company_profile`: Company details linked to users

### 4. Run the Application

#### Development Mode

Terminal 1 - Backend:
```bash
cd backend
npm run dev
```

Terminal 2 - Frontend:
```bash
npm run dev
```

The frontend will be available at `http://localhost:5173`
The backend API will be available at `http://localhost:5000`

#### Production Build

```bash
# Build frontend
npm run build

# Run backend in production mode
cd backend
npm start
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/profile` - Get user profile (requires JWT)
- `POST /api/auth/verify-mobile` - Verify mobile number
- `POST /api/auth/verify-email` - Verify email

### Company Profile
- `POST /api/company/register` - Create company profile (requires JWT)
- `GET /api/company/profile` - Get company profile (requires JWT)
- `PUT /api/company/profile` - Update company profile (requires JWT)
- `POST /api/company/upload-logo` - Upload company logo (requires JWT)
- `POST /api/company/upload-banner` - Upload company banner (requires JWT)

## Database Schema

### users table
- `id` (uuid, primary key)
- `email` (text, unique)
- `password` (text, hashed)
- `full_name` (text)
- `signup_type` (text)
- `gender` (text)
- `mobile_no` (text, unique)
- `is_mobile_verified` (boolean)
- `is_email_verified` (boolean)
- `created_at`, `updated_at` (timestamptz)

### company_profile table
- `id` (uuid, primary key)
- `owner_id` (uuid, foreign key → users.id)
- `company_name` (text)
- `address`, `city`, `state`, `country`, `postal_code` (text)
- `website`, `logo_url`, `banner_url` (text, optional)
- `industry` (text)
- `founded_date` (date, optional)
- `description` (text, optional)
- `social_links` (jsonb, optional)
- `created_at`, `updated_at` (timestamptz)

## Features in Detail

### User Registration & Login
- Email and password authentication
- Phone number with country code
- Password validation (min 8 chars, uppercase, lowercase, number)
- JWT tokens with 90-day validity
- Secure password hashing with bcrypt

### Company Registration
- Multi-step form with validation
- Basic information, address details, and additional info steps
- Progress indicator for better UX
- Real-time validation with React Hook Form

### Dashboard
- View user and company profiles
- Quick access to settings
- Display company logo and banner
- Show company description and details

### Settings
- Edit company information
- Upload/update company logo (max 5MB)
- Upload/update company banner (max 5MB)
- Images stored on Cloudinary
- Real-time updates with Redux

## Security Features

- Password hashing with bcrypt (10 rounds)
- JWT authentication with 90-day validity
- Input validation and sanitization
- Helmet for secure HTTP headers
- CORS configuration
- SQL injection prevention with parameterized queries
- XSS protection with input sanitization
- Row Level Security (RLS) policies in database

## Testing the Application

### Using the API
1. Register a new user via `/register` page
2. Login with credentials
3. Complete company registration form
4. View profile in dashboard
5. Edit profile and upload images in settings

### API Testing with Postman/Thunder Client
See `backend/README.md` for detailed API documentation with sample requests and responses.

## Troubleshooting

### Common Issues

1. **Backend won't start**
   - Check that all environment variables are set in `backend/.env`
   - Ensure Supabase credentials are correct
   - Verify Node.js version is 20.x or higher

2. **Frontend can't connect to backend**
   - Verify backend is running on port 5000
   - Check `VITE_API_URL` in frontend `.env`
   - Ensure CORS is properly configured

3. **Image upload fails**
   - Verify Cloudinary credentials in `backend/.env`
   - Check file size is under 5MB
   - Ensure file is an image type

4. **Database errors**
   - Verify Supabase connection
   - Check that tables exist in database
   - Ensure RLS policies are configured

## Future Enhancements

- Email verification via email link
- SMS OTP verification for mobile
- Password reset functionality
- Multi-factor authentication
- Advanced search and filtering
- Company analytics dashboard
- Team member management
- Document uploads
- API rate limiting
- Comprehensive test suite

## License

This project is for educational purposes as part of an internship assignment.

## Support

For questions or issues, please contact the development team or create an issue in the repository.
