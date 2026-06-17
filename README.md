# 🔍 Natural Language Data Analyst

Plain English mein sawal karo — AI SQL generate karega, insights dega, aur charts banayega.

---

## 🚀 Setup & Run (Step by Step)

### Step 1 — Project download karo
```bash
git clone https://github.com/YOUR_USERNAME/nl-data-analyst.git
cd nl-data-analyst
```

---

### Step 2 — Backend Setup (FastAPI)

```bash
cd backend

# Virtual environment banao
python -m venv venv

# Activate karo
# Windows:
venv\Scripts\activate
# Mac/Linux:
source venv/bin/activate

# Dependencies install karo
pip install -r requirements.txt

# .env file banao
copy .env.example .env       # Windows
# cp .env.example .env       # Mac/Linux
```

Ab `.env` file kholo aur apni **Anthropic API Key** daalo:
```
ANTHROPIC_API_KEY=sk-ant-xxxxxxxxxxxxxxxx
```

API key yahan se milegi: https://console.anthropic.com

Backend run karo:
```bash
uvicorn main:app --reload
```

✅ Backend chal raha hai: http://localhost:8000

---

### Step 3 — Frontend Setup (React)

New terminal kholo:

```bash
cd frontend
npm install
npm start
```

✅ Frontend chal raha hai: http://localhost:3000

---

## 📁 Project Structure

```
nl-data-analyst/
├── backend/
│   ├── main.py              # FastAPI app — API routes
│   ├── requirements.txt     # Python dependencies
│   ├── .env.example         # API key template
│   └── .env                 # Tumhari actual key (git mein nahi jayegi)
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── App.js           # Main React component
│   │   ├── App.css          # Dark theme styles
│   │   ├── index.js         # Entry point
│   │   └── index.css        # Global styles
│   └── package.json
├── .gitignore
└── README.md
```

---

## ✨ Features

- 🗣️ Plain English → SQL query generation
- 📊 Auto bar, line, doughnut charts
- 📋 Data table with results
- 💡 AI-powered insights
- 4 built-in datasets: Sales, Employees, Products, Orders
- Dark theme UI

---

## 🛠 Tech Stack

| Layer     | Technology         |
|-----------|--------------------|
| Frontend  | React 18, Chart.js |
| Backend   | FastAPI (Python)   |
| AI        | Claude (Anthropic) |
| Styling   | Custom CSS         |

---

## 🔧 API Endpoints

| Method | Endpoint    | Description              |
|--------|-------------|--------------------------|
| GET    | /           | Health check             |
| GET    | /datasets   | Available datasets list  |
| POST   | /analyze    | Analyze natural language question |

**POST /analyze body:**
```json
{
  "question": "Top 5 products by revenue",
  "dataset": "sales"
}
```

---

## ⚠️ Common Issues

**Backend start nahi ho raha?**
- Check karo `.env` mein API key sahi hai
- `venv` activate hai?

**Frontend API call fail ho rahi?**
- Backend `localhost:8000` pe chal raha hai?
- CORS error? Backend mein `allow_origins` check karo

---

Made with ❤️ using Claude AI
