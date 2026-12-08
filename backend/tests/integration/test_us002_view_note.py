"""Integration tests for US-002: View a note's full text.

The app has no dedicated note-retrieval endpoint; the backend's only endpoint
is GET /healthz, used here to confirm the backend foundation is reachable
before the note-viewing flow (tested end-to-end) proceeds.
"""

import pytest
from django.test import Client


@pytest.mark.django_db
def test_tc001_backend_is_reachable(client: Client) -> None:
    response = client.get("/healthz")

    assert response.status_code == 200
