# Gamer Hunt Backend API

Backend server for Gamer Hunt - SNU Gaming League recruitment tool.

## Features

- RESTful API with Express.js
- MongoDB database integration
- JWT authentication
- User management (Admin, Recruiter, Viewer roles)
- Prediction CRUD operations
- Analytics and statistics endpoints
- Input validation
- Error handling

## Tech Stack

- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM
- **TypeScript** - Type safety
- **JWT** - Authentication
- **bcryptjs** - Password hashing

## Getting Started

### Prerequisites

- Node.js 18+
- MongoDB (local or cloud instance)
- npm or yarn

### Installation

1. Navigate to the server directory:
```bash
cd server
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file (copy from `.env.example`):
```bash
cp .env.example .env
```

4. Update `.env` with your configuration:
```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/gamer-hunt
JWT_SECRET=your-super-secret-jwt-key-change-in-production
```

### Running the Server

**Development mode:**
```bash
npm run dev
```

**Production mode:**
```bash
npm run build
npm start
```

The server will run on `http://localhost:5000`

## API Endpoints

### Authentication

- `POST /api/users/register` - Register a new user
- `POST /api/users/login` - Login user
- `GET /api/users/me` - Get current user (protected)
- `GET /api/users` - Get all users (admin only)

### Predictions

- `POST /api/predictions` - Create a new prediction
- `GET /api/predictions` - Get all predictions (protected, with pagination)
- `GET /api/predictions/:id` - Get a single prediction (protected)
- `PUT /api/predictions/:id` - Update a prediction (protected)
- `DELETE /api/predictions/:id` - Delete a prediction (protected)
- `GET /api/predictions/stats/overview` - Get prediction statistics (protected)

### Analytics

- `GET /api/analytics/dashboard` - Get dashboard analytics (protected)
- `GET /api/analytics/trends?days=30` - Get trends over time (protected)

### Health Check

- `GET /api/health` - Server health check

## Authentication

Most endpoints require authentication. Include the JWT token in the Authorization header:

```
Authorization: Bearer <token>
```

## Database Models

### User
- email (unique)
- password (hashed)
- name
- role (admin, recruiter, viewer)

### Prediction
- studentName
- studentId (optional)
- gameGenreTop1
- gamingPlatformTop1
- esportsViewing
- gamingDaysPerWeek
- gamingHoursPerWeek (optional)
- isRegularGamer
- confidence
- recommendedForEsports
- reasoning
- createdBy
- createdAt
- updatedAt

## Docker

Build and run with Docker:

```bash
docker build -t gamer-hunt-backend .
docker run -p 5000:5000 --env-file .env gamer-hunt-backend
```

## Environment Variables

- `PORT` - Server port (default: 5000)
- `NODE_ENV` - Environment (development/production)
- `MONGODB_URI` - MongoDB connection string
- `JWT_SECRET` - Secret key for JWT tokens

## License

MIT

