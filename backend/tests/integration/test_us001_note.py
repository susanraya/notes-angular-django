"""Integration tests for US-001: Create a plain-text note.

The app has no dedicated note-storage endpoint; the backend's only endpoint is
GET /healthz, used to confirm the backend foundation is reachable and ready
before the note-creation flow (tested end-to-end) proceeds.
"""

import pytest
from django.test import Client


@pytest.mark.django_db
def test_tc021_backend_is_healthy_and_ready_before_note_creation(client: Client) -> None:
    response = client.get("/healthz")

    assert response.status_code == 200
