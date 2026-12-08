"""The application's URLs: one per path the approved API spec declares."""

from django.urls import path

from app.api.api import healthz

urlpatterns = [
    path("healthz", healthz),
]
