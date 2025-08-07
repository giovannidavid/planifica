/*
  # Fix Users Table RLS Policies

  1. Security Updates
    - Add INSERT policy for new user registration
    - Update existing policies for better compatibility
    - Ensure authenticated users can create their profiles

  2. Policy Changes
    - Allow INSERT operations for authenticated users
    - Maintain existing SELECT and UPDATE policies
    - Use proper auth.uid() checks
*/

-- Drop existing policies to recreate them properly
DROP POLICY IF EXISTS "Users can read own data" ON users;
DROP POLICY IF EXISTS "Users can update own data" ON users;

-- Create comprehensive RLS policies for users table
CREATE POLICY "Users can insert own data"
  ON users
  FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = id);

CREATE POLICY "Users can read own data"
  ON users
  FOR SELECT
  TO authenticated
  USING (auth.uid() = id);

CREATE POLICY "Users can update own data"
  ON users
  FOR UPDATE
  TO authenticated
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);