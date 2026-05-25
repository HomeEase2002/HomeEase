# 🏠 HomeEase - Smart Kitchen Management System

HomeEase is a comprehensive kitchen management application built with Next.js that helps you track your inventory, discover recipes based on available ingredients, and maintain a smart shopping list.

## ✨ Features

### 📦 Inventory Management
- Track all your kitchen items with precise quantity controls
- Set custom low-stock thresholds for each item
- Easy quantity updates with dropdown selection (250g, 500g, 750g, 1kg, etc.)
- Quick +/- buttons to adjust quantities
- Visual indicators for low-stock items
- Automatic addition to shopping list when items fall below threshold

### 📖 Recipe Management
- Add and manage your favorite recipes
- Browse all recipes or filter by "Can Make Now" based on your inventory
- AI-powered recipe suggestions using Google Gemini
- Automatic ingredient availability checking
- One-click addition of missing ingredients to shopping list
- Detailed instructions for each recipe

### 🛒 Smart Shopping List
- Automatic addition of low-stock items
- Add missing recipe ingredients with one click
- Mark items as completed
- Clear completed items in bulk
- Manual item addition for custom needs

### 🤖 AI Assistant
- Integrated Gemini AI chatbot for recipe suggestions
- Get personalized recommendations based on your current inventory
- Ask for cooking ideas and get instant responses

## 🚀 Getting Started

### Prerequisites

- Node.js 20.x or higher
- npm or yarn
- A Supabase account (free tier works great!)
- A Google Gemini API key (free tier available)

### Installation

1. **Clone or navigate to the project directory:**
   ```bash
   cd homeease-app
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Set up environment variables:**
   
   Create a `.env.local` file in the root directory with the following:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_url_here
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key_here
   NEXT_PUBLIC_GEMINI_API_KEY=your_gemini_api_key_here
   ```

4. **Set up the database:**
   
   Follow the instructions in `DATABASE_SETUP.md` to create the required tables in Supabase.

5. **Run the development server:**
   ```bash
   npm run dev
   ```

6. **Open your browser:**
   
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🔑 Getting API Keys

### Supabase Setup

1. Go to [supabase.com](https://supabase.com) and create a free account
2. Create a new project
3. Go to Settings → API
4. Copy your Project URL and anon/public key
5. Follow the `DATABASE_SETUP.md` guide to create the required tables

### Google Gemini API Key

1. Go to [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Sign in with your Google account
3. Click "Create API Key"
4. Copy the generated API key
5. Add it to your `.env.local` file

## 📁 Project Structure

```
homeease-app/
├── app/
│   ├── page.js              # Home page
│   ├── inventory/
│   │   └── page.js          # Inventory management page
│   ├── recipes/
│   │   └── page.js          # Recipes page with AI chatbot
│   └── shopping/
│       └── page.js          # Shopping list page
├── lib/
│   ├── supabase.js          # Supabase client configuration
│   └── gemini.js            # Gemini AI integration
├── .env.local               # Environment variables (create this)
├── DATABASE_SETUP.md        # Database setup instructions
└── README.md                # This file
```

## 🎯 How to Use

### Managing Inventory

1. Navigate to the **Inventory** page
2. Click **"+ Add Item"** to add a new kitchen item
3. Enter the item name, select quantity, and set a threshold
4. Use the +/- buttons or dropdown to update quantities
5. Items below threshold will automatically appear in the shopping list

### Finding Recipes

1. Navigate to the **Recipes** page
2. Click **"+ Add Recipe"** to add your own recipes
3. Use **"Can Make Now"** filter to see recipes you can make with current inventory
4. Click **"💬 AI Assistant"** to get AI-powered recipe suggestions
5. For recipes you can't make, click **"Add Missing Items to Shopping List"**

### Shopping List

1. Navigate to the **Shopping List** page
2. Low-stock items automatically appear here
3. Check off items as you purchase them
4. Click **"Clear Completed"** to remove completed items
5. Add custom items with the **"+ Add Item"** button

## 🛠️ Technology Stack

- **Framework:** Next.js 15 (App Router)
- **Language:** JavaScript
- **Styling:** Tailwind CSS
- **Database:** Supabase (PostgreSQL)
- **AI:** Google Gemini API
- **Deployment Ready:** Vercel, Netlify, or any Node.js hosting

## 📝 Database Schema

### Inventory Table
- `id` (UUID, Primary Key)
- `name` (Text)
- `quantity` (Integer)
- `threshold` (Integer)
- `created_at` (Timestamp)
- `updated_at` (Timestamp)

### Recipes Table
- `id` (UUID, Primary Key)
- `name` (Text)
- `ingredients` (Text Array)
- `instructions` (Text)
- `created_at` (Timestamp)
- `updated_at` (Timestamp)

### Shopping List Table
- `id` (UUID, Primary Key)
- `item_name` (Text)
- `completed` (Boolean)
- `created_at` (Timestamp)
- `updated_at` (Timestamp)

## 🚀 Deployment

### Deploy to Vercel

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import your repository
4. Add environment variables in Vercel dashboard
5. Deploy!

### Deploy to Netlify

1. Push your code to GitHub
2. Go to [netlify.com](https://netlify.com)
3. Import your repository
4. Add environment variables in Netlify dashboard
5. Deploy!

## 🔒 Security Notes

- The current database setup uses permissive Row Level Security policies for development
- For production, implement proper authentication and user-specific policies
- Never commit your `.env.local` file to version control
- Keep your API keys secure and rotate them regularly

## 🐛 Troubleshooting

### Database Connection Issues
- Verify your Supabase URL and anon key in `.env.local`
- Check that all tables are created in Supabase
- Ensure Row Level Security policies are properly configured

### AI Chatbot Not Working
- Verify your Gemini API key is correct
- Check your API quota hasn't been exceeded
- Ensure you have internet connectivity

### Build Errors
- Delete `node_modules` and `.next` folders
- Run `npm install` again
- Clear npm cache: `npm cache clean --force`

## 📄 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

## 👨‍💻 Author

Built with ❤️ for smart kitchen management

## 🙏 Acknowledgments

- Next.js team for the amazing framework
- Supabase for the backend infrastructure
- Google for the Gemini AI API
- Tailwind CSS for the styling utilities

---

**Happy Cooking! 🍳**
