# 🔐 Password Strength Analyzer

A full-stack password strength checker with **FastAPI backend** and **React + Vite frontend**.
Supports **General**, **Company/Enterprise**, and **Resume/Job Portal** evaluation contexts.
Scores passwords out of **10** with detailed breakdown, entropy analysis, and improvement suggestions.

---

## 📁 Project Structure

```
password_checker/
├── .vscode/
│   ├── settings.json       ← VS Code editor settings
│   ├── extensions.json     ← Recommended extensions
│   ├── launch.json         ← Debug configs (F5 to run)
│   └── tasks.json          ← Tasks (Ctrl+Shift+B)
├── backend/
│   ├── main.py             ← FastAPI app (all logic here)
│   ├── requirements.txt    ← Python dependencies
│   └── .env.example        ← Environment variable template
├── frontend/
│   ├── index.html
│   ├── vite.config.js
│   ├── package.json
│   ├── .env.example        ← Frontend env template
│   └── src/
│       ├── main.jsx        ← React entry point
│       ├── App.jsx         ← Main app component
│       ├── api.js          ← API utility
│       ├── index.css       ← Global styles
│       └── components/
│           ├── ScoreRing.jsx
│           ├── EntropyBar.jsx
│           ├── BreakdownRow.jsx
│           └── ContextSelector.jsx
└── README.md
```

---

## 🚀 Quick Start

### Step 1 — Backend (FastAPI)

```bash
cd backend

# (Optional) Create a virtual environment
python -m venv venv
source venv/bin/activate        # Mac/Linux
venv\Scripts\activate           # Windows

# Install dependencies
pip install -r requirements.txt

# Start the server
uvicorn main:app --reload --port 8000
```

✅ Backend runs at: **http://localhost:8000**
📖 API Docs at: **http://localhost:8000/docs**

---

### Step 2 — Frontend (React + Vite)

Open a **new terminal**:

```bash
cd frontend
npm install
npm run dev
```

✅ Frontend runs at: **http://localhost:5173**

---

## ⚡ VS Code One-Click Run

1. Open the `password_checker` folder in VS Code
2. Press **Ctrl+Shift+B** → choose **"🚀 Start Full Stack"**
   - This starts both backend and frontend simultaneously

Or use **Run & Debug** (F5) → select **"Full Stack (Backend + Frontend)"**

---

## 🔍 How Scoring Works (out of 10)

| Criteria                  | Points         |
|---------------------------|----------------|
| Password length           | up to +2.5     |
| Character variety (4 types) | up to +2.5   |
| Entropy (randomness)      | up to +2.0     |
| Common/breached password  | up to −3.0     |
| Keyboard patterns         | up to −1.5     |
| Repeated characters       | up to −1.0     |
| Sequential characters     | up to −0.5     |

### Score Labels
| Score  | Label       |
|--------|-------------|
| 8.5–10 | Exceptional |
| 7–8.4  | Strong      |
| 5–6.9  | Moderate    |
| 3–4.9  | Weak        |
| 0–2.9  | Very Weak   |

---

## 🏢 Context-Specific Rules

| Context  | Min Length | Special Chars | Min Classes |
|----------|-----------|---------------|-------------|
| General  | 8 chars   | Recommended   | 2+          |
| Company  | 14 chars  | Required      | 3+          |
| Resume   | 10 chars  | Recommended   | 2+          |

---

## 📡 API Reference

### `POST /check`
```json
{
  "password": "MyP@ssw0rd!2024",
  "context": "company"
}
```

**Response:**
```json
{
  "score": 8.5,
  "label": "Exceptional",
  "color": "#00e676",
  "issues": [],
  "suggestions": [],
  "bonuses": ["Excellent length (15 characters)", "Contains uppercase letters", ...],
  "breakdown": [
    { "category": "Length", "detail": "15 characters", "ok": true },
    ...
  ],
  "entropy": 95.3
}
```

### `GET /`
Health check — returns `{ "message": "Password Strength Checker API is running ✅" }`

---

## 🛠️ Recommended VS Code Extensions

Install via the Extensions panel or they'll be auto-suggested:
- **Python** (ms-python.python)
- **Pylance** (ms-python.vscode-pylance)
- **Prettier** (esbenp.prettier-vscode)
- **ESLint** (dbaeumer.vscode-eslint)
- **Path Intellisense** (christian-kohler.path-intellisense)
