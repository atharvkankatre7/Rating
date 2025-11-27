# Setup Guide

Complete step-by-step guide to set up the Store Rating Application locally.

## Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v16 or higher) - [Download](https://nodejs.org/)
- **PostgreSQL** (v12 or higher) - [Download](https://www.postgresql.org/download/)
- **npm** or **yarn** - Comes with Node.js
- **Git** - [Download](https://git-scm.com/)

## Step 1: Clone the Repository

```bash
git clone <your-repository-url>
cd store-rating-app
```

## Step 2: Database Setup

### Option A: Using PostgreSQL Locally

1. **Start PostgreSQL service:**

   **Windows:**
   - Open Services and start PostgreSQL

   **Mac:**
   ```bash
   brew services start postgresql
   ```

   **Linux:**
   ```bash
   sudo systemctl start postgresql
   ```

2. **Create database:**

   ```bash
   # Login to PostgreSQL
   psql -U postgres

   # Create database
   CREATE DATABASE store_rating_db;

   # Exit PostgreSQL
   \q
   ```

3. **Note your connection details:**
   - Host: localhost
   - Port: 5432
   - Username: postgres
   - Password: (your postgres password)
   - Database: store_rating_db

### Option B: Using Docker

```bash
docker run --name store_rating_db \
  -e POSTGRES_DB=store_rating_db \
  -e POSTGRES_USER=postgres \
  -e POSTGRES_PASSWORD=postgres \
  -p 5432:5432 \
  -d postgres:15-alpine
```

## Step 3: Backend Setup

1. **Navigate to backend directory:**
   ```bash
   cd backend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Create environment file:**
   ```bash
   cp .env.example .env
   ```

4. **Update `.env` file with your settings:**
   ```env
   PORT=5000
   DATABASE_URL=postgresql://postgres:postgres@localhost:5432/store_rating_db
   JWT_SECRET=your_secret_key_change_this_in_production
   NODE_ENV=development
   ```

   **Important:** Change `JWT_SECRET` to a secure random string!
   Generate one using: `openssl rand -base64 32`

5. **Run database migrations:**
   ```bash
   npm run migrate
   ```

   You should see:
   ```
   🔄 Running database migrations...
   ✅ All migrations completed successfully!
   ```

6. **Seed initial admin user:**
   ```bash
   npm run seed
   ```

   You should see:
   ```
   🌱 Seeding database...
   ✅ Seed data inserted successfully!

   📝 Default Admin Credentials:
      Email: admin@admin.com
      Password: Admin@123
   ```

7. **Start backend server:**
   ```bash
   npm run dev
   ```

   You should see:
   ```
   🚀 Server is running on port 5000
   📍 Environment: development
   ✅ Database connected successfully
   ```

## Step 4: Frontend Setup

1. **Open a new terminal and navigate to frontend directory:**
   ```bash
   cd frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Create environment file:**
   ```bash
   cp .env.example .env
   ```

4. **Update `.env` file:**
   ```env
   REACT_APP_API_URL=http://localhost:5000/api
   ```

5. **Start frontend development server:**
   ```bash
   npm start
   ```

   The application should automatically open in your browser at:
   ```
   http://localhost:3000
   ```

## Step 5: Test the Application

1. **Login as Admin:**
   - Email: `admin@admin.com`
   - Password: `Admin@123`

2. **Test Admin Features:**
   - View dashboard statistics
   - Create new users (all roles)
   - Create new stores
   - View and filter users/stores

3. **Create a Normal User:**
   - Logout from admin
   - Click "Sign up here"
   - Fill in the form (remember: name must be 20-60 chars)
   - Login with new user credentials

4. **Test User Features:**
   - View stores list
   - Submit ratings for stores
   - Update ratings
   - Change password

5. **Test Store Owner:**
   - Login as admin
   - Create a user with "Store Owner" role
   - Logout and login as store owner
   - View store dashboard
   - See ratings from users

## Troubleshooting

### Backend won't start

**Error: "Database connection failed"**
- Check PostgreSQL is running: `pg_isready` or `psql -U postgres`
- Verify DATABASE_URL in `.env` is correct
- Ensure database `store_rating_db` exists

**Error: "Port 5000 already in use"**
- Change PORT in `.env` to another port (e.g., 5001)
- Or kill the process using port 5000

### Frontend won't start

**Error: "Port 3000 already in use"**
- Kill the process or React will prompt to use another port
- Press Y to use alternative port

**Error: "Cannot connect to backend"**
- Ensure backend is running on port 5000
- Check REACT_APP_API_URL in frontend `.env`
- Check browser console for CORS errors

### Database Migration Errors

**Error: "relation already exists"**
- Database tables already created
- This is safe to ignore if tables exist

**Error: "password authentication failed"**
- Check PostgreSQL username and password in DATABASE_URL
- Update credentials in `.env` file

### Module Not Found Errors

- Delete `node_modules` folder
- Delete `package-lock.json`
- Run `npm install` again

## Alternative Setup: Using Docker Compose

If you have Docker installed, you can run everything with one command:

```bash
# From project root
docker-compose up -d

# Run migrations
docker-compose exec backend npm run migrate

# Seed admin user
docker-compose exec backend npm run seed
```

Access:
- Frontend: http://localhost:3000
- Backend: http://localhost:5000
- Database: localhost:5432

Stop everything:
```bash
docker-compose down
```

## Project Structure

```
store-rating-app/
├── backend/                 # Express + TypeScript backend
│   ├── src/
│   │   ├── config/         # Database configuration
│   │   ├── controllers/    # Request handlers
│   │   ├── database/       # Migrations and seeds
│   │   ├── middleware/     # Auth and validation
│   │   ├── models/         # Database models
│   │   ├── routes/         # API routes
│   │   └── server.ts       # Entry point
│   ├── .env                # Environment variables
│   └── package.json
│
├── frontend/               # React frontend
│   ├── public/
│   ├── src/
│   │   ├── components/    # Reusable components
│   │   ├── context/       # Auth context
│   │   ├── pages/         # Page components
│   │   ├── utils/         # Utilities and API
│   │   ├── App.js         # Main app component
│   │   └── index.js       # Entry point
│   ├── .env               # Environment variables
│   └── package.json
│
├── docker-compose.yml      # Docker setup
├── README.md              # Main documentation
├── SETUP.md              # This file
└── DEPLOYMENT.md         # Deployment guide
```

## Next Steps

1. **Change Admin Password:**
   - Login as admin
   - This is important for security!

2. **Explore Features:**
   - Create test users and stores
   - Submit ratings as a user
   - View ratings as store owner

3. **Customize:**
   - Modify styling in `frontend/src/index.css`
   - Add new features as needed

4. **Deploy:**
   - See `DEPLOYMENT.md` for deployment instructions
   - Test locally before deploying

## Useful Commands

```bash
# Backend
npm run dev          # Start development server
npm run build        # Build TypeScript
npm start           # Start production server
npm run migrate     # Run migrations
npm run seed        # Seed database

# Frontend
npm start           # Start development server
npm run build       # Build for production
npm test            # Run tests

# Both (from root)
npm run install-all # Install all dependencies
npm run dev         # Run both backend and frontend
```

## Getting Help

If you encounter issues:

1. Check this guide thoroughly
2. Review error messages carefully
3. Check logs in terminal
4. Ensure all prerequisites are installed
5. Verify environment variables

## Development Tips

1. **Keep both terminals open:**
   - One for backend
   - One for frontend

2. **Check browser console:**
   - For frontend errors and network requests

3. **Check terminal logs:**
   - For backend errors and API calls

4. **Use Postman/Insomnia:**
   - Test API endpoints directly
   - Backend URL: http://localhost:5000/api

5. **Database GUI:**
   - Use pgAdmin or DBeaver
   - Connect to view/modify data directly

## Success! 🎉

If everything is working:
- Backend running on port 5000
- Frontend running on port 3000
- Database connected
- You can login and use the app

You're ready to develop and deploy!

