"""add deskripsi to matkul

Revision ID: 2424e1fe4150
Revises: f8353ac17acf
"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa

revision: str = '2424e1fe4150'
down_revision: Union[str, Sequence[str], None] = 'f8353ac17acf'
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    op.add_column(
        'matkul',
        sa.Column('deskripsi', sa.Text(), nullable=True)
    )


def downgrade() -> None:
    op.drop_column('matkul', 'deskripsi')
