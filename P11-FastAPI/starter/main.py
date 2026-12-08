from fastapi import FastAPI, HTTPException, Response
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

app = FastAPI(title="API KRS")

# TODO tingkat 3: CORSMiddleware untuk http://localhost:3000

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

DATA: list[dict] = [
    {"kode": "IF25-22014", "nama": "Pengembangan Aplikasi Web", "sks": 3},
    {"kode": "IF25-22017", "nama": "Pengembangan Aplikasi Mobile", "sks": 3},
    {"kode": "IF25-21012", "nama": "Basis Data", "sks": 3},
    {"kode": "IF25-21099", "nama": "Kerja Praktik", "sks": 2},
    {"kode": "IF25-22020", "nama": "Pemrograman Lanjut", "sks": 4},
    {"kode": "IF25-22021", "nama": "Kecerdasan Buatan", "sks": 4},
    {"kode": "IF25-22022", "nama": "Data Mining", "sks": 4},
    {"kode": "IF25-22023", "nama": "Dasar Rekayasa Perangkat Lunak", "sks": 4},
    {"kode": "IF25-22024", "nama": "Algoritma dan struktur data", "sks": 4},
    {"kode": "IF25-22025", "nama": "Matematika Diskrit", "sks": 4},
]

class MatkulIn(BaseModel):
    kode: str = Field(min_length=3, max_length=20)
    nama: str = Field(min_length=3, max_length=100)
    sks: int = Field(ge=1, le=6)

class MatkulOut(BaseModel):
    kode: str
    nama: str
    sks: int

@app.get("/")
def beranda():
    return {"pesan": "API KRS berjalan"}

# TODO 1: GET /matkul dengan query sks (opsional) dan batas (bawaan 5 + A)
@app.get("/matkul")
def daftar_matkul(sks: int | None = None, batas: int = 10):
    hasil = DATA

    if sks is not None:
        hasil = [m for m in hasil if m["sks"] == sks]

    return hasil[:batas]

# TODO 2: GET /matkul/{kode}, 404 bila tidak ada
@app.get("/matkul/{kode}")
def detail_matkul(kode: str):
    for matkul in DATA:
        if matkul["kode"] == kode:
            return matkul

    raise HTTPException(status_code=404, detail="Mata kuliah tidak ditemukan")

@app.get("/halo/{nama}")
def halo(nama: str):
    return {"pesan": f"Halo, {nama}!"}

# TODO 3: model MatkulIn dan POST /matkul (201, 409 bila kode sudah ada)
@app.post("/matkul", response_model=MatkulOut, status_code=201)
def tambah_matkul(matkul: MatkulIn):
    for data in DATA:
        if data["kode"] == matkul.kode:
            raise HTTPException(
                status_code=409,
                detail="Kode mata kuliah sudah tersedia"
            )

    data_baru = matkul.model_dump()
    DATA.append(data_baru)

    return data_baru

# TODO 4: PUT /matkul/{kode} dan DELETE /matkul/{kode} (204)
@app.put("/matkul/{kode}", response_model=MatkulOut)
def ubah_matkul(kode: str, matkul: MatkulIn):
    for i, data in enumerate(DATA):
        if data["kode"] == kode:
            DATA[i] = {
                "kode": kode,
                "nama": matkul.nama,
                "sks": matkul.sks
            }
            return DATA[i]

    raise HTTPException(
        status_code=404,
        detail="Mata kuliah tidak ditemukan"
    )

@app.delete("/matkul/{kode}", status_code=204)
def hapus_matkul(kode: str):
    for i, data in enumerate(DATA):
        if data["kode"] == kode:
            DATA.pop(i)
            return Response(status_code=204)

    raise HTTPException(
        status_code=404,
        detail="Mata kuliah tidak ditemukan"
    )