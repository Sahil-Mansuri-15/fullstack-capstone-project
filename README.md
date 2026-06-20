# GiftLink — IBM Full Stack Capstone

A full-stack MERN app where people give away household items instead of throwing
them out, and others browse, search, and claim what they need.

```
fullstack-capstone-project/
├── backend/            Node.js + Express + MongoDB (native driver) + JWT auth
├── sentiment/           Sentiment-analysis microservice (uses the `natural` package)
├── frontend/            React (Vite) — Navbar, MainPage, RegisterPage, LoginPage, DetailsPage, SearchPage
├── docker-compose.yml   Runs all three services together
├── .github/workflows/   CI/CD pipeline (GitHub Actions)
├── user-story.md        Task 1 — story template
└── user-stories-for-github-issues.md   8 ready-made stories for Task 2
```

## 1. Local setup

```bash
# backend
cd backend
cp .env.example .env        # fill in MONGO_URL + JWT_SECRET
npm install
npm start                   # runs on http://localhost:3060

# sentiment (separate terminal)
cd sentiment
npm install
npm start                   # runs on http://localhost:3070

# frontend (separate terminal)
cd frontend
cp .env.example .env        # defaults already point at localhost
npm install
npm run dev                 # runs on http://localhost:5173
```

You need a MongoDB Atlas cluster (free tier is enough). Get the connection
string from Atlas → Connect → "Drivers", and put it in `backend/.env` as
`MONGO_URL`.

## 2. Seed the database — Task 3

Preferred: use the `mongoimport` CLI (install via MongoDB Database Tools if you
don't have it).

```bash
mongoimport --uri "<your MONGO_URL>" --collection=gifts --file=backend/util/import-data/gifts.json --jsonArray
```

Expected output looks like this — copy it into a file named exactly `inserted_items`:

```
connected to: <your cluster>
16 document(s) imported successfully. 0 document(s) failed to import.
```

No `mongoimport` installed? Use the fallback script instead:

```bash
cd backend
node util/import-data/import.js
```

## 3. Run with Docker

```bash
cp .env.example .env        # fill in MONGO_URL + JWT_SECRET (root-level, read by docker-compose)
docker compose up --build
```

This builds and starts backend (3060), sentiment (3070), and frontend (8080).

## 4. Deploy — Task 12

Any host works (Render, Railway, IBM Code Engine). Render is the simplest:
1. Push this repo to GitHub.
2. Render → New Web Service → point at `backend/` → set `MONGO_URL` and
   `JWT_SECRET` env vars → deploy.
3. Render → New Web Service → point at `sentiment/` → deploy.
4. Render → New Static Site (or Web Service) → point at `frontend/` → set
   `VITE_BACKEND_URL` and `VITE_SENTIMENT_URL` to the two URLs above → deploy.
5. Once live, screenshot the home page with the deployment URL visible in the
   address bar — it already shows the "GiftLink" title, the tagline, and a
   **Get Started** button. Save it as `deployed_landingpage.png`.

## 5. Task-by-task checklist

| Task | What it needs | Where it is |
|---|---|---|
| 1 | `user-story.md` URL | `user-story.md` |
| 2 | `userstories.png` | Create 8 GitHub Issues from `user-stories-for-github-issues.md`, label each, screenshot the Issues list |
| 3 | `inserted_items` text | Run the `mongoimport` command above, paste its output |
| 4 | `db.js` URL | `backend/db.js` (`await client.connect()`) |
| 5 | `giftRoutes.js` URL | `backend/routes/giftRoutes.js` (`connectToDatabase()`, `/api/gifts`, `/api/gifts/:id`) |
| 6 | `searchRoutes.js` URL | `backend/routes/searchRoutes.js` (category filter) |
| 7 | `app.js` URL | `backend/app.js` (`/api/search` route) |
| 8 | `sentiment/index.js` URL | `sentiment/index.js` (`require('natural')`) |
| 9 | `RegisterPage.js` URL | `frontend/src/components/RegisterPage/RegisterPage.js` |
| 10 | `LoginPage.js` URL | `frontend/src/components/LoginPage/LoginPage.js` |
| 11 | `authRoutes.js` URL | `backend/routes/authRoutes.js` (`findOne` in `/login`) |
| 12 | `deployed_landingpage.png` | Deploy, then screenshot (see §4) |
| 13–17 | cURL command + output | Run the commands in §6 below against your deployed/local backend |
| 18 | CI/CD terminal text | Push to GitHub, open the Actions tab, copy the full successful run log |

For Tasks 1, 4–11, submit the public GitHub URL of the file (e.g.
`https://github.com/<you>/fullstack-capstone-project/blob/main/backend/db.js`).

## 6. cURL commands — Tasks 13–17

Set `BACKEND_URL` to your deployed URL (or `http://localhost:3060` if testing
locally), then run each command and save the command **and** its real output
into the matching file.

```bash
export BACKEND_URL="http://localhost:3060"   # or your deployed backend URL
```

**Task 13 — `mainpage`** (lists all items):
```bash
curl $BACKEND_URL/api/gifts
```

**Task 14 — `register`** (registers a user):
```bash
curl -X POST $BACKEND_URL/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"firstName":"Sahil","lastName":"Mansuri","email":"sahil.test@example.com","password":"Passw0rd!"}'
```

**Task 15 — `login`** (logs in the user you just registered):
```bash
curl -X POST $BACKEND_URL/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"sahil.test@example.com","password":"Passw0rd!"}'
```

**Task 16 — `item_detail`** (details of item id 1):
```bash
curl $BACKEND_URL/api/gifts/1
```

**Task 17 — `search_item`** (items matching a category):
```bash
curl "$BACKEND_URL/api/search?category=Furniture"
```

Run each, then copy the command and the real JSON response it prints into a
file named exactly as the bold name above (no extension) and paste that text
into the matching question on Coursera.

## 7. CI/CD — Task 18

Push this repo to GitHub with the `.github/workflows/ci-cd.yml` file included.
Open the repo's **Actions** tab, click the latest run, and copy the full text
output showing the backend, sentiment, frontend, and docker-build jobs all
passing. Save it as `CI/CD`.
