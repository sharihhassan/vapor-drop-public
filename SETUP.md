# VaporDrop - Setup Guide

Welcome to VaporDrop! This guide will help you set up the project step by step.

## 📋 Prerequisites Checklist

Before starting, make sure you have:

- [ ] Node.js 18 or higher installed
- [ ] pnpm package manager installed
- [ ] A Supabase account (free tier works great!)
- [ ] Git installed (for version control)

## 🎯 Step-by-Step Setup

### 1. Install Dependencies

```bash
pnpm install
```

This will install all required packages including Next.js, Supabase, Tailwind CSS, and more.

### 2. Create Your Supabase Project

1. Visit [supabase.com](https://supabase.com)
2. Click "New Project"
3. Choose your organization
4. Enter project name (e.g., "vapordrop")
5. Create a strong database password
6. Select a region close to you
7. Click "Create new project" and wait 1-2 minutes

### 3. Set Up Database

1. In Supabase dashboard, click **SQL Editor** in the left sidebar
2. Open the `database/schema.sql` file from this project
3. Copy the entire SQL code
4. Paste it into the Supabase SQL Editor
5. Click **Run** or press `Ctrl + Enter`

You should see success messages for:
- Table creation
- Index creation
- RLS policies
- Storage bucket creation

### 4. Get Your API Keys

1. In Supabase dashboard, go to **Settings** (gear icon)
2. Click **API** in the left menu
3. You'll see two important values:

   **Project URL:**
   ```
   https://xxxxxxxxxxxxx.supabase.co
   ```

   **anon public key:**
   ```
   eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
   ```

⚠️ **Important**: Copy the `anon public` key, NOT the `service_role` key!

### 5. Configure Environment Variables

1. Copy the example environment file:
   ```bash
   cp .env.example .env.local
   ```

2. Open `.env.local` in your text editor

3. Replace the placeholder values:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
   ```

### 6. Verify Storage Bucket

1. In Supabase dashboard, go to **Storage**
2. You should see a bucket named `temp-files`
3. If not, go back to SQL Editor and run the schema again

### 7. Start Development Server

```bash
pnpm dev
```

The app should now be running at [http://localhost:3000](http://localhost:3000)

## ✅ Testing Your Setup

1. Open [http://localhost:3000](http://localhost:3000)
2. Try uploading a small file (image or PDF works great)
3. You should get a shareable link
4. Click the link to test download/view functionality

## 🐛 Common Issues

### "Failed to upload file"

**Solution:**
- Verify your Supabase URL and anon key in `.env.local`
- Make sure you ran the `schema.sql` in Supabase
- Check that the `temp-files` bucket exists in Storage

### Port 3000 already in use

**Solution:**
```bash
pnpm dev -p 3001
```
This will run on port 3001 instead.

### "Cannot find module" errors

**Solution:**
```bash
rm -rf node_modules
pnpm install
```

### Hydration warnings in console

**Solution:** These are expected and handled - they're due to date formatting differences between server and client.

## 🚀 Ready to Deploy?

See the main README.md for deployment instructions to Vercel.

## 💡 Next Steps

- Customize the file size limit
- Change expiration time
- Modify the UI colors and branding
- Add more features!

## 🆘 Need Help?

- Check the main README.md for more details
- Visit [sharihhassan.com](https://sharihhassan.com)
- Open an issue on GitHub

---

**Happy coding! 🎉**
