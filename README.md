# shortit 🔗
 
A URL shortener REST API built with Node.js, Express, TypeScript, and MongoDB. Paste a long URL, get a short one back, and track how many times it gets clicked.
 
## Tech Stack
 
- **Runtime** — Node.js
- **Framework** — Express
- **Language** — TypeScript (strict mode)
- **Database** — MongoDB via Mongoose
- **Validation** — Zod
- **ID Generation** — nanoid
 
## Features
 
- Shorten any valid URL
- Automatic redirect on visiting the short URL
- Click tracking — every visit increments the counter
- Input validation with Zod — invalid URLs are rejected with a clear error
- Strict TypeScript throughout
 
## Getting Started
 
```bash
# 1. Clone the repo
git clone git@github.com:ankit-16/shortit.git
cd shortit
 
# 2. Install dependencies
npm install
 
# 3. Create a .env file
cp .env.example .env
# Fill in your MONGO_URI from MongoDB Atlas
 
# 4. Start the dev server
npm run dev
```
 
Server runs on `http://localhost:3000`

 
## API Endpoints
 
### Shorten a URL
 
```
POST /api/shorten
```
 
**Request body:**
```json
{
  "url": "https://www.google.com"
}
```
 
**Response:**
```json
{
  "shortUrl": "http://localhost:3000/abc1234"
}
```
 
**Validation error:**
```json
{
  "error": "Invalid URL"
}
```
 
---
 
### Redirect to original URL
 
```
GET /:shortCode
```
 
Redirects to the original URL with a `301` status. Increments the click counter on every visit.
 
---
 
### Get stats for a short URL
 
```
GET /api/stats/:shortCode
```
 
**Response:**
```json
{
  "originalUrl": "https://www.google.com",
  "shortCode": "abc1234",
  "clicks": 42,
  "createdAt": "2026-03-29T10:00:00.000Z"
}
```
 
**Not found:**
```json
{
  "error": "Not found"
}
```
 
## Project Structure
 
```
src/
├── index.ts          # App entry point, DB connection, server start
├── models/
│   └── Url.ts        # Mongoose schema
└── routes/
    ├── shorten.ts    # POST /api/shorten
    ├── redirect.ts   # GET /:shortCode
    └── stats.ts      # GET /api/stats/:shortCode
```
 
## Scripts
 
```bash
npm run dev      # Start dev server with nodemon + ts-node
npm run build    # Compile TypeScript to /dist
npm start        # Run compiled production build
```

# Thanks Claude