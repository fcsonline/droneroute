## Summary

Add a button in the Waypoints section header to reverse the waypoint sequence so a mission can be flown in the opposite direction along the same path.

## Changes

- Add `reverseWaypoints` action to `useMissionStore` that reverses the waypoint array, re-indexes waypoints, remaps `selectedWaypointIndices` and `lastSelectedWaypointIndex`, and marks the mission dirty
- Add a "Reverse waypoint order" ghost icon button (`ArrowRightLeft`) to the Waypoints section header in the sidebar, disabled when fewer than 2 waypoints exist
- Guard `WaypointList` inline editor state so reversing waypoint order never leaves an open editor pointing at the wrong waypoint
- Update `specs/mission-planning.md` with the reverse waypoint order capability
