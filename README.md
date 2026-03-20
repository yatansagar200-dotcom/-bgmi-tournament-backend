# BGMI Tournament Platform 🚀

## Features
- Live BGMI tournaments with wallet system
- UPI deposits with screenshot verification
- Admin dashboard for tournament management
- User profile & wallet balance
- Responsive React frontend + Express/MongoDB backend

## Tech Stack
```
Frontend: React 19 + Vite + TailwindCSS + React Router
Backend: Express 5 (ES modules) + Mongoose + Multer
Database: MongoDB (Atlas)
Deployment: Render (backend) + Vercel (frontend)
```

## Local Setup
```bash
# Install & build
npm install
npm run build

# Start server (create .env first)
npm start
```
Frontend runs at `http://localhost:5000` (SPA mode), API at `/api/*`

## Environment Variables (.env)
```bash
MONGO_URI=mongodb+srv://user:pass@cluster.mongodb.net/dbname
PORT=5000
ADMIN_UPI=your_upi_id
ADMIN_UPI_NAME=Your Name
# Optional Cloudinary for image uploads
CLOUDINARY_CLOUD_NAME=...
```

## Deployment

### Backend (Render)
1. Push to GitHub `bgmi-tournament-backend`
2. New → Web Service → Connect repo
3. **Build**: `npm install && npm run build`
4. **Start**: `node server/index.js`
5. Env: MONGO_URI from Atlas

### Frontend (Vercel)
1. Push to GitHub `bgmi-tournament-frontend` (or same monorepo)
2. New Project → Import repo
3. Env: `VITE_APP_API_URL=https://your-render-backend.onrender.com/api`
4. Deploy!

## Production URLs
Update CORS origins & axios baseURL after deploy.

## Todo
See [TODO.md](TODO.md)
