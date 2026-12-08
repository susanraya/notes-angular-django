"""Integration tests for US-012: use the app free of charge.

The app's architecture exposes no note create, view, edit, delete or search
endpoints: every note action happens client-side and is proven end to end in
the e2e cases. The backend's only endpoint is GET /healthz. This test proves
that endpoint, the only backend surface in this stack, exposes no payment,
subscription or billing functionality or data (AC-027).
"""

import pytest
from django.test import Client
from django.urls import get_resolver


@pytest.mark.django_db
def test_tc004_backend_has_no_payment_subscription_or_billing_endpoint_or_data(
    client: Client,
) -> None:
    """The backend's only endpoint responds successfully with no payment,
    subscription or billing content.

    No request body and no payment or billing headers are sent, and no
    authentication or payment token is supplied.
    """
    response = client.get("/healthz")

    assert response.status_code == 200
    body = response.json()
    assert body.get("status") == "ok"
    for key, value in body.items():
        lowered_key = str(key).lower()
        assert "payment" not in lowered_key
        assert "subscription" not in lowered_key
        assert "billing" not in lowered_key
        lowered_value = str(value).lower()
        assert "payment" not in lowered_value
        assert "subscription" not in lowered_value
        assert "billing" not in lowered_value

    resolved_paths = {
        pattern.pattern.describe() if hasattr(pattern.pattern, "describe") else str(pattern.pattern)
        for pattern in get_resolver().url_patterns
    }
    for path in resolved_paths:
        lowered = path.lower()
        assert "payment" not in lowered
        assert "subscription" not in lowered
        assert "billing" not in lowered
