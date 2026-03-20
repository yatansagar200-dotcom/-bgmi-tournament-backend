# Deployment TODO

## Local Test
- [ ] `npm install`
- [ ] `npm run build`
- [ ] `npm start` (test API)

## GitHub Repo
- [ ] `git init`
- [ ] Create repo `bgmi-tournament-backend` & `bgmi-tournament-frontend`
- [ ] Push backend
- [ ] Push frontend separately

## Backend Render
- [ ] New Web Service from GitHub
- [ ] Env: MONGO_URI = mongodb+srv://yatansagar200_db_user:9PuZINdpsC0CfTvP@staymatecluster.hmqggia.mongodb.net/bgmi_tournament
- [ ] Build: npm install && npm run build
- [ ] Start: node server/index.js

## Frontend Vercel
- [ ] New Project from GitHub frontend repo
- [ ] VITE_APP_API_URL = [RENDER_BACKEND_URL]/api

## Post-Deploy
- [ ] Update CORS in backend with Vercel URL
- [ ] Test wallet upload/tournament join

