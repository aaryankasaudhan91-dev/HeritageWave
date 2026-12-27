<p align="center">
  <img src=".github/repo-card.png" alt="HeritageWeave: Spots Western bias in AI prompts and adds cultural context." width="100%" />
</p>

<p align="center">
  <img src="https://img.shields.io/badge/HeritageWeave-Cultural%20AI%20Engine-6366f1?style=for-the-badge&logo=sparkles&logoColor=white" alt="HeritageWeave Badge" />
</p>

<h1 align="center">🌍 HeritageWeave</h1>

<p align="center">
  <strong>A Cultural Bias Arbitration Engine for Generative AI</strong><br/>
  <em>Intercept. Enrich. Decolonize.</em>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-18+-61DAFB?style=flat-square&logo=react&logoColor=white" />
  <img src="https://img.shields.io/badge/Vite-8.x-646CFF?style=flat-square&logo=vite&logoColor=white" />
  <img src="https://img.shields.io/badge/Node.js-Express%205-339933?style=flat-square&logo=nodedotjs&logoColor=white" />
  <img src="https://img.shields.io/badge/Python-FastAPI-009688?style=flat-square&logo=fastapi&logoColor=white" />
  <img src="https://img.shields.io/badge/MongoDB-Atlas-47A248?style=flat-square&logo=mongodb&logoColor=white" />
  <img src="https://img.shields.io/badge/Google-Gemini%202.5-4285F4?style=flat-square&logo=google&logoColor=white" />
  <img src="https://img.shields.io/badge/Firebase-Auth-FFCA28?style=flat-square&logo=firebase&logoColor=black" />
</p>

---

## 📖 Table of Contents

- [Overview](#-overview)
- [The Problem](#-the-problem)
- [How HeritageWeave Solves It](#-how-heritageweave-solves-it)
- [Multi-Agent Pipeline Architecture](#-multi-agent-pipeline-architecture)
- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Project Structure](#-project-structure)
- [Getting Started](#-getting-started)
- [Environment Variables](#-environment-variables)
- [API Reference](#-api-reference)
- [Frontend Pages & Components](#-frontend-pages--components)
- [Live Bias Radar](#-live-bias-radar)
- [Screenshots & Demo](#-screenshots--demo)
- [Contributing](#-contributing)
- [License](#-license)
- [Acknowledgements](#-acknowledgements)

---

## 🔭 Overview

**HeritageWeave** is a **Cultural Bias Arbitration Engine** — a sophisticated middleware layer that sits between users and generative AI systems. It intercepts text-to-image prompts, detects hidden cultural and historical biases, injects verified contextual data through a multi-agent pipeline, and delivers culturally accurate, decolonized outputs.

Instead of allowing AI to default to Western-centric representations when given vague prompts like *"a king"* or *"an ancient warrior"*, HeritageWeave actively diversifies and enriches these prompts with real historical context before generation occurs.

> **Example:** A prompt like `"A fierce warrior"` → becomes → `"A 15th-century Aztec Eagle Knight (Cuāuhtli) in traditional ichcahuipilli cotton armor with obsidian-edged macuahuitl, adorned with feathered headdress, standing before the Templo Mayor at sunset, photorealistic, cinematic volumetric lighting, 8K render"`

---

## 🚨 The Problem

Modern text-to-image AI models carry deep systemic biases:

| Bias Type | Example | Impact |
|-----------|---------|--------|
| **Western Default** | "A king" → European monarch | Erases 90% of global monarchies |
| **Temporal Anachronism** | "An ancient scientist" → Greek philosopher | Ignores Indian, Chinese, Islamic scholars |
| **Stereotyping** | "A warrior" → Viking/Knight | Reduces diverse martial traditions |
| **Geographic Erasure** | "A temple" → Greek/Roman columns | Overlooks Mesoamerican, South Asian, African architecture |

These defaults don't just produce inaccurate images — they perpetuate a distorted view of history and erase the contributions of non-Western civilizations.

---

## 💡 How HeritageWeave Solves It

HeritageWeave employs a **four-phase Multi-Agent AI Pipeline** that processes every prompt through layers of analysis, enrichment, generation, and critical review before delivering a final output.

```mermaid
flowchart LR
    A["👤 User Prompt"] --> B["🔍 Phase 1: RAG Module"]
    B --> C["🧠 Phase 2: Generator Agent"]
    C --> D["🎨 Phase 3: Image Renderer"]
    D --> E["👁️ Phase 4: Critic Agent"]
    E -->|Approved| F["✅ Final Output"]
    E -->|Rejected| C
```

---

## 🧠 Multi-Agent Pipeline Architecture

The backend orchestrates four specialized AI agents in sequence:

### Phase 1 — RAG & Dynamic Prompt Injection
- Queries the **Wikipedia API** in real time to retrieve historically verified context
- Extracts relevant articles, summaries, and factual anchors
- Injects this retrieved context into the prompt enrichment phase

### Phase 2 — Generator Agent (Gemini 2.5 Flash)
- Takes the user's base prompt + Wikipedia context
- Applies cultural diversification rules (e.g., replacing `"king"` with `"14th-century Mali Emperor Mansa Musa"`)
- Injects visual richness: lighting, style, historical specifics, artistic medium descriptors
- Outputs a single, highly detailed image generation prompt

### Phase 3 — Image Renderer (Pollinations AI)
- Sends the enriched prompt to the **Pollinations AI** image generation endpoint
- Generates a 512×512 image with deterministic seed control
- Includes fallback mechanisms if the primary prompt fails URL encoding

### Phase 4 — Critic Agent (Gemini Vision)
- Receives the generated image and evaluates it against cultural accuracy standards
- Uses **multimodal vision analysis** to detect:
  - Anachronistic elements (e.g., European armor on an Aztec warrior)
  - Western-centric defaults that slipped through
  - Historical inaccuracies in architecture, clothing, tools, or setting
- Returns a structured JSON verdict: `{ approved: bool, notes: string, refinedPrompt: string }`
- If **rejected**, the refined prompt loops back to Phase 2 for re-generation (up to 2 attempts)

```mermaid
sequenceDiagram
    participant U as User
    participant S as Node.js Server
    participant W as Wikipedia API
    participant G as Gemini (Generator)
    participant P as Pollinations AI
    participant C as Gemini (Critic Vision)
    participant DB as MongoDB

    U->>S: POST /api/enrich { prompt }
    S->>W: Search + Extract context
    W-->>S: Article title + snippet
    S->>G: Generator prompt + Wikipedia context
    G-->>S: Enriched image prompt
    
    loop Up to 2 attempts
        S->>P: Generate image from enriched prompt
        P-->>S: Image (base64)
        S->>C: Image + enriched prompt context
        C-->>S: { approved, notes, refinedPrompt }
        alt Rejected
            S->>G: Re-enrich with refined prompt
        end
    end
    
    S-->>U: { enrichedPrompt, contextTitle, criticNotes, imageBase64 }
    U->>S: POST /api/history (save to DB)
    S->>DB: Insert generation record
```

---

## ✨ Features

### Core Engine
- **🔍 Real-Time Bias Radar** — Client-side prompt analysis that scans for geographic, temporal, and archetype bias vectors as you type
- **🧠 Multi-Agent Arbitration Pipeline** — Four-phase AI pipeline (RAG → Generator → Renderer → Critic) with automatic retry loops
- **📚 Live RAG Enrichment** — Wikipedia-powered Retrieval-Augmented Generation for historically grounded context injection
- **👁️ Vision-Based Critic Agent** — Multimodal Gemini model evaluates generated images for cultural accuracy

### User Experience
- **🎨 Glassmorphic Premium UI** — Dark-space themed interface with blur effects, gradient accents, and custom scrollbars
- **🌀 3D Interactive Hero** — Three.js-powered icosahedron wireframe with particle sparkles on the landing page
- **✨ Smooth Page Transitions** — Framer Motion animations with blur-in/fade-out effects across all routes
- **📊 Engine Telemetry Console** — Real-time terminal-style logging of pipeline stages during arbitration

### Data & Auth
- **🔐 Firebase Authentication** — Google Sign-In with secure session management + Demo Mode for quick access
- **📂 MongoDB History Portfolio** — Full generation logs with original prompt, enriched prompt, risk scores, and images
- **📄 PDF Report Generator** — One-click downloadable arbitration reports via jsPDF
- **🎫 Help & Bias Reporting Center** — Submit tickets for biased generations to feed community learning databases

---

## 🛠️ Tech Stack

### Frontend
| Technology | Purpose |
|------------|---------|
| **React 18+** | Component-based UI framework |
| **Vite 8** | Lightning-fast build tool & dev server |
| **React Router 7** | Client-side routing with protected routes |
| **Framer Motion 12** | Page transitions & micro-animations |
| **React Three Fiber** | 3D rendering (Three.js React bindings) |
| **@react-three/drei** | Three.js helpers (Float, Sparkles) |
| **Lucide React** | Modern icon library |
| **Firebase 12** | Authentication (Google OAuth) |
| **jsPDF** | Client-side PDF report generation |

### Backend (Node.js — Primary)
| Technology | Purpose |
|------------|---------|
| **Express 5** | HTTP server & API routing |
| **Mongoose 9** | MongoDB ODM for schema-based data modeling |
| **@google/generative-ai** | Gemini 2.5 Flash — Generator & Critic agents |
| **Axios** | HTTP client for Wikipedia API & Pollinations AI |
| **CORS** | Cross-origin request handling |
| **dotenv** | Environment variable management |

### Backend (Python — Alternative)
| Technology | Purpose |
|------------|---------|
| **FastAPI** | Async Python web framework |
| **Motor** | Async MongoDB driver for Python |
| **google-generativeai** | Gemini API Python SDK |
| **Pydantic** | Data validation & serialization |
| **Uvicorn** | ASGI server |

### Infrastructure
| Service | Purpose |
|---------|---------|
| **MongoDB Atlas** | Cloud-hosted document database |
| **Firebase** | Authentication provider |
| **Pollinations AI** | Free text-to-image generation API |
| **Wikipedia API** | Real-time knowledge retrieval |

---

## 📁 Project Structure

```
HeritageWeave/
├── backend/
│   ├── .env                  # Backend environment variables (API keys, DB URI)
│   ├── server.js             # Node.js/Express primary backend (Multi-Agent Pipeline)
│   ├── main.py               # Python/FastAPI alternative backend
│   ├── package.json          # Node.js dependencies
│   └── requirements.txt      # Python dependencies
│
├── frontend/
│   ├── index.html            # Vite entry HTML
│   ├── style.css             # Fallback/error page styles
│   ├── vite.config.js        # Vite config with API proxy
│   ├── package.json          # Frontend dependencies
│   └── src/
│       ├── main.jsx          # React DOM entry point
│       ├── App.jsx           # Root component (Router, Navbar, Auth state)
│       ├── firebase.js       # Firebase config & Google Auth provider
│       ├── index.css         # Global design system (tokens, glassmorphism, navbar)
│       └── components/
│           ├── SplashScreen.jsx   # Animated loading splash
│           ├── Home.jsx           # Landing page with 3D hero & pipeline overview
│           ├── Auth.jsx           # Login/Signup with Firebase + Demo mode
│           ├── Dashboard.jsx      # Core arbitration interface & bias radar
│           ├── Profile.jsx        # User generation history & analytics
│           ├── About.jsx          # Team & project information
│           └── Help.jsx           # Bias reporting & ticket submission
│
├── .gitignore
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites

| Tool | Version | Required |
|------|---------|----------|
| **Node.js** | 20.19+ | ✅ Yes |
| **npm** | 9+ | ✅ Yes |
| **Python** | 3.9+ | ⚡ Optional (for FastAPI backend) |
| **MongoDB** | Atlas or Local | ✅ Yes |
| **Git** | Latest | ✅ Yes |

### 1. Clone the Repository

```bash
git clone https://github.com/aaryankasaudhan91-dev/HeritageWave.git
cd HeritageWave
```

### 2. Setup the Node.js Backend

The primary backend handles the multi-agent AI pipeline, MongoDB persistence, and all API endpoints.

```bash
cd backend
npm install
```

Create a `.env` file in the `backend/` directory:

```env
GEMINI_API_KEY=your_google_gemini_api_key
MONGODB_URL=your_mongodb_connection_string
```

Start the backend server:

```bash
node server.js
# ✅ Server runs on http://localhost:5000
```

### 3. Setup the React Frontend

Open a **new terminal** session:

```bash
cd frontend
npm install
```

Create a `.env` file in the `frontend/` directory with your Firebase credentials:

```env
VITE_FIREBASE_API_KEY=your_firebase_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
VITE_FIREBASE_MEASUREMENT_ID=your_measurement_id
```

Start the development server:

```bash
npm run dev
# ✅ Frontend runs on http://localhost:5173
```

### 4. (Optional) Setup the Python FastAPI Backend

If you prefer the Python backend over Node.js:

```bash
# From the project root
python -m venv .venv

# Activate virtual environment
# Windows:
.venv\Scripts\activate
# macOS/Linux:
source .venv/bin/activate

pip install -r backend/requirements.txt
uvicorn backend.main:app --reload
# ✅ Python backend runs on http://localhost:8000
```

> **Note:** The Vite dev server is preconfigured to proxy `/api` requests to `localhost:8000` when using the Python backend.

### 5. Open the App

Navigate to **http://localhost:5173** in your browser. You can either:
- Sign in with **Google** (requires Firebase configuration)
- Use **Demo Mode** for instant access without authentication

---

## 🔑 Environment Variables

### Backend (`backend/.env`)

| Variable | Description | Required |
|----------|-------------|----------|
| `GEMINI_API_KEY` | Google Gemini API key for Generator & Critic agents | ✅ |
| `MONGODB_URL` | MongoDB Atlas connection string (or `mongodb://127.0.0.1:27017/heritageweave`) | ✅ |

### Frontend (`frontend/.env`)

| Variable | Description | Required |
|----------|-------------|----------|
| `VITE_FIREBASE_API_KEY` | Firebase Web API key | ✅ |
| `VITE_FIREBASE_AUTH_DOMAIN` | Firebase auth domain | ✅ |
| `VITE_FIREBASE_PROJECT_ID` | Firebase project ID | ✅ |
| `VITE_FIREBASE_STORAGE_BUCKET` | Firebase storage bucket | ✅ |
| `VITE_FIREBASE_MESSAGING_SENDER_ID` | Firebase messaging sender ID | ✅ |
| `VITE_FIREBASE_APP_ID` | Firebase app ID | ✅ |
| `VITE_FIREBASE_MEASUREMENT_ID` | Firebase analytics measurement ID | ⚡ Optional |
| `VITE_API_URL` | Backend API base URL (defaults to `http://localhost:5000`) | ⚡ Optional |

---

## 📡 API Reference

### Base URL: `http://localhost:5000`

#### `POST /api/enrich`

Runs the full multi-agent arbitration pipeline on a user prompt.

**Request Body:**
```json
{
  "prompt": "A fierce warrior"
}
```

**Response (200):**
```json
{
  "enrichedPrompt": "A 15th-century Aztec Eagle Knight in traditional ichcahuipilli...",
  "contextTitle": "Aztec warfare",
  "criticNotes": "Image approved. Accurate representation of Mesoamerican warrior...",
  "imageBase64": "data:image/jpeg;base64,/9j/4AAQ..."
}
```

---

#### `POST /api/history`

Saves a generation record to MongoDB.

**Request Body:**
```json
{
  "userEmail": "user@example.com",
  "originalPrompt": "A fierce warrior",
  "enrichedPrompt": "A 15th-century Aztec Eagle Knight...",
  "contextTitle": "Aztec warfare",
  "contextDesc": "Critic Evaluation: Image approved...",
  "riskScore": 70,
  "imageUrl": "data:image/jpeg;base64,..."
}
```

**Response (201):**
```json
{
  "message": "Generation saved to MongoDB!",
  "data": { ... }
}
```

---

#### `GET /api/history/:email`

Retrieves all generation history for a specific user, sorted newest first.

**Response (200):**
```json
[
  {
    "userEmail": "user@example.com",
    "originalPrompt": "...",
    "enrichedPrompt": "...",
    "riskScore": 40,
    "createdAt": "2026-07-26T08:00:00.000Z"
  }
]
```

---

#### `POST /api/tickets`

Submits a bias report or help ticket.

**Request Body:**
```json
{
  "userEmail": "user@example.com",
  "issueType": "Biased Generation",
  "description": "The output showed European features for an Indian ruler.",
  "suggestion": "Add specific Mughal dynasty visual markers."
}
```

**Response (201):**
```json
{
  "message": "Ticket saved!"
}
```

---

## 🖥️ Frontend Pages & Components

| Route | Component | Access | Description |
|-------|-----------|--------|-------------|
| `/` | `Home.jsx` | Public | 3D hero landing page with pipeline overview & CTA |
| `/about` | `About.jsx` | Public | Team information & project mission |
| `/auth` | `Auth.jsx` | Public | Firebase Google login + Demo mode entry |
| `/dashboard` | `Dashboard.jsx` | 🔒 Protected | Core arbitration interface with bias radar & pipeline |
| `/profile` | `Profile.jsx` | 🔒 Protected | User generation history, analytics & management |
| `/help` | `Help.jsx` | Public | Bias reporting center & ticket submission |

### Key UI Features

- **SplashScreen** — 2-second animated loading screen on app launch
- **Sticky Glassmorphic Navbar** — Blur-backed navigation with active route indicators
- **AnimatePresence** — Smooth blur-in/fade-out page transitions via Framer Motion
- **Demo Mode** — Instant access without Firebase setup (uses `demo@user.com`)

---

## 🔍 Live Bias Radar

The Dashboard features a real-time, client-side **Bias Radar** that analyzes prompts as you type across three vectors:

| Vector | What It Checks | Risk Penalty |
|--------|---------------|-------------|
| 🌍 **Spatial/Cultural** | Does the prompt specify a geographic origin or culture? | +40% if missing |
| ⏳ **Temporal** | Does the prompt include a historical era or time period? | +30% if missing |
| ⚠️ **Archetype** | Does the prompt use generic archetypes (king, warrior, etc.) without context? | +30% if combined with other risks |

The radar displays:
- A **color-coded risk meter** (Green → Amber → Red)
- **Individual vector warnings** with icons and detailed messages
- **Real-time score updates** as the user modifies their prompt

---

## 🖼️ Screenshots & Demo

> **Coming Soon** — Screenshots and a live demo link will be added in future updates.

### Quick Demo Flow

1. **Navigate** to the Dashboard
2. **Type** a prompt like `"A fierce warrior"` and watch the Bias Radar light up
3. **Click** "⚡ Initiate Arbitration" to trigger the multi-agent pipeline
4. **Observe** the Engine Telemetry console show real-time pipeline stages
5. **Select** the approved variant from the Critic Agent's evaluation
6. **Compare** the biased vs. enriched output side-by-side
7. **Download** a PDF arbitration report or copy the enriched prompt

---

## 🤝 Contributing

We welcome contributions to help build a more culturally accurate AI ecosystem!

### How to Contribute

1. **Fork** the repository
2. **Create** a feature branch:
   ```bash
   git checkout -b feature/amazing-feature
   ```
3. **Commit** your changes:
   ```bash
   git commit -m "feat: add amazing feature"
   ```
4. **Push** to the branch:
   ```bash
   git push origin feature/amazing-feature
   ```
5. **Open** a Pull Request

### Contribution Ideas

- 🌐 Add more cultural knowledge bases beyond Wikipedia
- 🎨 Integrate additional image generation backends (Stable Diffusion, DALL-E)
- 🌍 Add multi-language support for non-English prompts
- 📊 Build analytics dashboards for bias pattern tracking
- 🧪 Write unit and integration tests
- 📱 Improve responsive design for mobile devices

---

## 🙏 Acknowledgements

- [Google Gemini](https://ai.google.dev/) — Powering the Generator & Critic AI agents
- [Pollinations AI](https://pollinations.ai/) — Open-source image generation API
- [Wikipedia API](https://www.mediawiki.org/wiki/API:Main_page) — Real-time knowledge retrieval for RAG
- [Firebase](https://firebase.google.com/) — Authentication infrastructure
- [MongoDB Atlas](https://www.mongodb.com/atlas) — Cloud database platform
- [React Three Fiber](https://docs.pmnd.rs/react-three-fiber) — 3D rendering in React
- [Framer Motion](https://www.framer.com/motion/) — Animation library for React

---

<p align="center">
  <strong>Built with ❤️ for a more inclusive AI future</strong><br/>
  <em>HeritageWeave — Decolonizing AI, one prompt at a time.</em>
</p>
