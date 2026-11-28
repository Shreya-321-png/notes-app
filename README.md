# Notes App (CRUD)

A full-stack notes app: Express.js API + MongoDB (Mongoose) + a plain HTML/CSS/JS frontend.

## API

| Method | Endpoint         | Description     |
|--------|------------------|-----------------|
| GET    | /api/notes       | Get all notes   |
| POST   | /api/notes       | Add a note      |
| PUT    | /api/notes/:id   | Update a note   |
| DELETE | /api/notes/:id   | Delete a note   |

## Run locally

1. `npm install`
2. Copy `.env.example` to `.env` and add your MongoDB Atlas connection string
3. `npm run dev` (or `npm start`)
4. Open http://localhost:3000
