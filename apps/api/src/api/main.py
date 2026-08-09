from fastapi import FastAPI

app = FastAPI(title="myapp")


@app.get("/api/health")
def health():
    return {"status": "ok"}
