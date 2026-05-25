# Database Setup Guide

This guide will help you set up the Supabase database for HomeEase.

## Prerequisites

1. Create a free account at [Supabase](https://supabase.com)
2. Create a new project in Supabase

## Database Tables

You need to create three tables in your Supabase project. Go to the SQL Editor in your Supabase dashboard and run the following SQL commands:

### 1. Inventory Table

```sql
CREATE TABLE inventory (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  quantity INTEGER NOT NULL DEFAULT 0,
  threshold INTEGER NOT NULL DEFAULT 250,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW())
);

-- Enable Row Level Security
ALTER TABLE inventory ENABLE ROW LEVEL SECURITY;

-- Create policy to allow all operations (for development)
CREATE POLICY "Allow all operations on inventory" ON inventory
  FOR ALL USING (true) WITH CHECK (true);

-- Create index for faster queries
CREATE INDEX idx_inventory_name ON inventory(name);
```

### 2. Recipes Table

```sql
CREATE TABLE recipes (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  ingredients TEXT[] NOT NULL,
  instructions TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW())
);

-- Enable Row Level Security
ALTER TABLE recipes ENABLE ROW LEVEL SECURITY;

-- Create policy to allow all operations (for development)
CREATE POLICY "Allow all operations on recipes" ON recipes
  FOR ALL USING (true) WITH CHECK (true);

-- Create index for faster queries
CREATE INDEX idx_recipes_name ON recipes(name);
```

### 3. Shopping List Table

```sql
CREATE TABLE shopping_list (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  item_name TEXT NOT NULL,
  completed BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW())
);

-- Enable Row Level Security
ALTER TABLE shopping_list ENABLE ROW LEVEL SECURITY;

-- Create policy to allow all operations (for development)
CREATE POLICY "Allow all operations on shopping_list" ON shopping_list
  FOR ALL USING (true) WITH CHECK (true);

-- Create index for faster queries
CREATE INDEX idx_shopping_list_completed ON shopping_list(completed);
```

## Optional: Add Sample Data

You can add some sample data to test the application:

```sql
-- Sample Inventory Items
INSERT INTO inventory (name, quantity, threshold) VALUES
  ('rice', 1000, 250),
  ('tomato', 500, 100),
  ('onion', 750, 150),
  ('oil', 1000, 200),
  ('salt', 500, 100);

-- Sample Recipes
INSERT INTO recipes (name, ingredients, instructions) VALUES
  ('Tomato Rice', ARRAY['rice', 'tomato', 'onion', 'oil', 'salt'], 
   '1. Heat oil in a pan\n2. Add chopped onions and sauté\n3. Add chopped tomatoes\n4. Add cooked rice and salt\n5. Mix well and serve hot'),
  ('Fried Rice', ARRAY['rice', 'onion', 'oil', 'salt'], 
   '1. Heat oil in a pan\n2. Add chopped onions\n3. Add cooked rice\n4. Add salt and mix well\n5. Serve hot');
```

## Get Your Supabase Credentials

1. Go to your Supabase project dashboard
2. Click on "Settings" (gear icon) in the left sidebar
3. Click on "API" under Project Settings
4. Copy the following:
   - **Project URL** (this is your `NEXT_PUBLIC_SUPABASE_URL`)
   - **anon/public key** (this is your `NEXT_PUBLIC_SUPABASE_ANON_KEY`)

5. Update your `.env.local` file with these credentials

## Verify Setup

After setting up the database:

1. Make sure all three tables are created
2. Verify that Row Level Security policies are enabled
3. Test by running the application and trying to add an inventory item

## Security Note

⚠️ **Important**: The policies above allow all operations for development purposes. For production, you should implement proper authentication and more restrictive Row Level Security policies based on user authentication.

## Troubleshooting

- **Error: relation does not exist**: Make sure you've run all the SQL commands in the correct order
- **Error: permission denied**: Check that Row Level Security policies are properly set up
- **Connection issues**: Verify your Supabase URL and anon key in `.env.local`
