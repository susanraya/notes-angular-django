"""Integration tests for US-005: See all notes in a most-recently-edited-first list.

Notes are stored client-side only and are never sent to the server, so the
only backend touchpoint for this story is GET /healthz. List ordering, the
empty state, and usability with hundreds to low thousands of notes are all
handled entirely in the browser and are not exercised by this call.
"""

import pytest
from django.test import Client


@pytest.mark.django_db
def test_tc026_backend_is_reachable(client: Client) -> None:
    response = client.get("/healthz")

    assert response.status_code == 200
    body = response.json()
    assert "note" not in str(body).lower()
