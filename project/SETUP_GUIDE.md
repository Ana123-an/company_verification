# Quick Setup Guide

This guide will help you get the Company Registration Module running on your local machine.

## Prerequisites

Before starting, make sure you have:
- Node.js 20.x or higher installed
- A Supabase account (free tier is fine)
- A Cloudinary account (free tier is fine)

## Step 1: Get Your Supabase Credentials

1. Go to [supabase.com](https://supabase.com) and sign in
2. Create a new project or use an existing one
3. Wait for the project to finish setting up
4. Go to Project Settings > API
5. Copy these values:
   - Project URL (looks like: `https://xxxxx.supabase.co`)
   - `anon` public key
   - `service_role` secret key (click "Reveal" to see it)

**Important**: The database tables are already created! You don't need to run any SQL manually.

## Step 2: Get Your Cloudinary Credentials

1. Go to [cloudinary.com](https://cloudinary.com) and sign in
2. On your dashboard, you'll see:
   - Cloud Name
   - API Key
   - API Secret

## Step 3: Configure Backend

1. Navigate to the backend folder:
   ```bash
   cd backend
   ```

2. Create a `.env` file (copy from `.env.example`):
   ```bash
   cp .env.example .env
   ```

3. Open `backend/.env` and fill in your credentials:
   ```env
   PORT=5000
   NODE_ENV=development

   # Paste your Supabase credentials here
   SUPABASE_URL=https://your-project.supabase.co
   SUPABASE_ANON_KEY=your_anon_key_here
   SUPABASE_SERVICE_ROLE_KEY=your_service_role_key_here

   # Generate a random string for JWT secret (or use the default for testing)
   JWT_SECRET=my_super_secret_jwt_key_12345
   JWT_EXPIRY=90d

   # Paste your Cloudinary credentials here
   CLOUDINARY_CLOUD_NAME=your_cloud_name
   CLOUDINARY_API_KEY=your_api_key
   CLOUDINARY_API_SECRET=your_api_secret

   FRONTEND_URL=http://localhost:5173
   ```

4. Install backend dependencies:
   ```bash
   npm install
   ```

## Step 4: Configure Frontend

1. Go back to the root folder:
   ```bash
   cd ..
   ```

2. Create a `.env` file:
   ```bash
   cp .env.example .env
   ```

3. The default configuration should work:
   ```env
   VITE_API_URL=http://localhost:5000/api
   ```

4. Install frontend dependencies:
   ```bash
   npm install
   ```

## Step 5: Run the Application

You'll need two terminal windows:

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```

You should see: `Server running on port 5000`

**Terminal 2 - Frontend:**
```bash
npm run dev
```

You should see: `Local: http://localhost:5173/`

## Step 6: Test the Application

1. Open your browser and go to `http://localhost:5173`
2. Click "Register" and create a new account
3. Fill in the registration form with:
   - Full name
   - Email
   - Mobile number (with country code)
   - Gender
   - Password (min 8 chars, with uppercase, lowercase, and number)
4. After registration, you'll be redirected to the dashboard
5. Complete the company registration form (3 steps)
6. View your profile in the dashboard
7. Go to Settings to edit your profile and upload images

## Common Issues

### Backend won't start
- **Error: Missing environment variables**
  - Make sure you created the `.env` file in the `backend` folder
  - Double-check all credentials are filled in

- **Error: Connection refused**
  - Verify your Supabase URL and keys are correct
  - Make sure your Supabase project is active (not paused)

### Frontend won't start
- **Error: Cannot find module**
  - Run `npm install` in the root folder again
  - Make sure you're using Node.js 20.x or higher

### Can't login/register
- **Check the browser console** (F12) for errors
- **Check the backend terminal** for error messages
- Make sure both frontend and backend are running

### Image upload fails
- Verify your Cloudinary credentials
- Make sure the image is under 5MB
- Check that it's a valid image file (jpg, png, etc.)

## Testing User Flow

### 1. Registration Flow
```
Home Page → Click "Register" → Fill Form → Submit → Redirected to Dashboard
```

### 2. Company Registration Flow
```
Dashboard (first time) → Company Registration Form (3 steps) → Complete → View Profile
```

### 3. Profile Management
```
Dashboard → Click "Settings" → Edit Details → Upload Logo/Banner → Save
```

## API Testing with Postman/Thunder Client

You can test the API endpoints directly:

1. **Register User**
   - POST `http://localhost:5000/api/auth/register`
   - Body:
     ```json
     {
       "email": "test@example.com",
       "password": "Password123!",
       "full_name": "John Doe",
       "gender": "m",
       "mobile_no": "+919876543210"
     }
     ```

2. **Login**
   - POST `http://localhost:5000/api/auth/login`
   - Body:
     ```json
     {
       "email": "test@example.com",
       "password": "Password123!"
     }
     ```
   - Copy the `token` from the response

3. **Get Company Profile** (Protected)
   - GET `http://localhost:5000/api/company/profile`
   - Headers: `Authorization: Bearer YOUR_TOKEN_HERE`

See `backend/README.md` for complete API documentation.

## Next Steps

- Explore the codebase structure
- Read the technical documentation in README.md
- Try customizing the UI theme
- Add more features (email verification, password reset, etc.)

## Need Help?

- Check the main README.md for detailed documentation
- Review the code comments for implementation details
- Check browser console and backend terminal for error messages

## Security Notes for Production

Before deploying to production:
1. Change the JWT_SECRET to a strong random string
2. Enable SSL/HTTPS
3. Configure proper CORS origins
4. Add rate limiting
5. Set up proper logging
6. Use environment-specific configurations
7. Enable Supabase Row Level Security policies (already configured)

## Shutting Down

To stop the servers:
- Press `Ctrl+C` in both terminal windows

That's it! You now have a fully functional company registration system running locally.
