from sqlalchemy import CheckConstraint, ForeignKey, Identity, Integer, String
from sqlalchemy.orm import Mapped, mapped_column, relationship

from database import Base


class Kategori(Base):
    __tablename__ = "kategori"

    id: Mapped[int] = mapped_column(
        Integer, Identity(always=True), primary_key=True
    )
    nama: Mapped[str] = mapped_column(String(50), nullable=False, unique=True)

    items: Mapped[list["Item"]] = relationship(back_populates="kategori")


class Item(Base):
    __tablename__ = "item"
    __table_args__ = (
        CheckConstraint("harga_tiket >= 0", name="item_harga_tiket_check"),
    )

    id: Mapped[int] = mapped_column(
        Integer, Identity(always=True), primary_key=True
    )
    judul: Mapped[str] = mapped_column(String(150), nullable=False)
    kategori_id: Mapped[int] = mapped_column(
        ForeignKey("kategori.id", name="fk_kategori"),
        nullable=False,
    )
    kabupaten: Mapped[str] = mapped_column(String(100), nullable=False)
    harga_tiket: Mapped[int] = mapped_column(Integer, nullable=False)
    jam_buka: Mapped[str] = mapped_column(String(50), nullable=False)

    kategori: Mapped["Kategori"] = relationship(back_populates="items")
