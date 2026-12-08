
from app.database import Session, engine
from app.models import Matkul

with Session(engine) as db:
    matkul_baru = Matkul(
        kode="IF25-22033",
        nama="Matematika Diskrit",
        sks=4
    )

    db.add(matkul_baru)
    db.commit()

    print("Mata kuliah berhasil ditambahkan!")
