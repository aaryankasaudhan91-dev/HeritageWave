# HeritageWeave 🌍

HeritageWeave is a **Cultural Bias Arbitration Engine** that sits between users and Generative AI to ensure historical and cultural accuracy. By intercepting prompts, it detects hidden biases, injects historically verified context, and generates more truthful representations of cultures, historical figures, and artifacts.

From rewriting simple requests into culturally-enriched prompts to providing a safe "Community Review" channel for incorrect AI generations, HeritageWeave is pushing step-by-step toward an inclusive and respectful AI future.

## ✨ Features

- **Prompt Arbitration Engine:** Automatically screens inputs for cultural biases, suggests inclusive modifications, and produces enhanced historical prompts before executing the actual generative AI calls.
- **Glassmorphic UI / UX:** A premium, immersive interface powered by React, Tailwind-style tokens, and Framer-Motion.
- **Full History Portfolio:** Integrates natively with MongoDB to continuously log generation risk scores, enriched prompt transformations, and the specific historical figures matched in your queries.
- **Help & Bias Reporting Center:** Submit direct feedback or raise tickets if you encounter biased generations to support community learning databases.
- **Seamless Integrations:** Utilizes Google's Gemini LLM underneath for context generation, Firebase for user auth mechanisms, and an architecture spanning Node+Express.js alongside a FastAPI Python module.

---

## 🛠️ Tech Stack

This project uses a split-stack architecture to handle both AI enrichment latency and rapid data querying effectively:

*   **Frontend**: React + Vite (HTML/CSS/JS)
*   **Data Backend**: Node.js + Express + MongoDB + Mongoose
*   **AI Engine**: Python FastAPI + Google Gemini API 

---

## 🚀 Getting Started

Follow these steps to run the application locally. Make sure you have **Node.js**, **Python**, and **MongoDB** installed on your system.

### 1. Clone the repository
```bash
git clone https://github.com/your-username/HeritageWeave.git
cd HeritageWeave
```

### 2. Setup the Node.js Data Backend
This server handles saving the prompt history, generation data, and ticket submissions directly into MongoDB.

```bash
cd backend
npm install
```
You need mapping to a local or cloud MongoDB. By default, it expects MongoDB running on `localhost:27017` or a clustered `MONGODB_URL` from an `.env`.
To run the server:
```bash
# Runs on Port 5000
npm run dev
```

### 3. Setup the Python AI Backend (Optional/If implemented natively)
*Note: Make sure your `GEMINI_API_KEY` is exported or saved in a valid `.env` here.*
```bash
# From the root directory (where requirements.txt might be, or within backend)
python -m venv .venv
source .venv/bin/activate  # Or .venv\Scripts\activate on Windows
pip install -r backend/requirements.txt
uvicorn backend.main:app --reload
```

### 4. Setup the Vite Frontend 
Open a new terminal session.
```bash
cd frontend
npm install
```
Start the local development server:
```bash
# Runs on Port 5173
npm run dev
```

Now, navigate to `http://localhost:5173` in your browser.

---

## 🤝 Contributing
Want to help build a more globally accurate digital world? We welcome contributions!
1. Fork the Project.
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request.

## 📄 License
Distributed under the MIT License. See `LICENSE` for more information.
