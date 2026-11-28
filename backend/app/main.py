from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from typing import Optional  # <-- Добавили импорт
from .data import ORPHAN_DISEASES, MEDICATIONS, SPECIALISTS

app = FastAPI(title="Medguide Orphan API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"],
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/api/diseases")
def list_diseases(q: Optional[str] = None):  
    result = [d for d in ORPHAN_DISEASES if d["id"] != 11]
    if q:
        q_low = q.lower()
        result = [
            d for d in result
            if q_low in d["name"].lower() or q_low in d["icd"].lower()
        ]
    return result

@app.get("/api/diseases/{disease_id}")
def get_disease(disease_id: int):
    for d in ORPHAN_DISEASES:
        if d["id"] == disease_id:
            meds = [m for m in MEDICATIONS if m["id"] in d.get("related_meds", [])]
            specs = [s for s in SPECIALISTS if s["id"] in d.get("related_specs", [])]
            return {**d, "medications": meds, "specialists": specs}
    raise HTTPException(404, "Disease not found")

@app.get("/api/medications")
def list_medications(q: Optional[str] = None, prescription: Optional[str] = None):  
    result = MEDICATIONS
    if q:
        q_low = q.lower()
        result = [
            m for m in result
            if q_low in m["name"].lower() or q_low in (m.get("substance") or "").lower()
        ]
    if prescription:
        result = [m for m in result if m["prescription"] == prescription]
    return result

@app.get("/api/specialists")
def list_specialists(q: Optional[str] = None):  
    result = SPECIALISTS
    if q:
        q_low = q.lower()
        result = [
            s for s in result
            if q_low in s["name"].lower() or q_low in (s.get("description") or "").lower()
        ]
    return result
