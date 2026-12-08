"""create kategori and item tables

Revision ID: 42c581ec1f21
Revises:
Create Date: 2026-12-08
"""

from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa


revision: str = "42c581ec1f21"
down_revision: Union[str, Sequence[str], None] = None
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    op.create_table(
        "kategori",
        sa.Column(
            "id",
            sa.Integer(),
            sa.Identity(always=True),
            primary_key=True,
        ),
        sa.Column("nama", sa.String(length=50), nullable=False),
        sa.UniqueConstraint("nama"),
    )

    op.create_table(
        "item",
        sa.Column(
            "id",
            sa.Integer(),
            sa.Identity(always=True),
            primary_key=True,
        ),
        sa.Column("judul", sa.String(length=150), nullable=False),
        sa.Column("kategori_id", sa.Integer(), nullable=False),
        sa.Column("kabupaten", sa.String(length=100), nullable=False),
        sa.Column("harga_tiket", sa.Integer(), nullable=False),
        sa.Column("jam_buka", sa.String(length=50), nullable=False),
        sa.CheckConstraint(
            "harga_tiket >= 0",
            name="item_harga_tiket_check",
        ),
        sa.ForeignKeyConstraint(
            ["kategori_id"],
            ["kategori.id"],
            name="fk_kategori",
        ),
    )


def downgrade() -> None:
    op.drop_table("item")
    op.drop_table("kategori")
