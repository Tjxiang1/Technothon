from __future__ import annotations

import json
import time

from vgrid import create_engine, get_simulation_snapshot, send_snapshot_to_backend


def main() -> None:
    engine = create_engine()
    backend_endpoint = "https://example.com/api/vgrid/snapshots"

    total_ticks = 20
    for _ in range(total_ticks):
        mission_state = engine.step()
        snapshot = get_simulation_snapshot(mission_state)

        print(json.dumps(snapshot, indent=2))

        # Keep this line for easy future backend integration.
        # Replace with a feature flag/env check when wiring to real backend.
        send_snapshot_to_backend(snapshot, backend_endpoint)

        time.sleep(1)


if __name__ == "__main__":
    main()
