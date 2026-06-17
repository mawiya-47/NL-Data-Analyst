from fastapi import FastAPI, HTTPException  # type: ignore[import]
from fastapi.middleware.cors import CORSMiddleware  # type: ignore[import]
from pydantic import BaseModel  # type: ignore[import]
import google.generativeai as genai  # type: ignore[import]
from dotenv import load_dotenv  # type: ignore[import]
import os
import json

load_dotenv()
genai.configure(api_key=os.getenv("GEMINI_API_KEY"))
model = genai.GenerativeModel("gemini-1.5-flash")

app = FastAPI(title="NL Data Analyst API")
app.add_middleware(CORSMiddleware, allow_origins=["http://localhost:3000"], allow_methods=["*"], allow_headers=["*"])

DATASETS = {
    "sales": {
        "schema": "sales(id, product, category, revenue, units, region, date)",
        "sample": [
            {"product": "Mobile Phone", "category": "Electronics", "revenue": 450000, "units": 900, "region": "North"},
            {"product": "Laptop", "category": "Electronics", "revenue": 380000, "units": 380, "region": "South"},
            {"product": "Kurta Set", "category": "Fashion", "revenue": 95000, "units": 1900, "region": "West"},
        ]
    },
    "employees": {
        "schema": "employees(id, name, dept, salary, years_exp, location, joined)",
        "sample": [
            {"name": "Arjun Sharma", "dept": "Engineering", "salary": 145000, "years_exp": 8, "location": "Mumbai"},
            {"name": "Priya Mehta", "dept": "Design", "salary": 110000, "years_exp": 5, "location": "Bangalore"},
        ]
    },
    "products": {
        "schema": "products(id, name, category, price, stock, rating, supplier)",
        "sample": [
            {"name": "iPhone 15", "category": "Electronics", "price": 89999, "stock": 250, "rating": 4.7},
            {"name": "Nike Air Max", "category": "Footwear", "price": 8999, "stock": 320, "rating": 4.6},
        ]
    },
    "orders": {
        "schema": "orders(id, customer, product, amount, status, city, created_at)",
        "sample": [
            {"customer": "Rohan G", "product": "Laptop", "amount": 85000, "status": "Delivered", "city": "Mumbai"},
            {"customer": "Kiran R", "product": "Phone", "amount": 45000, "status": "Pending", "city": "Bangalore"},
        ]
    }
}

class QueryRequest(BaseModel):
    question: str
    dataset: str

@app.get("/")
def root():
    return {"message": "NL Data Analyst API is running!"}

@app.get("/datasets")
def get_datasets():
    return {"datasets": list(DATASETS.keys())}

@app.post("/analyze")
def analyze(req: QueryRequest):
    if req.dataset not in DATASETS:
        raise HTTPException(status_code=400, detail="Invalid dataset")
    ds = DATASETS[req.dataset]
    prompt = f"""You are a data analyst. Respond ONLY with a valid JSON object, no markdown, no backticks.

Schema: {ds['schema']}
Sample data: {json.dumps(ds['sample'])}
Question: {req.question}

Return this exact JSON:
{{
  "sql": "SELECT ...",
  "insight": "2-3 sentence insight",
  "metrics": [{{"label":"...", "value":"..."}}],
  "chartType": "bar",
  "chartTitle": "...",
  "chartLabels": ["..."],
  "chartValues": [0],
  "tableColumns": ["col1","col2"],
  "tableRows": [["val1","val2"]]
}}"""
    try:
        response = model.generate_content(prompt)
        text = response.text.replace("```json","").replace("```","").strip()
        return json.loads(text)
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))