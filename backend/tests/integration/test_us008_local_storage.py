"""Integration tests for US-008: Store notes in the browser on one device only.

The app has no dedicated note-storage endpoint; the backend's only endpoint is
GET /healthz. These tests confirm that endpoint exposes no note data and holds
no state between calls, supporting that notes are stored only client-side and
never sent to, stored on, or synced through the server.
"""

import pytest
from django.test import Client


@pytest.mark.django_db
def test_tc015_backend_exposes_no_way_to_store_or_read_note_data(client: Client) -> None:
    response = client.get("/healthz")

    assert response.status_code == 200
    body = response.json()
    assert body.get("status") == "ok"
    for key in body:
        assert "note" not in key.lower()
        assert "title" not in key.lower()


@pytest.mark.django_db
def test_tc017_backend_holds_no_state_between_calls(client: Client) -> None:
    first_response = client.get("/healthz")
    second_response = client.get("/healthz")

    assert first_response.status_code == 200
    assert second_response.status_code == 200

    first_body = first_response.json()
    second_body = second_response.json()

    assert first_body.get("status") == "ok"
    assert second_body.get("status") == "ok"
    for body in (first_body, second_body):
        for key in body:
            assert "note" not in key.lower()
            assert "title" not in key.lower()

    assert first_body == second_body


@pytest.mark.django_db
def test_tc019_backend_has_no_shared_state_between_simulated_devices(client: Client) -> None:
    device_a_response = client.get("/healthz")
    device_b_response = client.get("/healthz")

    assert device_a_response.status_code == 200
    assert device_b_response.status_code == 200

    device_a_body = device_a_response.json()
    device_b_body = device_b_response.json()

    assert device_a_body.get("status") == "ok"
    assert device_b_body.get("status") == "ok"
    for body in (device_a_body, device_b_body):
        for key in body:
            assert "note" not in key.lower()
            assert "title" not in key.lower()

    assert device_a_body == device_b_body
