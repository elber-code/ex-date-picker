# Changelog

## 2.0.4

- iOS: the native modal now allows landscape, so it no longer rotates a landscape app to portrait.
- Android: the back button now closes the overlay instead of leaving the screen.
- Checked on Android (foldable emulator) and iOS simulator with Expo 58.

## 2.0.3

- The 12-hour picker includes 12; external date/time values are synchronized, year limits and leap days are respected, scroll ranges refresh, and interrupted overlay closes are cancelled.
- Validate against React 19.3.1 and React Native 0.88.0 with current development tooling.
- Ship working ESM/CommonJS entry points, generated declarations, Spanish documentation, screenshots and MIT license.
- Run type checks, regression tests and builds before packing or publishing.

This entry describes the prepared release; it does not assert that it has been published to npm.
