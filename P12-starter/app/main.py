from fastapi import FastAPI, HTTPException, Depends
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from sqlalchemy.orm import Session

from app.database import get_db
from app.models import Matkul

app = FastAPI(title="API KRS dengan PostgreSQL")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class MatkulIn(BaseModel):
    kode: str = Field(min_length=3, max_length=12)
    nama: str = Field(min_length=3, max_length=100)
    sks: int = Field(ge=1, le=6)


class MatkulOut(BaseModel):
    kode: str
    nama: str
    sks: int


@app.get("/")
def beranda():
    return {"pesan": "API KRS dengan PostgreSQL berjalan"}


# TODO: GET /matkul dan POST /matkul memakai basis data (409 bila kode sudah ada)
@app.get("/matkul", response_model=list[MatkulOut])
def daftar_matkul(
    sks: int | None = None,
    batas: int = 10,
    db: Session = Depends(get_db)
):
    query = db.query(Matkul)

    if sks is not None:
        query = query.filter(Matkul.sks == sks)

    return query.order_by(Matkul.id).limit(batas).all()


@app.post("/matkul", response_model=MatkulOut, status_code=201)
def tambah_matkul(
    matkul: MatkulIn,
    db: Session = Depends(get_db)
):
    data_lama = db.query(Matkul).filter(
        Matkul.kode == matkul.kode
    ).first()

    if data_lama:
        raise HTTPException(
            status_code=409,
            detail="Kode mata kuliah sudah tersedia"
        )

    data_baru = Matkul(**matkul.model_dump())

    db.add(data_baru)
    db.commit()
    db.refresh(data_baru)

    return data_baru
