from fastapi import FastAPI, File, UploadFile
import shutil
import os


app=FastAPI()

@app.get("/")
def read_pdf():
    return {"Hello":"world"}

UPLOAD_DIR = "uploads"
os.makedirs(UPLOAD_DIR, exist_ok=True)

@app.post("/upload")
async def upload_file(file: UploadFile = File(...)):
    file_path = os.path.join(UPLOAD_DIR, file.filename)

    # Save uploaded file
    with open(file_path, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)

    return {"filename": file.filename, "path": file_path, "status": "uploaded successfully"}