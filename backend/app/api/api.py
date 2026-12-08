"""Views for API.

Endpoints the approved API spec declares without naming a component that owns them.

Every view is a stub returning a placeholder. The shape comes from the approved
API spec; the behaviour does not exist yet.
"""

from drf_spectacular.types import OpenApiTypes
from drf_spectacular.utils import extend_schema
from rest_framework.decorators import api_view
from rest_framework.request import Request
from rest_framework.response import Response


@extend_schema(methods=["GET"], operation_id="get_healthz", responses=OpenApiTypes.OBJECT)
@api_view(["GET"])
def healthz(request: Request) -> Response:
    """GET: Health/readiness check for the backend foundation so the deployment is verifiable. Returns no note data."""
    return Response({"status": "ok"})
