# Dynamic Portfolio (React + Express + MongoDB)

A full-stack, fully dynamic portfolio site. Every section — About, Projects,
Experience, Education, and Contact messages — is stored in MongoDB and
editable through a built-in admin dashboard. Nothing is hardcoded.

## What's already built

- **Backend** — Express API, JWT-protected admin auth, Mongoose models for
  About/Project/Experience/Education/Contact, full CRUD routes.
- **Frontend** — React (Vite), React Router, Tailwind CSS. Public site pulls
  everything live from the API. `/admin/login` + `/admin` dashboard let you
  edit all content and read contact-form messages, no code changes needed.
- **Design** — dark "engineering logbook" theme: Fraunces display serif,
  Inter body, JetBrains Mono for labels/timestamps, amber/teal accents.

## The one thing left for you: `.env` + MongoDB

### 1. Get a MongoDB connection string
Easiest option is a free [MongoDB Atlas](https://www.mongodb.com/cloud/atlas/register)
cluster — create a cluster, add a database user, allow your IP (or 0.0.0.0/0
for quick testing), and copy the connection string. A local `mongodb://localhost:27017/portfolio`
works too if you have MongoDB installed locally.

### 2. Configure the backend
```bash
cd backend
cp .env.example .env
```
Open `backend/.env` and fill in:
```
MONGODB_URI=your MongoDB connection string
JWT_SECRET=any long random string
ADMIN_EMAIL=the email you'll log into /admin with
ADMIN_PASSWORD=the password you'll log into /admin with
```
That's it — the admin account is created automatically the first time the
server starts.

### 3. Configure the frontend
Nothing required by default - the frontend calls a relative `/api` path,
which works automatically in both running modes below. You only need a
`frontend/.env` if your backend will live on a different domain than the
frontend (see `frontend/.env.example`).

## Running it

### Option A - one command, one server (recommended)

This builds the React app and serves it *from the same Express server* as
the API, on a single port. Nothing else needs to run.

```bash
npm install     # installs root, backend, and frontend deps in one go
npm start       # builds the frontend, then starts the combined server
```

Open `http://localhost:5000` for the public site, and
`http://localhost:5000/admin/login` for the dashboard (log in with the
ADMIN_EMAIL / ADMIN_PASSWORD from `backend/.env`).

Want sample content first so the site isn't empty? Run `npm run seed`
once before `npm start`.

Re-run `npm start` any time you want to rebuild after changing frontend
code - it always rebuilds `frontend/dist` before booting the server.

### Option B - two dev servers with hot reload (for active development)

Better while you're actively editing the frontend, since Vite gives you
instant hot-reload instead of a full rebuild each time.

```bash
npm install
npm run dev
```

This runs the backend (`nodemon`, port 5000) and the frontend (`vite`,
port 5173) together. Visit `http://localhost:5173` - a Vite proxy
forwards API calls to the backend automatically, so both modes use the
same relative `/api` calls under the hood with no code changes needed.

## Deploying

### Option A - single combined server (matches `npm start` above)
Deploy the whole repo to any host that runs a persistent Node process:
Render, Railway, Fly.io, or a plain VPS. Point it at the repo root with:
- Build command: `npm install && npm run build`
- Start command: `npm start` (or `node backend/server.js`, since the build
  already ran)
- Env vars: the same ones from `backend/.env`

One service, one URL, no CORS or split-hosting config needed. This
won't work on Vercel, since Vercel doesn't run long-lived Node servers -
use Render/Railway/Fly/a VPS for this option.

### Option B - split hosting
- **Backend**: any Node host (Render, Railway, Fly.io, a VPS). Set the same
  env vars there, and set `CLIENT_ORIGIN` to your deployed frontend URL.
- **Frontend**: any static host, including Vercel, Netlify, or Cloudflare
  Pages. Build with `npm run build` in `frontend/`, deploy the `dist/`
  folder, and set `VITE_API_URL` to your deployed backend's `/api` URL.

### Database
MongoDB Atlas works from anywhere once your host's IP (or `0.0.0.0/0`) is
allow-listed in Atlas → Network Access.

## Project structure

```
backend/
  config/db.js          MongoDB connection
  models/                Admin, About, Project, Experience, Education, Contact
  controllers/            request handlers
  routes/                  /api/auth, /about, /projects, /experience, /education, /contact
  middleware/auth.js     JWT verification
  server.js               entry point, auto-creates the admin account
  seed.js                  optional sample-data script

frontend/
  src/components/         Navbar, Hero, Projects, Experience, Education, ContactForm, Footer
  src/pages/Home.jsx      public site
  src/pages/admin/         Login, Dashboard, ManageAbout, ManageProjects,
                            ManageExperience, ManageEducation, Messages
  src/context/AuthContext.jsx
  src/api/axios.js         API client (attaches JWT automatically)
```

## API reference

| Method | Route | Auth | Purpose |
|---|---|---|---|
| POST | /api/auth/login | — | Admin login, returns JWT |
| GET | /api/about | — | Fetch about/hero content |
| PUT | /api/about | ✅ | Update about/hero content |
| GET | /api/projects | — | List projects |
| POST/PUT/DELETE | /api/projects/:id | ✅ | Manage projects |
| GET | /api/experience | — | List experience entries |
| POST/PUT/DELETE | /api/experience/:id | ✅ | Manage experience |
| GET | /api/education | — | List education entries |
| POST/PUT/DELETE | /api/education/:id | ✅ | Manage education |
| POST | /api/contact | — | Submit contact form |
| GET/DELETE | /api/contact(/:id) | ✅ | Read/delete messages |
| PUT | /api/contact/:id/read | ✅ | Mark message read |
