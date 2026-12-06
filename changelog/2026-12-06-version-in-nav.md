## Summary

Display the application version badge in the sidebar navigation header next to the DroneRoute title.

## Changes

- Added a clickable `v{version}` badge next to the "DroneRoute" title in the sidebar header using the build-time `__APP_VERSION__` constant (falling back to `dev`)
- Clicking the version badge opens the about dialog
