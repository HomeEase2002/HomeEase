# 🚀 Quick Setup Instructions for HomeEase

Follow these steps to get HomeEase up and running on your local machine.

## Step 1: Install Dependencies

Open your terminal in the `homeease-app` directory and run:

```bash
npm install
```

This will install all required packages including Next.js, Supabase, and Google Gemini AI.

## Step 2: Set Up Supabase Database

### Create a Supabase Account
1. Go to [https://supabase.com](https://supabase.com)
2. Sign up for a free account
3. Create a new project (choose any name, password, and region)
4. Wait for the project to be provisioned (takes about 2 minutes)

### Create Database Tables
1. In your Supabase dashboard, click on "SQL Editor" in the left sidebar
2. Click "New Query"
3. Open the `DATABASE_SETUP.md` file in this project
4. Copy and paste the SQL commands for each table (inventory, recipes, shopping_list)
5. Run each SQL block by clicking "Run" or pressing Ctrl+Enter
6. Optionally, add the sample data provided in the same file

### Get Your Supabase Credentials
1. In Supabase dashboard, click "Settings" (gear icon) in the left sidebar
2. Click "API" under Project Settings
3. Copy the following:
   - **Project URL** (looks like: `https://xxxxx.supabase.co`)
   - **anon public key** (long string starting with `eyJ...`)

## Step 3: Get Google Gemini API Key

1. Go to [https://makersuite.google.com/app/apikey](https://makersuite.google.com/app/apikey)
2. Sign in with your Google account
3. Click "Create API Key"
4. Select "Create API key in new project" or choose an existing project
5. Copy the generated API key

## Step 4: Configure Environment Variables

1. In the `homeease-app` directory, you'll find a `.env.local` file
2. Open it and replace the placeholder values:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key_here
NEXT_PUBLIC_GEMINI_API_KEY=your_gemini_api_key_here
```

**Important:** Make sure to replace ALL three values with your actual credentials!

## Step 5: Run the Application

In your terminal, run:

```bash
npm run dev
```

You should see output like:
```
▲ Next.js 15.x.x
- Local:        http://localhost:3000
```

## Step 6: Open in Browser

Open your web browser and navigate to:
```
http://localhost:3000
```

You should see the HomeEase home page! 🎉

## Step 7: Test the Features

### Test Inventory
1. Click on "Inventory" card
2. Click "+ Add Item"
3. Add a test item (e.g., "Rice", 1000g, threshold 250g)
4. Try using the +/- buttons to adjust quantity

### Test Recipes
1. Click on "Recipes" card
2. Click "+ Add Recipe"
3. Add a test recipe with ingredients from your inventory
4. Try the "Can Make Now" filter
5. Click "💬 AI Assistant" to test the chatbot

### Test Shopping List
1. Click on "Shopping List" card
2. In Inventory, reduce an item below its threshold
3. Check if it appears in the shopping list automatically
4. Try marking items as completed

## 🎯 Verification Checklist

- [ ] All dependencies installed successfully
- [ ] Supabase project created
- [ ] All three database tables created (inventory, recipes, shopping_list)
- [ ] Environment variables configured in `.env.local`
- [ ] Application runs without errors on `npm run dev`
- [ ] Can add items to inventory
- [ ] Can add recipes
- [ ] Shopping list shows low-stock items
- [ ] AI chatbot responds (requires valid Gemini API key)

## 🐛 Common Issues

### "Cannot find module '@supabase/supabase-js'"
**Solution:** Run `npm install` again

### "Invalid API key" or database errors
**Solution:** Double-check your `.env.local` file has the correct credentials

### AI Chatbot not responding
**Solution:** Verify your Gemini API key is correct and you haven't exceeded the free tier quota

### Port 3000 already in use
**Solution:** Either:
- Stop the other application using port 3000
- Or run: `npm run dev -- -p 3001` to use port 3001

## 📚 Next Steps

Once everything is working:

1. Read the full `README.md` for detailed feature documentation
2. Customize the quantity options in inventory if needed
3. Add your own recipes and inventory items
4. Explore the AI chatbot for recipe suggestions
5. Consider deploying to Vercel or Netlify (see README.md)

## 🆘 Need Help?

If you encounter any issues:
1. Check the `README.md` troubleshooting section
2. Verify all environment variables are set correctly
3. Make sure all database tables are created in Supabase
4. Check the browser console for error messages

---

**Enjoy using HomeEase! 🏠✨**
