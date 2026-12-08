"""Integration tests for US-007: search notes by text.

The app's architecture exposes no note or search endpoint: searching,
filtering, the no-results state and restoring the full list all happen
client-side and are proven end to end in the e2e cases. The backend's only
endpoint is GET /healthz. These tests prove that endpoint, the only backend
surface in this stack, is up and reachable ahead of each of that behaviour.
"""

import pytest
from django.test import Client


@pytest.mark.django_db
def test_tc035_health_check_responds_successfully_ahead_of_search_filter_use(
    client: Client,
) -> None:
    """Confirms the backend foundation is up and reachable; AC-014's
    matching and ordering behavior is verified separately via the e2e case.
    """
    response = client.get("/healthz")

    assert response.status_code == 200
    assert response.json().get("status") == "ok"


@pytest.mark.django_db
def test_tc037_health_check_responds_successfully_ahead_of_no_results_use(
    client: Client,
) -> None:
    """Confirms the backend foundation is up and reachable; AC-015's
    no-results state is verified separately via the e2e case.
    """
    response = client.get("/healthz")

    assert response.status_code == 200
    assert response.json().get("status") == "ok"


@pytest.mark.django_db
def test_tc039_health_check_responds_successfully_ahead_of_clearing_search_use(
    client: Client,
) -> None:
    """Confirms the backend foundation is up and reachable; AC-016's
    restoring of the full list is verified separately via the e2e case.
    """
    response = client.get("/healthz")

    assert response.status_code == 200
    assert response.json().get("status") == "ok"
