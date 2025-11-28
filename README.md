# VaporDrop 💧

> A modern, serverless file-sharing application built with Next.js 15 and Supabase.

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](https://opensource.org/licenses/MIT)
[![Next.js](https://img.shields.io/badge/Next.js-15-black)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue)](https://www.typescriptlang.org/)

**Created by:** [Sharih Hassan](https://sharihhassan.com) | **Free & Open Source**

---

## ✨ Features

- 🚀 **Instant file sharing** with intuitive drag & drop interface
- 🔒 **Secure by default** with Supabase Row Level Security (RLS)
- ⏰ **Auto-expiration** - Files automatically expire after 7 days
- 📊 **Download tracking** - Monitor how many times files are accessed
- 👁️ **View & Download** - Preview files in browser or download directly
- 🎨 **Beautiful UI** - Modern design with Shadcn UI components
- 📱 **Fully responsive** - Works seamlessly on all devices
- 🌙 **Dark mode support** - Easy on the eyes
- ⚡ **Lightning fast** - Powered by Next.js 15 App Router
- 🔗 **Shareable links** - Simple 6-character URLs

## 🎯 Use Cases

- Quick file sharing without email attachments
- Temporary file hosting for collaborations
- Simple file distribution for small teams
- Screenshot and image sharing
- Document previewing and downloading

## 🛠 Tech Stack

- **Framework**: [Next.js 15](https://nextjs.org/) (App Router, TypeScript)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) + [Shadcn UI](https://ui.shadcn.com/)
- **Backend**: [Supabase](https://supabase.com/) (Database, Storage)
- **File Upload**: [react-dropzone](https://react-dropzone.js.org/)
- **Deployment**: [Vercel](https://vercel.com/)
- **Icons**: [Lucide Icons](https://lucide.dev/)

---

## 🚀 Quick Start

### Prerequisites

Before you begin, ensure you have:
- **Node.js 18+** installed ([Download](https://nodejs.org/))
- **pnpm** package manager ([Install](https://pnpm.io/installation))
- A **Supabase account** ([Sign up free](https://supabase.com))

### Step 1: Clone the Repository

```bash
git clone https://github.com/sharihhassan/vapor-drop.git
cd vapor-drop
```

### Step 2: Install Dependencies

```bash
pnpm install
```

### Step 3: Set Up Supabase

#### 3.1 Create a Supabase Project

1. Go to [supabase.com](https://supabase.com) and sign in
2. Click **"New Project"**
3. Fill in your project details and create it

#### 3.2 Run the Database Schema

1. In your Supabase dashboard, go to **SQL Editor**
2. Copy the entire SQL from `database/schema.sql` in this project
3. Paste it into the SQL Editor and click **Run**

This will create:
- ✅ The `files` table with proper schema
- ✅ Row Level Security (RLS) policies
- ✅ The `temp-files` storage bucket
- ✅ Storage access policies

#### 3.3 Get Your API Credentials

1. In Supabase dashboard, go to **Settings** → **API**
2. Copy these two values:
   - **Project URL** (looks like: `https://xxxxx.supabase.co`)
   - **anon public** key (the long JWT token starting with `eyJ...`)

⚠️ **IMPORTANT**: Use the `anon public` key, NOT the `service_role` key!

### Step 4: Configure Environment Variables

**This is a critical step - the app won't work without it!**

1. Copy `.env.example` to `.env.local`:

```bash
cp .env.example .env.local
# On Windows PowerShell:
# Copy-Item .env.example .env.local
```

2. Open `.env.local` and replace the placeholder values with your actual Supabase credentials:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-actual-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.your-actual-key-here
```

⚠️ **Common mistakes to avoid:**
- ❌ Don't leave placeholder values like `your_supabase_project_url_here`
- ❌ Don't use the service_role key (keep it secret!)
- ❌ Don't commit `.env.local` to git (it's in .gitignore)
- ✅ Make sure the file is named `.env.local` (not `.env.local.txt`)

### Step 5: Run the Development Server

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser. You should see the VaporDrop homepage! 🎉

---

## 📁 Project Structure

```
vapor-drop/
├── app/
│   ├── [slug]/                 # Dynamic download pages
│   │   ├── page.tsx           # Server component (data fetching)
│   │   └── DownloadClient.tsx # Client component (UI interactions)
│   ├── api/
│   │   └── upload/
│   │       └── route.ts       # File upload API endpoint
│   ├── layout.tsx             # Root layout with metadata
│   ├── not-found.tsx          # Custom 404 page
│   ├── page.tsx               # Homepage
│   └── globals.css            # Global styles
├── components/
│   ├── ui/                    # Shadcn UI components
│   │   ├── button.tsx
│   │   └── card.tsx
│   └── FileUpload.tsx         # Drag & drop upload component
├── database/
│   └── schema.sql             # Supabase database schema & RLS
├── lib/
│   ├── supabase.ts           # Supabase client initialization
│   └── utils.ts              # Utility functions
└── public/                    # Static assets
```

---

## 🔧 How It Works

### Upload Flow

1. **User drops a file** (max 50MB) into the drag & drop zone
2. **File is uploaded** to Supabase Storage in the `temp-files` bucket
3. **Random slug generated** - A unique 6-character alphanumeric ID
4. **Metadata saved** to the `files` table in Supabase
5. **Shareable link created** - User gets a URL like `https://yourapp.com/aBc123`

### Download Flow

1. **User visits** `/[slug]` route with the file ID
2. **Server fetches** file metadata and checks if it's expired
3. **If valid**, shows download page with file info
4. **User can**:
   - **View**: Opens file in a new browser tab (great for images, PDFs)
   - **Download**: Forces file download to their device
5. **Download count** increments automatically
6. **If expired or not found**, shows custom 404 page

### Security Features

- ✅ **Row Level Security (RLS)** enabled on all tables
- ✅ **Anonymous uploads** allowed for ease of use
- ✅ **Public reads** only with valid slug and non-expired files
- ✅ **Signed URLs** for secure, temporary file access
- ✅ **Automatic expiration** after 7 days
- ✅ **No authentication required** - keeps it simple

---

## ⚙️ Configuration Options

### Change File Size Limit

Edit these files to modify the 50MB limit:

**`components/FileUpload.tsx`** (line 54):
```typescript
maxSize: 50 * 1024 * 1024, // Change 50 to your desired MB
```

**`app/api/upload/route.ts`** (line 25):
```typescript
const maxSize = 50 * 1024 * 1024; // Change 50 to your desired MB
```

### Change Expiration Time

**`app/api/upload/route.ts`** (line 59):
```typescript
expiresAt.setDate(expiresAt.getDate() + 7); // Change 7 to your desired days
```

### Change Slug Length

**`app/api/upload/route.ts`** (line 7):
```typescript
for (let i = 0; i < 6; i++) { // Change 6 to your desired length
```

---

## 🚢 Deployment

### Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com) and sign in
3. Click **"New Project"** → Import your repository
4. Add environment variables:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
5. Click **Deploy**

Vercel automatically detects Next.js and configures everything. Your app will be live in minutes! 🚀

### Environment Variables for Production

Make sure to add these in your Vercel project settings:

```
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key_here
```

---

## 🐛 Troubleshooting

### "Unexpected token '<', "<!DOCTYPE "... is not valid JSON"

**This is the most common error!** It means Supabase is returning an HTML error page instead of JSON.

**Solutions:**
1. ✅ Make sure you created `.env.local` file (copy from `.env.example`)
2. ✅ Verify your `NEXT_PUBLIC_SUPABASE_URL` is correct (from Supabase Settings → API)
3. ✅ Verify your `NEXT_PUBLIC_SUPABASE_ANON_KEY` is correct and is the **anon** key, not service_role
4. ✅ Restart the dev server after changing environment variables
5. ✅ Check that you ran the `database/schema.sql` in Supabase SQL Editor
6. ✅ Verify the `temp-files` bucket exists in Supabase Storage

### "Missing Supabase credentials" error

**Solution:**
- You haven't set up the `.env.local` file
- Follow Step 4 in the Quick Start section above

### Upload fails with "Failed to upload file"

**Solutions:**
- ✅ Check that you ran the `database/schema.sql` in Supabase
- ✅ Verify the `temp-files` bucket exists in Supabase Storage
- ✅ Go to Supabase Storage → Click the bucket → Check if RLS policies are enabled
- ✅ Confirm your environment variables are correct and server is restarted

### Files don't download

**Solutions:**
- ✅ Check RLS policies in Supabase (they should match `database/schema.sql`)
- ✅ Verify the file hasn't expired (7 days default)
- ✅ Check browser console for errors

### Port 3000 already in use

**Solution:**
```bash
pnpm dev -p 3001
# This will run on port 3001 instead
```

### Hydration errors in console

**Solution:** 
- These warnings are normal and handled in the code
- They occur due to date formatting differences between server and client
- The app still works correctly

### "Cannot find module" errors

**Solution:**
```bash
rm -rf node_modules
pnpm install
# On Windows: Remove-Item node_modules -Recurse -Force ; pnpm install
```

---

## 📚 Learn More

### Technologies Used

- [Next.js Documentation](https://nextjs.org/docs) - Learn about Next.js features
- [Supabase Documentation](https://supabase.com/docs) - Learn about Supabase
- [Shadcn UI](https://ui.shadcn.com/) - Learn about the UI components
- [Tailwind CSS](https://tailwindcss.com/docs) - Learn about utility-first CSS
- [React Dropzone](https://react-dropzone.js.org/) - Learn about file uploads

---

## 🤝 Contributing

Contributions are welcome! Feel free to:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 👨‍💻 Author

**Sharih Hassan**

- Website: [sharihhassan.com](https://sharihhassan.com)
- GitHub: [@sharihhassan](https://github.com/sharihhassan)

---

## 💖 Support

If you find this project helpful, please consider:

- ⭐ Starring the repository
- 🐛 Reporting bugs
- 💡 Suggesting new features
- 📢 Sharing with others

---

## 🙏 Acknowledgments

- Built with ❤️ using Next.js and Supabase
- UI components from Shadcn UI
- Icons from Lucide Icons

---

**Made with ❤️ by [Sharih Hassan](https://sharihhassan.com)**

*Free and open source for everyone to use and learn from!*
