# 🚀 Deployment Guide - Godzilla Gym

## Overview
This guide will help you deploy Godzilla Gym to production using Netlify for the frontend and Railway/Render for the backend.

---

## 📦 Prerequisites

- GitHub account
- Netlify account (free tier is fine)
- Railway or Render account (for backend)
- MongoDB Atlas account (or use mock data mode)

---

## 🎯 Deployment Steps

### Part 1: Deploy Frontend to Netlify

#### Step 1: Push to GitHub

1. **Initialize Git** (if not already done):
```bash
git init
git add .
git commit -m "Initial commit - Godzilla Gym"
```

2. **Create a new repository on GitHub**:
   - Go to https://github.com/new
   - Name: `godzilla-gym`
   - Don't initialize with README (we already have one)

3. **Push to GitHub**:
```bash
git remote add origin https://github.com/YOUR_USERNAME/godzilla-gym.git
git branch -M main
git push -u origin main
```

#### Step 2: Deploy to Netlify

1. **Go to Netlify**: https://app.netlify.com

2. **Click "Add new site" → "Import an existing project"**

3. **Connect to GitHub**:
   - Authorize Netlify to access your GitHub
   - Select the `godzilla-gym` repository

4. **Configure Build Settings**:
   - **Build command**: `npm run build`
   - **Publish directory**: `dist`
   - **Node version**: 18

5. **Add Environment Variables**:
   Click "Show advanced" → "New variable"
   
   Add these variables:
   ```
   VITE_FIREBASE_API_KEY=AIzaSyAGDQPFpnZDX-GKK6S5ifG8YRPjRjTRagI
   VITE_FIREBASE_AUTH_DOMAIN=chat-app-28ce9.firebaseapp.com
   VITE_FIREBASE_PROJECT_ID=chat-app-28ce9
   VITE_FIREBASE_STORAGE_BUCKET=chat-app-28ce9.firebasestorage.app
   VITE_FIREBASE_MESSAGING_SENDER_ID=873229265163
   VITE_FIREBASE_APP_ID=1:873229265163:web:23ee0deb6e3f636fe8da0e
   VITE_API_URL=https://your-backend-url.com
   ```
   
   **Note**: We'll update `VITE_API_URL` after deploying the backend

6. **Click "Deploy site"**

7. **Wait for deployment** (usually 2-3 minutes)

8. **Your site is live!** 🎉
   - You'll get a URL like: `https://random-name-123456.netlify.app`
   - You can customize this in Site settings → Domain management

---

### Part 2: Deploy Backend to Railway

#### Option A: Railway (Recommended)

1. **Go to Railway**: https://railway.app

2. **Sign up/Login** with GitHub

3. **Click "New Project"**

4. **Select "Deploy from GitHub repo"**
   - Choose your `godzilla-gym` repository

5. **Configure Service**:
   - Click on the service
   - Go to "Settings"
   - **Root Directory**: Leave empty (or set to `/`)
   - **Build Command**: `cd backend && npm install`
   - **Start Command**: `node backend/server.js`

6. **Add Environment Variables**:
   Go to "Variables" tab and add:
   ```
   MONGODB_URI=mongodb+srv://alienxv10:gym1233@gym.t2diedj.mongodb.net/?retryWrites=true&w=majority&appName=gym
   GEMINI_API_KEY=AIzaSyANFsElfVpKaesLQog98GAp05dk0wwD1qY
   PORT=5000
   EMAIL_USER=alienxv1.0@gmail.com
   EMAIL_PASS=gym00
   NODE_ENV=production
   ```

7. **Deploy**:
   - Railway will automatically deploy
   - You'll get a URL like: `https://your-app.up.railway.app`

8. **Copy the backend URL** for the next step

#### Option B: Render (Alternative)

1. **Go to Render**: https://render.com

2. **Sign up/Login**

3. **Click "New +" → "Web Service"**

4. **Connect GitHub** and select your repository

5. **Configure**:
   - **Name**: godzilla-gym-backend
   - **Root Directory**: `backend`
   - **Environment**: Node
   - **Build Command**: `npm install`
   - **Start Command**: `node server.js`
   - **Instance Type**: Free

6. **Add Environment Variables** (same as Railway)

7. **Click "Create Web Service"**

8. **Copy the backend URL**

---

### Part 3: Update Frontend with Backend URL

1. **Go back to Netlify**

2. **Site settings → Environment variables**

3. **Update `VITE_API_URL`**:
   ```
   VITE_API_URL=https://your-backend-url.railway.app
   ```
   (or your Render URL)

4. **Trigger a new deployment**:
   - Go to "Deploys" tab
   - Click "Trigger deploy" → "Clear cache and deploy site"

---

## 🔐 Security Notes

### Important: Update Firebase Settings

1. **Go to Firebase Console**: https://console.firebase.google.com

2. **Select your project** (chat-app-28ce9)

3. **Authentication → Settings → Authorized domains**
   - Add your Netlify domain: `your-site.netlify.app`

4. **This allows Firebase auth to work on your deployed site**

### MongoDB Atlas IP Whitelist

1. **Go to MongoDB Atlas**: https://cloud.mongodb.com

2. **Network Access → Add IP Address**
   - Click "Allow Access from Anywhere": `0.0.0.0/0`
   - Or add Railway/Render IP addresses specifically

---

## 🎨 Custom Domain (Optional)

### On Netlify:

1. **Go to Site settings → Domain management**

2. **Click "Add custom domain"**

3. **Enter your domain** (e.g., `godzillagym.com`)

4. **Follow DNS configuration instructions**

5. **Netlify provides free SSL certificate**

---

## ✅ Deployment Checklist

### Before Deploying:
- [x] Code pushed to GitHub
- [x] Environment variables ready
- [x] MongoDB Atlas configured
- [x] Firebase project set up

### Frontend (Netlify):
- [ ] Repository connected
- [ ] Build settings configured
- [ ] Environment variables added
- [ ] Site deployed successfully
- [ ] Custom domain configured (optional)

### Backend (Railway/Render):
- [ ] Service created
- [ ] Environment variables added
- [ ] Backend deployed successfully
- [ ] Backend URL copied

### Final Steps:
- [ ] Backend URL added to frontend env vars
- [ ] Frontend redeployed
- [ ] Firebase authorized domains updated
- [ ] MongoDB IP whitelist updated
- [ ] Test login/signup
- [ ] Test all features

---

## 🧪 Testing Your Deployment

### 1. Test Frontend
Visit your Netlify URL and check:
- [ ] Site loads correctly
- [ ] 3D background renders
- [ ] Navigation works
- [ ] Responsive design works

### 2. Test Authentication
- [ ] Sign up with email/password
- [ ] Login works
- [ ] Google sign-in works
- [ ] Role selection works

### 3. Test Features
- [ ] Dashboard loads
- [ ] AI Plans generation works
- [ ] Chat interface loads
- [ ] Attendance tracking works
- [ ] Booking system works

### 4. Test API Connection
- [ ] Check browser console for errors
- [ ] Verify API calls succeed
- [ ] Check Network tab in DevTools

---

## 🐛 Troubleshooting

### Frontend Issues

**Problem**: Site shows blank page
- **Solution**: Check browser console for errors
- Check if environment variables are set correctly
- Verify build completed successfully

**Problem**: Firebase auth not working
- **Solution**: Add Netlify domain to Firebase authorized domains

**Problem**: API calls failing
- **Solution**: Check `VITE_API_URL` is correct
- Verify backend is running
- Check CORS settings in backend

### Backend Issues

**Problem**: Backend won't start
- **Solution**: Check environment variables
- Verify MongoDB connection string
- Check logs in Railway/Render dashboard

**Problem**: MongoDB connection failed
- **Solution**: Check IP whitelist in MongoDB Atlas
- Verify connection string is correct
- Backend will use mock data mode as fallback

**Problem**: 500 errors
- **Solution**: Check backend logs
- Verify all environment variables are set
- Check if MongoDB is accessible

---

## 📊 Monitoring

### Netlify
- **Deploys**: View deployment history and logs
- **Functions**: Monitor serverless function usage
- **Analytics**: Track site traffic (paid feature)

### Railway/Render
- **Logs**: Real-time application logs
- **Metrics**: CPU, memory, network usage
- **Deployments**: View deployment history

### MongoDB Atlas
- **Metrics**: Database performance
- **Alerts**: Set up alerts for issues
- **Backup**: Automatic backups available

---

## 💰 Cost Estimate

### Free Tier (Recommended for Testing)

**Netlify**:
- ✅ 100GB bandwidth/month
- ✅ 300 build minutes/month
- ✅ Free SSL
- Cost: **$0/month**

**Railway**:
- ✅ $5 free credit/month
- ✅ Enough for small projects
- Cost: **$0-5/month**

**Render** (Alternative):
- ✅ 750 hours/month free
- ✅ Sleeps after 15 min inactivity
- Cost: **$0/month**

**MongoDB Atlas**:
- ✅ 512MB storage
- ✅ Shared cluster
- Cost: **$0/month**

**Total**: **$0-5/month** for full deployment! 🎉

---

## 🚀 Continuous Deployment

Once set up, your deployment is automatic:

1. **Push code to GitHub**
```bash
git add .
git commit -m "Update feature"
git push
```

2. **Netlify auto-deploys** frontend (2-3 minutes)

3. **Railway/Render auto-deploys** backend (3-5 minutes)

4. **Your site is updated!** ✅

---

## 📝 Environment Variables Reference

### Frontend (.env)
```env
VITE_FIREBASE_API_KEY=your_firebase_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
VITE_API_URL=https://your-backend-url.com
```

### Backend (backend/.env)
```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/dbname
GEMINI_API_KEY=your_gemini_api_key
PORT=5000
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_app_password
NODE_ENV=production
```

---

## 🎉 Success!

Once deployed, your Godzilla Gym will be:
- ✅ Live on the internet
- ✅ Accessible from anywhere
- ✅ Auto-deploying on code changes
- ✅ Running on free tier
- ✅ Secure with HTTPS
- ✅ Scalable and fast

---

## 📞 Support

If you encounter issues:
1. Check the troubleshooting section above
2. Review deployment logs in Netlify/Railway
3. Check browser console for frontend errors
4. Verify all environment variables are set

---

**Ready to deploy? Let's make Godzilla Gym live! 🦖💪**
