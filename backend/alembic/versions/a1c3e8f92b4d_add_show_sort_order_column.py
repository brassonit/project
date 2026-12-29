"""add show sort_order column

Revision ID: a1c3e8f92b4d
Revises: fce172897120
Create Date: 2026-12-29 23:40:00.000000
"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa


# revision identifiers, used by Alembic.
revision: str = 'a1c3e8f92b4d'
down_revision: Union[str, None] = 'fce172897120'
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    op.add_column(
        "shows",
        sa.Column("sort_order", sa.Integer(), nullable=False, server_default="0"),
        schema="com",
    )


def downgrade() -> None:
    op.drop_column("shows", "sort_order", schema="com")
