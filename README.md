# 🩺 NeverMiss – AI-Powered Health & Wellness Assistant

> **Complete Preventive Healthcare System built with Zero-Cost Tools**  
> Never miss medications, maintain clinical routines, track emotional well-being, and empower family caregivers through remote monitoring.

[![React](https://img.shields.io/badge/Frontend-React%2019%20%2B%20Vite-61DAFB?logo=react&logoColor=white)](https://react.dev/)
[![TailwindCSS](https://img.shields.io/badge/Styling-Tailwind%20CSS-38B2AC?logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Node.js](https://img.shields.io/badge/Backend-Node.js%20%2B%20Express-339933?logo=node.js&logoColor=white)](https://nodejs.org/)
[![MongoDB](https://img.shields.io/badge/Database-MongoDB%20Atlas-47A248?logo=mongodb&logoColor=white)](https://www.mongodb.com/atlas)
[![Firebase](https://img.shields.io/badge/Auth-Firebase%20Authentication-FFCA28?logo=firebase&logoColor=black)](https://firebase.google.com/)
[![License: ISC](https://img.shields.io/badge/License-ISC-blue.svg)](https://opensource.org/licenses/ISC)

---

## 📌 Table of Contents
- [Executive Overview](#-executive-overview)
- [System Architecture](#-system-architecture)
- [Key Features](#-key-features)
- [Technology Stack](#-technology-stack)
- [Repository Structure](#-repository-structure)
- [Getting Started](#-getting-started)
  - [Prerequisites](#prerequisites)
  - [Environment Configuration](#environment-configuration)
  - [Installation & Running](#installation--running)
- [API Reference](#-api-reference)
- [Zero-Cost Production Deployment](#-zero-cost-production-deployment)
- [Contributing](#-contributing)
- [License](#-license)

---

## 🎯 Executive Overview

Medication mismanagement and isolated health tracking are leading contributors to preventable complications—especially for seniors, individuals managing chronic conditions, and busy professionals.

**NeverMiss** goes beyond static reminder alarms to deliver an integrated, preventive healthcare companion:
1. **Never miss a dose**: Adaptive scheduling, snooze intervals, and browser push reminders.
2. **Clinical safety checks**: Real-time cross-referencing for dangerous drug-drug and drug-food interactions.
3. **AI Optical Scanner**: Extract medications directly from prescriptions and labels using client-side OCR.
4. **Emotional Wellness Companion**: Rule-based NLP and optional Google Gemini 1.5 Flash for mental wellness check-ins.
5. **Caregiver Guardian Dashboard**: Family members track medication adherence and status remotely via secure patient access codes.
6. **Zero-Cost Constraint**: Fully functional on free-tier services (MongoDB Atlas, Firebase Auth, Render/Railway, Vercel/Netlify).

---

## 🏗️ System Architecture

```mermaid
graph TD
    subgraph Client ["Client Layer (React 19 + Vite + Tailwind CSS)"]
        UI["Modern Responsive UI"]
        Scanner["Tesseract.js OCR Scanner"]
        Notif["Web Notification Service"]
        AuthContext["Firebase Auth Context"]
    end

    subgraph Server ["Server Layer (Node.js + Express)"]
        Router["Express API Gateway"]
        AuthMid["Firebase Auth Middleware"]
        SafetyEngine["Clinical Safety & Interaction Engine"]
        WellnessEngine["Hybrid Wellness Engine (Rule NLP + Gemini Flash)"]
    end

    subgraph DataStore ["Persistence & External Services"]
        MongoDB[("MongoDB Atlas Database")]
        FirebaseService["Firebase Authentication"]
        GeminiAPI["Google Generative AI (Gemini 1.5 Flash)"]
    end

    UI --> Router
    Scanner --> UI
    Notif --> UI
    AuthContext --> FirebaseService
    Router --> AuthMid
    Router --> SafetyEngine
    Router --> WellnessEngine
    Router --> MongoDB
    WellnessEngine -.-> GeminiAPI
```

---

## 🌟 Key Features

### 1. 💊 Smart Medication Management & Dual-Mode Reminders
- Add medications with custom dosage, schedule time, and automatic drug lookup.
- **Dual-Mode Notifications**: Browser native push notifications alongside interactive in-app toast reminders.
- **Snooze & History Tracking**: Snooze reminders by 15 minutes or log verified doses with exact timestamps.
- **Interactive Adherence Reports**: Export comprehensive clinical health reports as formatted text files or print to PDF.

### 2. 🔬 Real-Time Drug Interaction & Safety Knowledge Base
- Cross-references entered prescriptions against a verified 100+ clinical drug dataset.
- Warns against critical drug interactions (e.g., Aspirin + Warfarin bleeding risks, ACE inhibitors + Spironolactone potassium spikes).
- Highlights food cautions (e.g., Statins + Grapefruit, Metformin with meals) and curated exercise/lifestyle tips.

### 3. 📷 AI Prescription & Label Scanner
- Powered by client-side **Tesseract.js OCR**, requiring zero external paid vision APIs.
- Upload an image or snap a photo of a prescription bottle to extract medicine names and automatically populate dosages.

### 4. 🧠 Emotional Wellness AI Companion
- Chat with an empathetic assistant trained on supportive health communication.
- **Hybrid Architecture**: Uses zero-cost local rule-based NLP with 5-4-3-2-1 panic grounding, square breathing, and academic/professional stress management; automatically leverages Google Gemini 1.5 Flash when an API key is present.
- Seamless voice input via Web Speech API integration.

### 5. 🛡️ Caregiver & Family Guardian Network
- Role-based portal (`Patient` vs. `Caregiver` mode).
- Patients receive a unique **Patient ID** (e.g., `NM-PAT-101`) to share with family members.
- Caregivers monitor linked patient status, medication completion percentage, missed doses, and remotely verify doses.

### 6. 🩺 Doctor Network & Nearby Healthcare Discovery
- Browse specialized medical practitioners (Cardiology, Neurology, Therapy, Orthopedic, General Medicine).
- Interactive consultation booking with slot selection.
- Browser GPS reverse-geocoding to display nearby healthcare centers.

---

## 🛠️ Technology Stack

| Layer | Technology | Cost Tier | Purpose |
| :--- | :--- | :--- | :--- |
| **Frontend** | React 19, Vite 8, React Router v7 | Free / Open Source | High-performance SPA with fast HMR |
| **Styling** | Tailwind CSS v4, Lucide Icons | Free / Open Source | Polished, accessible UI and animations |
| **Charts** | Recharts v3 | Free / Open Source | Health trend visual analytics |
| **OCR** | Tesseract.js v7 | Free / Open Source | Client-side prescription text recognition |
| **Backend** | Node.js v20+, Express v5 | Free / Open Source | RESTful API server |
| **Database** | MongoDB Atlas (Mongoose v9) | Free Tier (512 MB) | Cloud document database |
| **Authentication** | Firebase Authentication | Free Spark Plan | Google sign-in and email/password auth |
| **AI / NLP** | Rule Engine + Gemini 1.5 Flash | Free Tier | Emotional support and wellness guidance |
| **Security** | Helmet, CORS, Firebase Admin verify | Free / Open Source | HTTP headers and secure token validation |

---

## 📂 Repository Structure

```text
NeverMiss/
├── backend/
│   ├── config/
│   │   └── db.js                 # MongoDB connection logic with safe timeouts
│   ├── controllers/
│   │   ├── appointmentController.js # Doctor listing and appointment bookings
│   │   ├── familyController.js      # Patient summary aggregation for caregivers
│   │   ├── medicationController.js  # Med CRUD, snooze, and clinical safety engine
│   │   ├── profileController.js     # User profile and family member linking
│   │   └── wellnessController.js    # Hybrid rule-based & Gemini chat handler
│   ├── middleware/
│   │   ├── authMiddleware.js        # Firebase Bearer token verification + dev mock fallback
│   │   └── errorMiddleware.js       # Centralized error handler
│   ├── models/
│   │   ├── Appointment.js           # Appointment schema
│   │   ├── Doctor.js                # Doctor directory schema
│   │   ├── HealthLog.js             # Daily user wellness & mood log schema
│   │   ├── Medication.js            # Prescription & intake history schema
│   │   └── User.js                  # User profile and role schema
│   ├── routes/                      # Express route definitions
│   ├── scripts/
│   │   └── seedDemoData.js          # Demo seed script for patient test scenarios
│   ├── utils/
│   │   └── predefinedResponses.js   # Clinical Q&A knowledge base for zero-cost AI
│   ├── .env.example                 # Backend environment variable template
│   ├── package.json                 # Backend dependencies & npm scripts
│   └── server.js                    # Express app entry point with async startup
│
├── frontend/
│   ├── public/                      # Static assets, logos, and video showcases
│   ├── src/
│   │   ├── components/
│   │   │   ├── Explore/             # Landing page components (Hero, Features, Videos)
│   │   │   ├── InteractiveLabBackground.jsx # Smooth GPU-accelerated interactive canvas
│   │   │   ├── Layout.jsx           # Global responsive navigation layout
│   │   │   ├── LifestyleTips.jsx    # Evidence-based daily health suggestions
│   │   │   ├── Medicine3DBackground.jsx     # Floating 3D capsule background
│   │   │   └── MedicineScanner.jsx  # OCR prescription image scanner
│   │   ├── context/
│   │   │   └── AuthContext.jsx      # Firebase auth provider with offline mock fallback
│   │   ├── pages/
│   │   │   ├── Appointments.jsx     # Doctor network & booking
│   │   │   ├── Dashboard.jsx        # Primary medication hub & reminder manager
│   │   │   ├── Explore.jsx          # Public product landing page
│   │   │   ├── FamilyDashboard.jsx  # Caregiver monitoring center
│   │   │   ├── Home.jsx             # In-app landing view
│   │   │   ├── Login.jsx            # Secure authentication portal
│   │   │   ├── Profile.jsx          # User health record & access code management
│   │   │   ├── Reports.jsx          # Health analytics & adherence graphs
│   │   │   └── WellnessCompanion.jsx# Voice & text AI emotional health chat
│   │   ├── utils/
│   │   │   ├── medicineData.js      # 100+ medicine clinical details dataset
│   │   │   ├── notifications.js     # Browser Notification API wrapper
│   │   │   └── reminderService.js   # Interval reminder scheduler
│   │   ├── App.jsx                  # React Router configuration
│   │   ├── index.css                # Global CSS styling
│   │   └── main.jsx                 # React root render
│   ├── .env.example                 # Frontend environment variable template
│   ├── eslint.config.js             # ESLint configuration
│   ├── package.json                 # Frontend dependencies & npm scripts
│   └── vite.config.js               # Vite bundler configuration with backend proxy
│
├── docs/
│   └── medicine_dataset.md          # Reference dataset documentation for 100 medications
├── .gitignore                       # Git ignore rules for node_modules and .env files
├── package.json                     # Root monorepo workspace orchestration scripts
└── README.md                        # Project documentation
```

---

## 🚀 Getting Started

### Prerequisites
- **Node.js**: Version 18.0.0 or higher (v20+ recommended)
- **npm**: Version 9.0.0 or higher
- **MongoDB**: Local MongoDB instance (`mongodb://localhost:27017`) OR free [MongoDB Atlas](https://www.mongodb.com/atlas) account

---

### Environment Configuration

#### 1. Backend Configuration
Create a `.env` file in the `backend/` directory:
```bash
cp backend/.env.example backend/.env
```
Populate `backend/.env`:
```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/nevermiss

# Optional: Free Google AI Studio API Key for Gemini Flash
# If omitted, the backend automatically uses the built-in rule-based NLP engine.
GOOGLE_AI_KEY=your_gemini_api_key_here
```

#### 2. Frontend Configuration
Create a `.env` file in the `frontend/` directory:
```bash
cp frontend/.env.example frontend/.env
```
Populate `frontend/.env` with your free Firebase project credentials:
```env
VITE_FIREBASE_API_KEY=your_firebase_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project_id.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project_id.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_messaging_sender_id
VITE_FIREBASE_APP_ID=your_app_id
VITE_FIREBASE_MEASUREMENT_ID=your_measurement_id
```
*(Note: If Firebase credentials are not set, NeverMiss includes an automatic development mock provider so you can explore all features immediately).*

---

### Installation & Running

From the root directory:

```bash
# 1. Install all dependencies (both frontend and backend)
npm run install:all

# 2. Start the Backend API (runs on http://localhost:5000)
npm run dev:backend

# 3. In another terminal, start the Frontend (runs on http://localhost:5173)
npm run dev:frontend
```

#### Code Quality & Verification
```bash
# Run ESLint on the frontend codebase (0 errors, 0 warnings)
npm run lint:frontend

# Run production build
npm run build:frontend
```

---

## 📡 API Reference

### Base URL: `http://localhost:5000/api`

#### 💊 Medications (`/api/medications`)
- `GET /` — Fetch all medications for current user with real-time safety & drug-interaction analysis.
- `POST /` — Add a new medication (`{ name, dosage, scheduleTimes }`).
- `PUT /:id/taken` — Mark a dose as taken and record intake history.
- `PUT /:id/snooze` — Snooze reminder by 15 minutes.
- `DELETE /:id` — Remove medication from schedule.

#### 🧠 Wellness & Emotional AI (`/api/wellness`)
- `POST /chat` — Send a query to the companion (`{ message }`). Returns `{ reply, detectedMood }` and persists sentiment to daily health log.

#### 🛡️ Family & Caregiver Guardian (`/api/family`)
- `GET /summary/:userId` — Fetch aggregated health summary, medication progress percentage, missed doses, and recent mood for a linked family member.

#### 🩺 Doctor Consultations (`/api/appointments`)
- `GET /doctors` — List verified specialists and available time slots.
- `GET /` — Retrieve scheduled appointments for the authenticated user.
- `POST /` — Book consultation (`{ doctorId, date, time, reason }`).

#### 👤 Profile & Access Code (`/api/profile`)
- `GET /` — Retrieve user profile, role, active medication count, and Patient ID.
- `PUT /` — Update demographic details, contact info, and role.
- `POST /link` — Link a patient to a caregiver account via `{ patientId }`.

---

## 🌐 Zero-Cost Production Deployment

NeverMiss is architected from day one for 100% zero-cost deployment:

### 1. Database (MongoDB Atlas)
1. Create a free **M0 Shared Cluster** on [MongoDB Atlas](https://www.mongodb.com/atlas).
2. Create a database user and whitelist network access (`0.0.0.0/0`).
3. Copy the connection string to `MONGODB_URI`.

### 2. Backend (Render / Railway)
1. Push this repository to GitHub.
2. Link the repository to [Render](https://render.com/) or [Railway](https://railway.app/).
3. Set **Root Directory** to `backend`.
4. Build command: `npm install` | Start command: `node server.js`.
5. Add environment variables: `MONGODB_URI`, `NODE_ENV=production`, `PORT=5000`.

### 3. Frontend (Vercel / Netlify)
1. Link repository to [Vercel](https://vercel.com/) or [Netlify](https://www.netlify.com/).
2. Set **Root Directory** to `frontend`.
3. Framework preset: **Vite**.
4. Build command: `npm run build` | Output directory: `dist`.
5. Configure environment variables (`VITE_FIREBASE_*`) and rewrite rules for client-side routing.

---

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!
1. Fork the repository
2. Create your branch: `git checkout -b feature/AmazingFeature`
3. Commit your changes: `git commit -m 'feat: add amazing feature'`
4. Push to branch: `git push origin feature/AmazingFeature`
5. Open a Pull Request

---

## 📄 License

Distributed under the **ISC License**. See `package.json` for details.
