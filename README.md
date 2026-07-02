# Personal Portfolio Website

A full-stack personal portfolio built with **React**, **Node.js/Express**, and **MongoDB** — meeting all requirements for the web development project assignment.

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React, React Router, Vite |
| Backend | Node.js, Express.js |
| Database | MongoDB (Mongoose) |
| Deployment | Vercel (frontend) + Render (backend) |

## Features

- **Home** — Hero section with call-to-action buttons
- **About** — Bio and skills showcase
- **Projects** — Dynamic project cards loaded from MongoDB via REST API
- **Contact** — Form that saves messages to the database
- **Full CRUD API** — Create, read, update, delete projects

## Project Structure

```
portfolio-website/
├── client/          # React frontend (Vite)
│   └── src/
│       ├── components/
│       ├── pages/
│       └── api.js
├── server/          # Express backend
│   ├── models/
│   ├── routes/
│   ├── index.js
│   └── seed.js
└── README.md
```

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18+)
- [MongoDB](https://www.mongodb.com/try/download/community) running locally, **or** a free [MongoDB Atlas](https://www.mongodb.com/atlas) cloud cluster

### 1. Install dependencies

```bash
# Backend
cd server
npm install

# Frontend
cd ../client
npm install
```

### 2. Configure environment

```bash
# In server/
cp .env.example .env

# In client/
cp .env.example .env
```

Edit `server/.env` with your MongoDB connection string:

```
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/portfolio
CLIENT_URL=http://localhost:5173
```

For MongoDB Atlas, replace `MONGODB_URI` with your Atlas connection string.

### 3. Seed the database

```bash
cd server
npm run seed
```

### 4. Run the app

Open two terminals:

```bash
# Terminal 1 — Backend
cd server
npm run dev

# Terminal 2 — Frontend
cd client
npm run dev
```

- Frontend: http://localhost:5173
- Backend API: http://localhost:5000/api/health

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/health` | Health check |
| GET | `/api/projects` | List all projects |
| GET | `/api/projects/:id` | Get one project |
| POST | `/api/projects` | Create a project |
| PUT | `/api/projects/:id` | Update a project |
| DELETE | `/api/projects/:id` | Delete a project |
| POST | `/api/contact` | Send a contact message |
| GET | `/api/contact` | List contact messages |

## Deployment

### Frontend (Vercel)

1. Push the repo to GitHub
2. Go to [vercel.com](https://vercel.com) and import the repo
3. Set root directory to `client`
4. Add environment variable: `VITE_API_URL=https://your-backend-url.onrender.com/api`
5. Deploy

### Backend (Render)

1. Go to [render.com](https://render.com) and create a new Web Service
2. Connect your GitHub repo, set root directory to `server`
3. Build command: `npm install`
4. Start command: `npm start`
5. Add environment variables:
   - `MONGODB_URI` — your MongoDB Atlas connection string
   - `CLIENT_URL` — your Vercel frontend URL

### Database (MongoDB Atlas)

1. Create a free cluster at [mongodb.com/atlas](https://www.mongodb.com/atlas)
2. Create a database user and get the connection string
3. Whitelist IP `0.0.0.0/0` for cloud access
4. Use the connection string in both local `.env` and Render env vars

## Customization

- Edit `client/src/pages/Home.jsx` — change your name and title
- Edit `client/src/pages/About.jsx` — update your bio and skills
- Add real projects via the API or by editing `server/seed.js`
- Replace placeholder GitHub/demo links with your actual project URLs

## License

MIT
