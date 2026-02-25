from fastapi import FastAPI
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse
from starlette.middleware.cors import CORSMiddleware
import os
from pathlib import Path

ROOT_DIR = Path(__file__).parent

app = FastAPI()

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# Serve static files from /app/frontend/public
static_dir = ROOT_DIR.parent / "frontend" / "public"

# Mount static files
app.mount("/static", StaticFiles(directory=str(static_dir)), name="static")

# Serve index.html for root
@app.get("/")
async def serve_index():
    return FileResponse(str(static_dir / "index.html"))

# Serve styles.css
@app.get("/styles.css")
async def serve_styles():
    return FileResponse(str(static_dir / "styles.css"), media_type="text/css")

# Serve script.js
@app.get("/script.js")
async def serve_script():
    return FileResponse(str(static_dir / "script.js"), media_type="application/javascript")

# Health check
@app.get("/api/health")
async def health_check():
    return {"status": "healthy"}
