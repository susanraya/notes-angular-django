"""Integration tests for US-009: use the app with no login or account.

Covers AC-021: the backend applies no per-caller access check, so every
caller -- with or without credentials -- gets the same answer.
"""

import secrets

import pytest
from django.test import Client


@pytest.mark.django_db
def test_tc008_backend_ignores_credentials_and_applies_no_access_check(
    client: Client,
) -> None:
    """The health endpoint answers identically with or without credentials.

    This shows there is no authentication gate separating one caller's
    access from another's: the backend does not check, and does not need,
    any login, account or token.
    """
    first_response = client.get("/health")

    assert first_response.status_code == 200

    bogus_token = secrets.token_urlsafe(16)
    second_response = client.get(
        "/health",
        HTTP_AUTHORIZATION=f"Bearer {bogus_token}",
    )

    assert second_response.status_code == 200
    assert second_response.json() == first_response.json()
