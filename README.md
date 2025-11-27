# Store Rating Application

A full-stack web application for managing and rating stores with role-based access control.

## Tech Stack

- **Backend**: Express.js + TypeScript
- **Database**: PostgreSQL
- **Frontend**: React + TypeScript
- **Authentication**: JWT

## Features

### System Administrator
- Add stores, users, and admins
- View dashboard with statistics
- Manage users and stores
- Filter and sort listings

### Normal User
- Sign up and login
- View and search stores
- Submit and modify ratings
- Update password

### Store Owner
- View ratings for their store
- See average rating
- Update password

## Prerequisites

- Node.js (v16 or higher)
- PostgreSQL (v12 or higher)
- npm or yarn

## Installation

1. Clone the repository
2. Install all dependencies:
```bash
npm run install-all
```

3. Set up PostgreSQL database:
```sql
CREATE DATABASE store_rating_db;
```

4. Configure environment variables:

### Backend (.env in backend folder)
```
PORT=5000
DATABASE_URL=postgresql://username:password@localhost:5432/store_rating_db
JWT_SECRET=your_secret_key_here_change_in_production
NODE_ENV=development
```

### Frontend (.env in frontend folder)
```
REACT_APP_API_URL=http://localhost:5000/api
```

5. Run database migrations:
```bash
cd backend
npm run migrate
```

6. Seed initial admin user (optional):
```bash
npm run seed
```

## Running the Application

### Development Mode
```bash
npm run dev
```

This runs both backend (port 5000) and frontend (port 3000) concurrently.

### Production Build
```bash
npm run build
```

## Default Admin Credentials

- Email: admin@admin.com
- Password: Admin@123

## Database Schema

### Users Table
- id, name, email, password, address, role, createdAt, updatedAt

### Stores Table
- id, name, email, address, ownerId, createdAt, updatedAt

### Ratings Table
- id, userId, storeId, rating, createdAt, updatedAt

## API Endpoints

### Authentication
- POST /api/auth/login
- POST /api/auth/signup
- POST /api/auth/change-password

### Admin
- GET /api/admin/dashboard
- GET /api/admin/users
- POST /api/admin/users
- GET /api/admin/stores
- POST /api/admin/stores

### User
- GET /api/user/stores
- POST /api/user/ratings
- PUT /api/user/ratings/:id

### Store Owner
- GET /api/store-owner/dashboard
- GET /api/store-owner/ratings

## Deployment

### Backend Deployment (Heroku/Railway/Render)
1. Set environment variables
2. Deploy the backend folder
3. Run migrations

### Frontend Deployment (Vercel/Netlify)
1. Set REACT_APP_API_URL to your backend URL
2. Deploy the frontend folder

### Database (Railway/Supabase/ElephantSQL)
1. Create PostgreSQL instance
2. Update DATABASE_URL in backend .env

## Form Validations

- **Name**: 20-60 characters
- **Address**: Max 400 characters
- **Password**: 8-16 characters, at least one uppercase and one special character
- **Email**: Standard email format

## License

ISC

