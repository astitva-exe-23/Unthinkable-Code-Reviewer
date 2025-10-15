# 🔍 Code Reviewer

AI-powered code review assistant using Google Gemini to analyze code quality, detect issues, and suggest improvements.

By Astitva Singh (22BCE3624)

---

## ✨ Features

- Drag-and-drop file upload (size/type validation)
- Instant AI analysis (Gemini 2.0) with structured markdown report
- Issue severity buckets: Critical, Medium, Minor
- Quality scores: Readability, Maintainability, Performance, Security
- Refactoring and best-practice suggestions
- Syntax-highlighted source preview
- “Previous Reports” dropdown under upload to reopen past analyses
- Clean, centered, dark UI (upload left, report right)
- Modular backend (routes, controllers, services, middleware)

---

## 🧩 Tech Stack

- Frontend: React, Vite, Axios, Framer Motion, Lucide, React Markdown, React Syntax Highlighter
- Backend: Node.js, Express, express-fileupload, dotenv, CORS
- AI: Google Gen AI SDK for JS/TS (`@google/genai`) with Gemini 2.0

---
## 🗂️ Project Structure
```
code-reviewer/
├── backend/
│ ├── src/
│ │ ├── config/
│ │ │ └── gemini.config.js
│ │ ├── controllers/
│ │ │ └── analysis.controller.js
│ │ ├── routes/
│ │ │ └── analysis.routes.js
│ │ ├── services/
│ │ │ ├── gemini.service.js
│ │ │ └── report.service.js
│ │ ├── middleware/
│ │ │ ├── fileUpload.middleware.js
│ │ │ └── errorHandler.middleware.js
│ │ └── app.js
│ ├── server.js
│ └── package.json
│
├── frontend/
│ ├── src/
│ │ ├── components/
│ │ │ ├── FileUpload.jsx
│ │ │ └── Dashboard.jsx
│ │ ├── App.jsx
│ │ ├── App.css
│ │ ├── index.css
│ │ └── main.jsx
│ ├── index.html
│ ├── vite.config.js
│ └── package.json
│
└── README.md
```
---
## Architecture
```mermaid
graph TB
  %% Simple end-to-end architecture
  subgraph Client["Client (React)"]
    UI["Upload & Dashboard UI"]
  end

  subgraph API["Backend (Express)"]
    RT["Routes /api/*"]
    CT["Controllers"]
    MW["Middleware\n(file upload, validation, errors)"]
  end

  subgraph Services["Domain Services"]
    GS["Gemini Service\n(@google/genai)"]
    RS["Report Service\n(create/get/delete/stats)"]
  end

  subgraph External["External"]
    GA["Google Gemini 2.0 API"]
  end

  subgraph Data["Storage"]
    MEM["In-Memory Reports"]
  end

  %% Flows (quoted labels to avoid parse errors)
  UI -->|"POST /api/analyze (multipart)"| RT
  UI -->|"GET /api/reports"| RT
  UI -->|"GET/DELETE /api/reports/:id"| RT
  RT --> CT
  CT --> MW
  CT --> GS
  CT --> RS
  GS -->|"generateContent()"| GA
  RS --> MEM

  %% Styling (optional)
  classDef c1 fill:#8b5cf6,stroke:#2b2b2b,color:#fff;
  classDef c2 fill:#06b6d4,stroke:#2b2b2b,color:#fff;
  classDef c3 fill:#10b981,stroke:#2b2b2b,color:#fff;
  classDef c4 fill:#f59e0b,stroke:#2b2b2b,color:#1f1f1f;
  classDef c5 fill:#1f2937,stroke:#2b2b2b,color:#e5e7eb;

  class UI c1
  class RT,CT,MW c2
  class GS,RS c3
  class GA c4
  class MEM c5
```
---
## Quick Start
Prerequisites

Node.js 18+ and npm

Google Gemini API key (from AI Studio)

Clone

git clone https://github.com/your-username/code-reviewer.git

cd code-reviewer

Backend

cd backend

npm install

Create .env:
GEMINI_API_KEY=your_api_key_here
PORT=5000

npm run dev

Runs at http://localhost:5000

Frontend

cd ../frontend

npm install

npm run dev

Opens at http://localhost:5173

