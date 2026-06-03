"""
FastAPI application entry point.
"""

import os
import sys

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles

from database import init_db
from routers import questions, sessions, wrong_book, stats

app = FastAPI(
    title="AI知识刷题系统 API",
    version="1.0.0",
    description="AI基础知识练习与考试系统"
)

# CORS — allow all origins for LAN/WeChat access
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Register routers
app.include_router(questions.router, prefix="/api")
app.include_router(sessions.router, prefix="/api")
app.include_router(wrong_book.router, prefix="/api")
app.include_router(stats.router, prefix="/api")


@app.on_event("startup")
def startup():
    """Initialize database on startup."""
    init_db()


@app.get("/api/health")
def health_check():
    """Health check endpoint."""
    return {"status": "ok", "version": "1.0.0"}


# In production, serve frontend static files
FRONTEND_DIST = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "frontend", "dist")
if os.path.exists(FRONTEND_DIST):
    @app.get("/{full_path:path}")
    async def serve_frontend(full_path: str):
        """Serve frontend static files for SPA routing."""
        import os as _os
        file_path = _os.path.join(FRONTEND_DIST, full_path)
        if _os.path.isfile(file_path):
            from fastapi.responses import FileResponse
            return FileResponse(file_path)
        # SPA fallback
        index_path = _os.path.join(FRONTEND_DIST, "index.html")
        if _os.path.isfile(index_path):
            from fastapi.responses import FileResponse
            return FileResponse(index_path)
        from fastapi.responses import JSONResponse
        return JSONResponse({"detail": "Frontend not found"}, status_code=404)

    # Mount static assets
    app.mount("/assets", StaticFiles(directory=os.path.join(FRONTEND_DIST, "assets")), name="assets")


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
