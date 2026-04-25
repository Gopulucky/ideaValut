# 💡 IdeaVault

> Your Personal Idea Intelligence System

Log one idea a day. Challenge it with Anti-Gravity. Track your thinking over time.

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React + Tailwind CSS (Vite) |
| Backend | Node.js + Express |
| Database | MySQL |
| AI Friend | Anti-Gravity (Claude) — used manually |

## Quick Start

### 1. Database Setup
```bash
mysql -u root -p < schema.sql
```

### 2. Configure Environment
Edit `.env` with your MySQL credentials:
```
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=ideavault
DB_PORT=3306
PORT=5000
```

### 3. Start Backend
```bash
cd server
npm install
npm run dev
```

### 4. Start Frontend
```bash
cd client
npm install
npm run dev
```

### 5. Open App
Visit `http://localhost:5173`

## API Routes

| Method | Route | Purpose |
|---|---|---|
| GET | `/api/ideas` | Fetch all ideas |
| POST | `/api/ideas` | Create new idea |
| PUT | `/api/ideas/:id` | Update idea |
| DELETE | `/api/ideas/:id` | Delete idea |
| GET | `/api/ideas/stats` | Get stats |

## The Loop

1. Log your idea in IdeaVault
2. Open Claude → start Anti-Gravity session
3. Paste your idea → answer 4-5 sharp questions
4. Get a 2-line summary → paste it back into notes
5. Repeat daily

---

*Author: Hardik | Stack: React · Express · MySQL*
