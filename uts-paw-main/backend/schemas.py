from pydantic import BaseModel, ConfigDict, Field


class ItemBase(BaseModel):
    judul: str = Field(min_length=1, max_length=150)
    kategori_id: int
    kabupaten: str = Field(min_length=1, max_length=100)
    harga_tiket: int = Field(ge=0)
    jam_buka: str = Field(min_length=1, max_length=50)


class ItemCreate(ItemBase):
    pass


class ItemUpdate(ItemBase):
    pass


class ItemResponse(ItemBase):
    id: int

    model_config = ConfigDict(from_attributes=True)
