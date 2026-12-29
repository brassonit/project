"""add user verification_token_expires_at column

Revision ID: b7d4f1a6c3e2
Revises: a1c3e8f92b4d
Create Date: 2026-12-29 23:55:00.000000
"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa


# revision identifiers, used by Alembic.
revision: str = 'b7d4f1a6c3e2'
down_revision: Union[str, None] = 'a1c3e8f92b4d'
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    op.add_column(
        "users",
        sa.Column("verification_token_expires_at", sa.DateTime(), nullable=True),
        schema="com",
    )


def downgrade() -> None:
    op.drop_column("users", "verification_token_expires_at", schema="com")
