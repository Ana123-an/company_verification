/*
  # Company Registration Module Database Schema
  
  1. New Tables
    - `users`
      - `id` (uuid, primary key) - Unique user identifier
      - `email` (text, unique) - User's email address
      - `password` (text) - Hashed password (using bcrypt)
      - `full_name` (text) - User's full name
      - `signup_type` (text) - Signup type ('e' for email)
      - `gender` (text) - Gender (m/f/o)
      - `mobile_no` (text, unique) - Mobile number with country code
      - `is_mobile_verified` (boolean) - Mobile verification status
      - `is_email_verified` (boolean) - Email verification status
      - `created_at` (timestamptz) - Record creation timestamp
      - `updated_at` (timestamptz) - Record update timestamp
      
    - `company_profile`
      - `id` (uuid, primary key) - Unique company identifier
      - `owner_id` (uuid, foreign key) - References user who owns the company
      - `company_name` (text) - Company name
      - `address` (text) - Company address
      - `city` (text) - City
      - `state` (text) - State
      - `country` (text) - Country
      - `postal_code` (text) - Postal code
      - `website` (text) - Company website URL
      - `logo_url` (text) - Cloudinary URL for company logo
      - `banner_url` (text) - Cloudinary URL for company banner
      - `industry` (text) - Industry type
      - `founded_date` (date) - Company founding date
      - `description` (text) - Company description
      - `social_links` (jsonb) - JSON object for social media links
      - `created_at` (timestamptz) - Record creation timestamp
      - `updated_at` (timestamptz) - Record update timestamp
  
  2. Security
    - Enable RLS on both tables
    - Users can read and update their own data
    - Users can create, read and update their own company profile
  
  3. Important Notes
    - Normalized schema with proper foreign key relationships
    - Auto-updating timestamps using triggers
    - Secure RLS policies for data protection
*/

-- Create users table
CREATE TABLE IF NOT EXISTS users (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email text UNIQUE NOT NULL,
  password text NOT NULL,
  full_name text NOT NULL,
  signup_type text NOT NULL DEFAULT 'e',
  gender text NOT NULL CHECK (gender IN ('m', 'f', 'o')),
  mobile_no text UNIQUE NOT NULL,
  is_mobile_verified boolean DEFAULT false,
  is_email_verified boolean DEFAULT false,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create company_profile table
CREATE TABLE IF NOT EXISTS company_profile (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  owner_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  company_name text NOT NULL,
  address text NOT NULL,
  city text NOT NULL,
  state text NOT NULL,
  country text NOT NULL,
  postal_code text NOT NULL,
  website text,
  logo_url text,
  banner_url text,
  industry text NOT NULL,
  founded_date date,
  description text,
  social_links jsonb,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create function to auto-update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create triggers for auto-updating updated_at
DROP TRIGGER IF EXISTS update_users_updated_at ON users;
CREATE TRIGGER update_users_updated_at
  BEFORE UPDATE ON users
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_company_profile_updated_at ON company_profile;
CREATE TRIGGER update_company_profile_updated_at
  BEFORE UPDATE ON company_profile
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- Enable Row Level Security
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE company_profile ENABLE ROW LEVEL SECURITY;

-- RLS Policies for users table
CREATE POLICY "Users can view own profile"
  ON users FOR SELECT
  TO authenticated
  USING (auth.uid() = id);

CREATE POLICY "Users can update own profile"
  ON users FOR UPDATE
  TO authenticated
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);

-- RLS Policies for company_profile table
CREATE POLICY "Users can view own company profile"
  ON company_profile FOR SELECT
  TO authenticated
  USING (auth.uid() = owner_id);

CREATE POLICY "Users can insert own company profile"
  ON company_profile FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = owner_id);

CREATE POLICY "Users can update own company profile"
  ON company_profile FOR UPDATE
  TO authenticated
  USING (auth.uid() = owner_id)
  WITH CHECK (auth.uid() = owner_id);

CREATE POLICY "Users can delete own company profile"
  ON company_profile FOR DELETE
  TO authenticated
  USING (auth.uid() = owner_id);