
from app.database import Session, engine
from app.models import Matkul

with Session(engine) as db:
    matkul_baru = Matkul(
        kode="IF25-22031",
        nama="Pemrograman Berbasis Objek",
        sks=3
    )

    db.add(matkul_baru)

    print("Mata kuliah berhasil ditambahkan!")
    