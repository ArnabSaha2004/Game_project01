# 🎮 Gamer Hunt - SNU Gaming League

A complete full-stack web application for identifying regular gamers to recruit for e-sports tournaments. Built with React, TypeScript, Node.js, Express, and MongoDB.

## 📊 Project Overview

The Gaming Club needs to identify regular gamers to recruit for e-sports tournaments. This tool predicts if a student is a regular gamer based on their gaming preferences and habits.

### Target Variable
- **Regular Gamer**: `gaming_days_per_week > 3`

### Key Features
- `game_genre_top1` - Favorite game genre
- `gaming_platform_top1` - Primary gaming platform
- `esports_viewing` - Esports viewing habits
- `gaming_days_per_week` - Frequency of gaming

### Impact
🏆 **Builds stronger e-sports teams** by identifying dedicated gamers

## ✨ Features

### Frontend
- 🎯 **Smart Prediction Model** - Rule-based classifier that analyzes gaming patterns
- 📝 **Easy Input Form** - Simple form to collect student gaming data
- 📊 **Detailed Analysis** - Shows prediction confidence and reasoning
- 🏆 **E-Sports Recommendation** - Identifies candidates suitable for tournament recruitment
- 📱 **Responsive Design** - Works on desktop and mobile devices
- 🎨 **Modern UI** - Beautiful, polished interface
- 📈 **Analytics Dashboard** - View statistics and trends
- 📋 **Prediction History** - View and manage all predictions
- 🔐 **Authentication** - User login and registration

### Backend
- 🚀 **RESTful API** - Complete CRUD operations
- 🔒 **JWT Authentication** - Secure user authentication
- 💾 **MongoDB Integration** - Persistent data storage
- 📊 **Analytics Endpoints** - Statistics and trends
- ✅ **Input Validation** - Data validation and error handling
- 👥 **User Management** - Role-based access control

## 🛠️ Tech Stack

### Frontend
- **React 18** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **React Router** - Client-side routing
- **Custom ML Model** - Rule-based prediction algorithm

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM
- **JWT** - Authentication
- **TypeScript** - Type safety

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ and npm
- MongoDB (local installation or MongoDB Atlas account)

### Installation

#### 1. Clone the Repository

```bash
git clone <repository-url>
cd game
```

#### 2. Install Frontend Dependencies

```bash
npm install
```

#### 3. Install Backend Dependencies

```bash
cd server
npm install
cd ..
```

#### 4. Set Up Environment Variables

**Frontend** - Create `.env` file in root:
```env
VITE_API_URL=http://localhost:5000/api
```

**Backend** - Create `server/.env` file:
```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/gamer-hunt
JWT_SECRET=your-super-secret-jwt-key-change-in-production
```

#### 5. Start MongoDB

Make sure MongoDB is running on your system. If using MongoDB Atlas, update the `MONGODB_URI` in `server/.env`.

#### 6. Run the Application

**Terminal 1 - Backend:**
```bash
cd server
npm run dev
```

**Terminal 2 - Frontend:**
```bash
npm run dev
```

The frontend will be available at `http://localhost:5173`
The backend API will be available at `http://localhost:5000`

## 📖 How to Use

### 1. Register/Login
- Click "Login" in the navbar
- Register a new account or login with existing credentials

### 2. Make Predictions
- Fill in the student's gaming information
- Click "Predict Gamer Status"
- View the prediction result with confidence score and reasoning
- Predictions are automatically saved to the database

### 3. View History
- Navigate to "History" in the navbar (requires login)
- View all previous predictions
- Filter by regular gamer status, e-sports recommendation, or search by name
- Delete predictions if needed

### 4. View Analytics
- Navigate to "Analytics" in the navbar (requires login)
- View overall statistics
- See genre, platform, and esports viewing distributions
- View trends over time

## 🧠 Prediction Model

The prediction model uses a weighted scoring system:

- **Gaming Days Per Week** (40% weight) - Most important factor
- **Game Genre** (25% weight) - Competitive genres score higher
- **Gaming Platform** (20% weight) - Dedicated platforms (PC, Steam) score higher
- **Esports Viewing** (15% weight) - Regular viewers score higher

### Genre Weights
- High (0.7-0.95): MOBA, FPS, Battle Royale, Action, MMORPG, Fighting
- Medium (0.5-0.7): RPG, Strategy, Racing, Sports, Adventure
- Low (0.2-0.4): Casual, Puzzle, Indie

### Platform Weights
- High (0.7-0.9): PC, Steam, Epic Games, PlayStation, Xbox
- Medium (0.5-0.7): Nintendo Switch
- Low (0.3): Mobile

## 📁 Project Structure

```
game/
├── src/
│   ├── components/
│   │   ├── GamerHunt.tsx      # Main prediction interface
│   │   ├── Login.tsx          # Authentication
│   │   ├── History.tsx        # Prediction history
│   │   ├── Analytics.tsx      # Analytics dashboard
│   │   └── Navbar.tsx         # Navigation
│   ├── context/
│   │   └── AuthContext.tsx    # Authentication context
│   ├── services/
│   │   └── api.ts             # API service layer
│   ├── ml/
│   │   └── GamerPredictor.ts  # Prediction model
│   ├── App.tsx                # Main app component
│   └── main.tsx               # Entry point
├── server/
│   ├── src/
│   │   ├── models/            # MongoDB models
│   │   ├── routes/           # API routes
│   │   ├── middleware/        # Auth middleware
│   │   └── server.ts          # Server entry point
│   ├── package.json
│   └── tsconfig.json
├── package.json
├── vite.config.ts
└── README.md
```

## 📝 Scripts

### Frontend
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

### Backend
- `npm run dev` - Start development server (with hot reload)
- `npm run build` - Build TypeScript
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## 🔌 API Endpoints

### Authentication
- `POST /api/users/register` - Register new user
- `POST /api/users/login` - Login user
- `GET /api/users/me` - Get current user (protected)

### Predictions
- `POST /api/predictions` - Create prediction
- `GET /api/predictions` - Get all predictions (protected, paginated)
- `GET /api/predictions/:id` - Get single prediction (protected)
- `PUT /api/predictions/:id` - Update prediction (protected)
- `DELETE /api/predictions/:id` - Delete prediction (protected)
- `GET /api/predictions/stats/overview` - Get statistics (protected)

### Analytics
- `GET /api/analytics/dashboard` - Dashboard data (protected)
- `GET /api/analytics/trends?days=30` - Trends over time (protected)

## 🐳 Docker

### Backend
```bash
cd server
docker build -t gamer-hunt-backend .
docker run -p 5000:5000 --env-file .env gamer-hunt-backend
```

## 🌐 Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🔮 Future Enhancements

- Integration with actual ML model (TensorFlow.js, scikit-learn export)
- Batch prediction for multiple students
- Export results to CSV/Excel
- Email notifications
- Advanced analytics with charts
- Real-time updates
- Admin dashboard for user management

## 📄 License

This project is open source and available for personal and educational use.

## 🤝 Contributing

Feel free to fork this project and submit pull requests for improvements!

## 📧 Contact

For questions or suggestions regarding the SNU Gaming League recruitment tool, please contact the Gaming Club.

---

**Built for SNU Gaming League** 🎮🏆
