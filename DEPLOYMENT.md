# Deployment Guide

This guide covers various deployment options for the Store Rating Application.

## Table of Contents

1. [Local Development with Docker](#local-development-with-docker)
2. [Deploy Backend (Railway/Render)](#deploy-backend)
3. [Deploy Frontend (Vercel/Netlify)](#deploy-frontend)
4. [Database Setup](#database-setup)
5. [Environment Variables](#environment-variables)

---

## Local Development with Docker

### Prerequisites
- Docker and Docker Compose installed

### Steps

1. Clone the repository:
```bash
git clone <your-repo-url>
cd store-rating-app
```

2. Start all services:
```bash
docker-compose up -d
```

3. Run database migrations:
```bash
docker-compose exec backend npm run migrate
```

4. Seed initial admin user:
```bash
docker-compose exec backend npm run seed
```

5. Access the application:
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000
   - Database: localhost:5432

6. Stop services:
```bash
docker-compose down
```

---

## Deploy Backend

### Option 1: Railway

1. Create account at [railway.app](https://railway.app)

2. Create new project > Deploy from GitHub

3. Add PostgreSQL database:
   - Click "New" > Database > PostgreSQL
   - Copy the `DATABASE_URL` connection string

4. Configure backend service:
   - Add your GitHub repository
   - Set root directory: `backend`
   - Add environment variables:
     ```
     PORT=5000
     DATABASE_URL=<your-postgres-url>
     JWT_SECRET=<generate-random-secret>
     NODE_ENV=production
     ```

5. Deploy and run migrations:
   - Railway will auto-deploy
   - Run migrations via Railway CLI or add to start script

6. Note your backend URL (e.g., `https://your-app.up.railway.app`)

### Option 2: Render

1. Create account at [render.com](https://render.com)

2. Create PostgreSQL database:
   - New > PostgreSQL
   - Note the Internal Database URL

3. Create Web Service:
   - New > Web Service
   - Connect your GitHub repository
   - Settings:
     - Root Directory: `backend`
     - Build Command: `npm install && npm run build`
     - Start Command: `npm start`
   - Environment Variables:
     ```
     PORT=5000
     DATABASE_URL=<your-postgres-internal-url>
     JWT_SECRET=<generate-random-secret>
     NODE_ENV=production
     ```

4. Deploy and run migrations:
   - Use Render Shell to run: `npm run migrate && npm run seed`

### Option 3: Heroku

1. Install Heroku CLI

2. Create app:
```bash
heroku create your-app-name
```

3. Add PostgreSQL:
```bash
heroku addons:create heroku-postgresql:mini
```

4. Set environment variables:
```bash
heroku config:set JWT_SECRET=your_secret_key
heroku config:set NODE_ENV=production
```

5. Deploy:
```bash
cd backend
git subtree push --prefix backend heroku main
```

6. Run migrations:
```bash
heroku run npm run migrate
heroku run npm run seed
```

---

## Deploy Frontend

### Option 1: Vercel (Recommended)

1. Create account at [vercel.com](https://vercel.com)

2. Import your repository

3. Configure project:
   - Framework Preset: Create React App
   - Root Directory: `frontend`
   - Build Command: `npm run build`
   - Output Directory: `build`

4. Add environment variable:
   ```
   REACT_APP_API_URL=https://your-backend-url.com/api
   ```

5. Deploy - Vercel will auto-deploy on push

### Option 2: Netlify

1. Create account at [netlify.com](https://netlify.com)

2. New site from Git > Choose repository

3. Build settings:
   - Base directory: `frontend`
   - Build command: `npm run build`
   - Publish directory: `frontend/build`

4. Environment variables:
   ```
   REACT_APP_API_URL=https://your-backend-url.com/api
   ```

5. Deploy

### Option 3: GitHub Pages

1. Update `package.json` in frontend:
```json
{
  "homepage": "https://yourusername.github.io/store-rating-app"
}
```

2. Install gh-pages:
```bash
cd frontend
npm install --save-dev gh-pages
```

3. Add deploy scripts to `package.json`:
```json
{
  "scripts": {
    "predeploy": "npm run build",
    "deploy": "gh-pages -d build"
  }
}
```

4. Deploy:
```bash
npm run deploy
```

---

## Database Setup

### Option 1: Railway PostgreSQL

1. Create PostgreSQL in Railway
2. Use provided `DATABASE_URL` in backend environment

### Option 2: Supabase

1. Create account at [supabase.com](https://supabase.com)
2. Create new project
3. Get connection string from Settings > Database
4. Use connection string as `DATABASE_URL`

### Option 3: ElephantSQL

1. Create account at [elephantsql.com](https://elephantsql.com)
2. Create new instance (free tier available)
3. Copy URL and use as `DATABASE_URL`

### Option 4: Render PostgreSQL

1. In Render dashboard, create PostgreSQL database
2. Use Internal Database URL for backend (same platform)
3. Use External Database URL for external connections

---

## Environment Variables

### Backend Environment Variables

Create `.env` file in `backend` directory:

```env
PORT=5000
DATABASE_URL=postgresql://username:password@host:5432/database
JWT_SECRET=your_very_secure_random_secret_key_here
NODE_ENV=production
```

**Important Security Notes:**
- Never commit `.env` files to git
- Use `.env.example` as template
- Generate strong random JWT_SECRET (use: `openssl rand -base64 32`)
- Use different secrets for development/production

### Frontend Environment Variables

Create `.env` file in `frontend` directory:

```env
REACT_APP_API_URL=https://your-backend-url.com/api
```

For production, set this in your deployment platform's environment variables.

---

## Post-Deployment Steps

1. **Run Database Migrations:**
   ```bash
   npm run migrate
   ```

2. **Seed Initial Admin:**
   ```bash
   npm run seed
   ```
   Default credentials:
   - Email: admin@admin.com
   - Password: Admin@123

3. **Test the Application:**
   - Login with admin credentials
   - Create test users and stores
   - Test all functionalities

4. **Update Admin Password:**
   - Login as admin
   - Change the default password immediately

5. **Monitor Logs:**
   - Check backend logs for errors
   - Monitor database connections
   - Set up error tracking (Sentry, LogRocket, etc.)

---

## Troubleshooting

### Database Connection Issues

1. Check `DATABASE_URL` format:
   ```
   postgresql://username:password@host:port/database
   ```

2. For SSL connections (production), ensure URL includes `?sslmode=require`

3. Check database is accessible from backend server

### CORS Issues

If frontend can't connect to backend:

1. Ensure backend CORS is configured correctly
2. Check `REACT_APP_API_URL` is correct
3. Verify backend URL is accessible

### Build Failures

**Backend:**
- Run `npm run build` locally to check TypeScript errors
- Ensure all dependencies are in `package.json`

**Frontend:**
- Check for linting errors
- Ensure `REACT_APP_API_URL` is set during build

### Migration Issues

If migrations fail:
- Check database permissions
- Verify database exists
- Run migrations manually via platform CLI

---

## Security Checklist

- [ ] Changed default admin password
- [ ] Set strong JWT_SECRET
- [ ] Database uses SSL in production
- [ ] CORS configured for specific origins only
- [ ] Environment variables not committed to git
- [ ] HTTPS enabled for both frontend and backend
- [ ] Rate limiting implemented (optional)
- [ ] Input validation on all forms

---

## Scaling Considerations

1. **Database:**
   - Upgrade to paid PostgreSQL plan for better performance
   - Add connection pooling (PgBouncer)
   - Regular backups

2. **Backend:**
   - Add caching (Redis)
   - Implement rate limiting
   - Use CDN for static assets

3. **Frontend:**
   - Enable CDN distribution
   - Optimize images
   - Code splitting

---

## Cost Estimates

### Free Tier (Hobby Projects)

- **Railway:** PostgreSQL (Free tier) + Backend (Free tier)
- **Vercel/Netlify:** Frontend (Free tier)
- **Total:** $0/month (with limitations)

### Production (Small Scale)

- **Railway:** PostgreSQL ($5) + Backend ($5)
- **Vercel/Netlify:** Frontend (Free or $20/month)
- **Total:** $10-30/month

### Production (Medium Scale)

- **Render/Railway:** PostgreSQL ($15) + Backend ($15-25)
- **Vercel Pro:** Frontend ($20)
- **Total:** $50-60/month

---

## Support

For issues or questions:
1. Check logs in your deployment platform
2. Review environment variables
3. Test API endpoints directly
4. Check database connections

---

## Quick Deploy Commands

```bash
# Local Docker deployment
docker-compose up -d
docker-compose exec backend npm run migrate
docker-compose exec backend npm run seed

# Install all dependencies
npm run install-all

# Development mode
npm run dev

# Production build
npm run build
```

---

Good luck with your deployment! 🚀

