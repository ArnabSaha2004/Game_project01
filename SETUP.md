# Quick Setup Guide

## Prerequisites

1. **Node.js 18+** - [Download](https://nodejs.org/)
2. **MongoDB** - [Download](https://www.mongodb.com/try/download/community) or use [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) (free)

## Step-by-Step Setup

### 1. Install Dependencies

**Frontend:**
```bash
npm install
```

**Backend:**
```bash
cd server
npm install
cd ..
```

### 2. Configure MongoDB

**Option A: Local MongoDB**
- Install MongoDB locally
- Start MongoDB service
- Use connection string: `mongodb://localhost:27017/gamer-hunt`

**Option B: MongoDB Atlas (Cloud)**
- Create free account at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
- Create a cluster
- Get connection string
- Replace `<password>` with your password

### 3. Create Environment Files

**Frontend `.env` (root directory):**
```env
VITE_API_URL=http://localhost:5000/api
```

**Backend `server/.env`:**
```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/gamer-hunt
# OR for MongoDB Atlas:
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/gamer-hunt

JWT_SECRET=your-super-secret-jwt-key-change-in-production
```

### 4. Start the Application

**Terminal 1 - Start Backend:**
```bash
cd server
npm run dev
```

You should see:
```
✅ Connected to MongoDB
🚀 Server running on http://localhost:5000
```

**Terminal 2 - Start Frontend:**
```bash
npm run dev
```

You should see:
```
  VITE v5.x.x  ready in xxx ms

  ➜  Local:   http://localhost:5173/
```

### 5. Access the Application

- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:5000/api

### 6. Create Your First Account

1. Click "Login" in the navbar
2. Switch to "Register" tab
3. Enter:
   - Name: Your name
   - Email: your@email.com
   - Password: (at least 6 characters)
4. Click "Register"

### 7. Make Your First Prediction

1. Fill in student information:
   - Student Name: Required
   - Game Genre: Select from dropdown
   - Gaming Platform: Select from dropdown
   - Esports Viewing: Select frequency
   - Gaming Days Per Week: 0-7
2. Click "Predict Gamer Status"
3. View the prediction result

### 8. Explore Features

- **History**: View all predictions (requires login)
- **Analytics**: View statistics and trends (requires login)

## Troubleshooting

### MongoDB Connection Error

**Problem**: `❌ MongoDB connection error`

**Solutions**:
1. Make sure MongoDB is running (if local)
2. Check MongoDB connection string in `server/.env`
3. For MongoDB Atlas, ensure IP whitelist includes `0.0.0.0/0` (or your IP)

### Port Already in Use

**Problem**: `Port 5000 is already in use`

**Solution**: Change `PORT` in `server/.env` to another port (e.g., 5001)

### Frontend Can't Connect to Backend

**Problem**: API calls failing

**Solutions**:
1. Make sure backend is running
2. Check `VITE_API_URL` in `.env` matches backend URL
3. Restart frontend dev server after changing `.env`

### CORS Errors

**Problem**: CORS policy errors in browser console

**Solution**: Backend CORS is already configured. Make sure backend is running and URL is correct.

## Production Build

### Frontend
```bash
npm run build
npm run preview
```

### Backend
```bash
cd server
npm run build
npm start
```

## Docker (Optional)

### Backend Only
```bash
cd server
docker build -t gamer-hunt-backend .
docker run -p 5000:5000 --env-file .env gamer-hunt-backend
```

## Need Help?

- Check the main [README.md](README.md) for detailed documentation
- Review API endpoints in `server/README.md`
- Check browser console and terminal for error messages

