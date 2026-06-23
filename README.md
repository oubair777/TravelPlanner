# AI Travel Planner

AI Travel Planner is a full-stack web application that allows users to create, manage, and view travel plans securely.

## Features

### Authentication
- User Registration
- User Login
- JWT Authentication
- Protected Routes

### Trip Management
- Create Trip
- View All Trips
- View Single Trip
- Delete Trip
- User-specific Trips

### Database
- MongoDB Atlas
- Mongoose ODM

### Frontend
- Next.js 15+
- React
- Tailwind CSS
- Axios

### Backend
- Node.js
- Express.js
- JWT Authentication
- REST APIs

### AI Features (Gemini)
- AI-generated travel itinerary
- Budget suggestions
- Travel recommendations

## Installation

### Clone Repository

git clone <repository-url>
cd ai-travel-planner


### Backend

cd backend
npm install
npm run dev


### Frontend

cd ..
npm install
npm run dev

## Environment Variables

Backend `.env`

PORT=5000

MONGO_URI=your_mongodb_connection_string

JWT_SECRET=your_secret_key

GEMINI_API_KEY=your_gemini_api_key


## API Endpoints

### Auth

POST /api/auth/register

POST /api/auth/login

### Trips

GET /api/trips

GET /api/trips/:id

POST /api/trips

PUT /api/trips/:id

DELETE /api/trips/:id


## Tech Stack

Frontend:
- Next.js
- React
- Tailwind CSS

Backend:
- Node.js
- Express.js

Database:
- MongoDB Atlas

Authentication:
- JWT

AI:
- Google Gemini


## Author

Mohammad Oubair Shareef