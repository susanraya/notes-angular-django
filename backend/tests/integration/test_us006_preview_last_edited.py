"""Integration tests for US-006: See a preview and last-edited time for each note.

The app has no dedicated note-content endpoint; the backend's only endpoint is
GET /healthz. This test confirms that endpoint exposes no note data, supporting
that the preview, last-edited time (AC-012), and the truncation of long note
text (AC-013) shown on the Notes screen are all produced entirely from the
browser's own storage, never served by this API.
"""

import pytest
from django.test import Client


@pytest.mark.django_db
def test_tc048_healthz_reports_healthy_with_no_note_preview_or_truncation_data(
    client: Client,
) -> None:
    response = client.get("/healthz")

    assert response.status_code == 200
    body = response.json()
    assert body.get("status") == "ok"
    for key in body:
        lowered = key.lower()
        assert "note" not in lowered
        assert "preview" not in lowered
        assert "truncat" not in lowered
        assert "edited" not in lowered
        assert "text" not in lowered
