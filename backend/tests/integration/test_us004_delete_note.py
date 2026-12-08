"""Integration tests for US-004: delete a note.

Deletion of a note (AC-007) and the delete-confirmation signal (AC-008) are
both handled entirely client-side: the backend holds no note data and exposes
no endpoint for storing, backing up or restoring notes. These tests confirm
the backend's only endpoint, GET /healthz, stays ready and consistent, which
is all the backend contributes to this story.
"""

import pytest
from django.test import Client


@pytest.mark.django_db
def test_tc042_backend_foundation_responds_ready(client: Client) -> None:
    """The backend's readiness check responds 200.

    The architecture exposes no endpoint for storing, backing up or
    restoring notes, matching the client-side-only deletion behaviour.
    """
    response = client.get("/healthz")

    assert response.status_code == 200


@pytest.mark.django_db
def test_tc045_backend_stays_consistently_ready_across_repeated_checks(client: Client) -> None:
    """Repeated readiness checks consistently return status 200.

    There is no endpoint involved in the delete-confirmation flow, which is
    handled entirely by the client.
    """
    first_response = client.get("/healthz")
    assert first_response.status_code == 200

    second_response = client.get("/healthz")
    assert second_response.status_code == 200
    assert second_response.json() == first_response.json()
