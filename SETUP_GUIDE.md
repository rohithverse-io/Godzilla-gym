# 🚀 Godzilla Gym Setup Guide

Complete step-by-step guide to set up and run the Godzilla Gym Management System - a next-generation AI-powered gym management platform with role-based authentication, real-time chat, calendar booking, and attendance tracking.

## 📋 Prerequisites Checklist

Before starting, ensure you have:
- [ ] Node.js 18+ installed ([Download](https://nodejs.org/))
- [ ] Git installed
- [ ] Code editor (VS Code recommended)
- [ ] Terminal/Command Prompt access
- [ ] Modern web browser (Chrome, Firefox, Edge, Safari)

## 🎯 What You'll Need

### Required API Keys & Services:
1. **Firebase** (Free) - Authentication & user management
2. **MongoDB Atlas** (Free tier available) - Database
3. **Google Gemini API** (Free tier available) - AI workout/diet plan generation

### Optional:
4. **Gmail App Password** - For contact form email notifications (can skip for testing)

## 🔧 Step 1: Firebase Setup

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Add Project" and create a new project
3. Enable Authentication:
   - Go to Authentication → Sign-in method
   - Enable "Email/Password"
   - Enable "Google" sign-in
4. Get your Firebase config:
   - Go to Project Settings → General
   - Scroll to "Your apps" → Web app
   - Copy the configuration values

## 🗄️ Step 2: MongoDB Atlas Setup

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free account and cluster
3. Create a database user:
   - Database Access → Add New Database User
   - Set username and password
4. Whitelist your IP:
   - Network Access → Add IP Address
   - Add `0.0.0.0/0` for development (allow all)
5. Get connection string:
   - Clusters → Connect → Connect your application
   - Copy the connection string
   - Replace `<password>` with your database password

## 🤖 Step 3: Google Gemini API Setup

1. Go to [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Sign in with your Google account
3. Click "Create API Key"
4. Copy the API key

## 📧 Step 4: Email Setup (Optional)

For contact form emails:
1. Use a Gmail account
2. Enable 2-factor authentication
3. Generate an App Password:
   - Google Account → Security → 2-Step Verification
   - App passwords → Select app: Mail, Select device: Other
   - Copy the 16-character password

## 💻 Step 5: Project Setup

### Clone and Install

```bash
# Navigate to the project directory
cd c:/Users/rohit/Downloads/godzilla-gym

# Install frontend dependencies
npm install

# Install backend dependencies
cd backend
npm install
cd ..
```

### Configure Environment Variables

1. **Frontend Environment** - Create `.env` in root:

```env
VITE_FIREBASE_API_KEY=AIzaSyXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
VITE_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your-project-id
VITE_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=123456789012
VITE_FIREBASE_APP_ID=1:123456789012:web:abcdef123456
VITE_API_URL=http://localhost:5000
```

2. **Backend Environment** - Create `backend/.env`:

```env
MONGODB_URI=mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/godzilla-gym?retryWrites=true&w=majority
GEMINI_API_KEY=AIzaSyXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
PORT=5000
EMAIL_USER=your.email@gmail.com
EMAIL_PASS=abcd efgh ijkl mnop
NODE_ENV=development
```

## 🎯 Step 6: Run the Application

### Option 1: Run Both Servers Separately

**Terminal 1 - Frontend:**
```bash
npm run dev
```

**Terminal 2 - Backend:**
```bash
npm run server
```

### Option 2: Run Concurrently (if configured)

```bash
npm run dev:all
```

## 🌐 Step 7: Access the Application

1. Open your browser
2. Navigate to `http://localhost:3000`
3. You should see the Godzilla Gym landing page with animated preloader

## ✅ Step 8: Verify Setup

### Test Authentication
1. Click "Join Now" or "Login"
2. Try signing up with email/password
3. Try signing in with Google

### Test AI Features
1. Sign in to your account
2. Navigate to "AI Plans"
3. Fill out the form and generate a plan
4. Verify the plan is generated (may use mock data if Gemini API isn't configured)

### Test Dashboard
1. After signing in, go to Dashboard
2. Verify all components load
3. Check that charts and metrics display

## 🐛 Troubleshooting

### Frontend won't start
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Backend connection errors
- Check MongoDB connection string is correct
- Verify IP is whitelisted in MongoDB Atlas
- Ensure `.env` file is in `backend/` directory

### Firebase authentication errors
- Verify all Firebase config values are correct
- Check that authentication methods are enabled in Firebase Console
- Ensure domain is authorized in Firebase settings

### Gemini API errors
- Verify API key is valid
- Check API quota hasn't been exceeded
- App will use mock data as fallback if API fails

### Port already in use
```bash
# Change port in backend/.env
PORT=5001

# Update frontend .env
VITE_API_URL=http://localhost:5001
```

## 📦 Building for Production

### Frontend Build
```bash
npm run build
```
Output will be in `dist/` directory

### Backend Production
```bash
cd backend
NODE_ENV=production node server.js
```

## 🚀 Deployment

### Deploy Frontend to Vercel
1. Push code to GitHub
2. Import project in [Vercel](https://vercel.com)
3. Add environment variables
4. Deploy

### Deploy Backend to Render
1. Create account on [Render](https://render.com)
2. New Web Service → Connect repository
3. Build command: `cd backend && npm install`
4. Start command: `node backend/server.js`
5. Add environment variables
6. Deploy

### Update Frontend API URL
After backend deployment, update frontend `.env`:
```env
VITE_API_URL=https://your-backend.onrender.com
```

## 📚 Additional Resources

- [React Documentation](https://react.dev/)
- [Firebase Documentation](https://firebase.google.com/docs)
- [MongoDB Documentation](https://docs.mongodb.com/)
- [Gemini API Documentation](https://ai.google.dev/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Framer Motion Documentation](https://www.framer.com/motion/)

## 🆘 Getting Help

If you encounter issues:
1. Check the troubleshooting section above
2. Review error messages in browser console and terminal
3. Verify all environment variables are set correctly
4. Check that all services (Firebase, MongoDB, Gemini) are properly configured

## 🎉 Success!

If everything is working:
- ✅ Frontend loads at localhost:3000
- ✅ Backend API responds at localhost:5000
- ✅ Authentication works
- ✅ AI plan generation works
- ✅ Dashboard displays data

You're ready to start using Godzilla Gym! 💪
