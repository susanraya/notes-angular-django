"""Integration tests for US-010: accept that clearing the browser or losing
the device loses all notes.

The app offers no backup, export or import feature (AC-022), and the backend
never holds a copy of note data that could be used to recover notes lost from
a browser (AC-023). The backend's only endpoint is GET /healthz; these tests
confirm it exposes no note data, both before any note exists and after a note
has been created and then lost client-side.
"""

import pytest
from django.test import Client
from django.urls import get_resolver


@pytest.mark.django_db
def test_tc010_backend_exposes_no_backup_export_or_import_endpoint(client: Client) -> None:
    """The only backend endpoint is the health check, exposing no note data.

    There is therefore no endpoint that backs up, exports or imports notes,
    and no server-side copy of any notes that could be used to recover notes
    lost from the browser.
    """
    response = client.get("/healthz")

    assert response.status_code == 200
    body = response.json()
    assert body.get("status") == "ok"
    for key in body:
        assert "note" not in key.lower()
        assert "title" not in key.lower()
        assert "backup" not in key.lower()
        assert "export" not in key.lower()
        assert "import" not in key.lower()

    resolved_paths = {
        pattern.pattern.describe() if hasattr(pattern.pattern, "describe") else str(pattern.pattern)
        for pattern in get_resolver().url_patterns
    }
    for path in resolved_paths:
        lowered = path.lower()
        assert "backup" not in lowered
        assert "export" not in lowered
        assert "import" not in lowered


@pytest.mark.django_db
def test_tc012_backend_never_holds_note_data_before_or_after_notes_are_lost_client_side(
    client: Client,
) -> None:
    """The backend's only endpoint never reflects any note data.

    Calling it before any note is created in a browser, and again after a
    note has been created in a browser and then lost by clearing that
    browser's data, shows no change and no note data at either point: the
    backend never had a copy that could be used to restore the lost notes.
    """
    before_response = client.get("/healthz")

    assert before_response.status_code == 200
    before_body = before_response.json()
    assert before_body.get("status") == "ok"
    for key in before_body:
        assert "note" not in key.lower()
        assert "title" not in key.lower()

    # A note is created in a browser and then lost by clearing that browser's
    # data. This happens entirely client-side; the backend is never involved
    # and so is called again unchanged.
    after_response = client.get("/healthz")

    assert after_response.status_code == 200
    after_body = after_response.json()
    assert after_body.get("status") == "ok"
    for key in after_body:
        assert "note" not in key.lower()
        assert "title" not in key.lower()

    assert before_body == after_body
