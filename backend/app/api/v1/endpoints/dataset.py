from pathlib import Path
import shutil

from fastapi import APIRouter, File, UploadFile

from app.services.dataset_service import DatasetService

router = APIRouter(
    prefix="/api/v1/datasets",
    tags=["Datasets"]
)

UPLOAD_DIR = Path("uploads")
UPLOAD_DIR.mkdir(exist_ok=True)


@router.post("/upload")
async def upload_dataset(file: UploadFile = File(...)):

    file_path = UPLOAD_DIR / file.filename

    with open(file_path, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)

    analysis = DatasetService.analyze_dataset(file_path)

    return {
        "success": True,
        **analysis
    }