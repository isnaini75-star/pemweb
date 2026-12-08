from app.database import Session, engine
from app.models import Matkul

with Session(engine) as db:
    matkul = (
        db.query(Matkul)
        .filter(Matkul.sks == 3)
        .order_by(Matkul.nama)
        .all()
    )

    for m in matkul:
        print(m.kode, m.nama, m.sks)
