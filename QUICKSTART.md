# Quick Start Guide

Get the Store Rating Application running in 5 minutes!

## Prerequisites

- Node.js (v16+)
- PostgreSQL (v12+)

## Installation Steps

### 1. Clone and Install

```bash
# Clone the repository
git clone <your-repo-url>
cd store-rating-app

# Install all dependencies
npm run install-all
```

### 2. Setup Database

```bash
# Create PostgreSQL database
psql -U postgres
CREATE DATABASE store_rating_db;
\q
```

### 3. Configure Backend

```bash
# Navigate to backend
cd backend

# Create .env file
cat > .env << EOF
PORT=5000
DATABASE_URL=postgresql://postgres:YOUR_PASSWORD@localhost:5432/store_rating_db
JWT_SECRET=$(openssl rand -base64 32)
NODE_ENV=development
EOF

# Run migrations
npm run migrate

# Seed admin user
npm run seed
```

### 4. Configure Frontend

```bash
# Navigate to frontend
cd ../frontend

# Create .env file
cat > .env << EOF
REACT_APP_API_URL=http://localhost:5000/api
EOF
```

### 5. Start Application

```bash
# From project root
npm run dev
```

Visit: http://localhost:3000

## Default Credentials

**Admin:**
- Email: `admin@admin.com`
- Password: `Admin@123`

⚠️ **Change this password immediately after first login!**

## Test User Creation

1. Logout from admin
2. Click "Sign up here"
3. Create account with:
   - Name: 20-60 characters
   - Valid email
   - Password: 8-16 chars, 1 uppercase, 1 special char
   - Address: Max 400 characters

## Docker Alternative

```bash
# Start all services
docker-compose up -d

# Run migrations
docker-compose exec backend npm run migrate

# Seed admin
docker-compose exec backend npm run seed
```

Access at: http://localhost:3000

## Troubleshooting

**Backend won't start:**
- Check PostgreSQL is running
- Verify DATABASE_URL in backend/.env

**Frontend won't connect:**
- Ensure backend is running on port 5000
- Check REACT_APP_API_URL in frontend/.env

**Database errors:**
- Verify database exists: `psql -U postgres -l`
- Check credentials in DATABASE_URL

## What's Next?

- 📖 Read [SETUP.md](SETUP.md) for detailed setup
- 🚀 Read [DEPLOYMENT.md](DEPLOYMENT.md) for deployment
- 📝 Read [README.md](README.md) for full documentation

## Features Overview

### Admin
- Dashboard with stats
- User management (create, view, delete)
- Store management (create, view, delete)
- Filtering and sorting

### User
- Browse stores
- Search stores by name/address
- Submit ratings (1-5 stars)
- Modify ratings
- Change password

### Store Owner
- View store dashboard
- See average rating
- View all user ratings
- Change password

## Support

Having issues? Check:
1. All services are running
2. Environment variables are correct
3. Database is accessible
4. Check terminal logs for errors

---

Happy coding! 🎉

