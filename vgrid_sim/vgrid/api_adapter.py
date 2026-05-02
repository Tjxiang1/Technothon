from __future__ import annotations

from typing import Any

from .models import MissionState


def get_simulation_snapshot(mission_state: MissionState) -> dict[str, Any]:
    """JSON-compatible payload to feed backend API or frontend dashboard."""
    return mission_state.to_json_dict()


def send_snapshot_to_backend(snapshot: dict[str, Any], endpoint_url: str) -> None:
    """Placeholder backend sender.

    Later integration idea:
    - Uncomment requests import
    - Use requests.post(endpoint_url, json=snapshot, timeout=3)
    - Handle response status and retries
    """

    # Example future implementation:
    # import requests
    # response = requests.post(endpoint_url, json=snapshot, timeout=3)
    # response.raise_for_status()
    print(f"[mock-backend] Snapshot ready for POST to {endpoint_url} (size={len(str(snapshot))} chars)")
