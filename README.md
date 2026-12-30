# Satchel PWA
Independent version of the Satchel study app. Host the files in this directory at any HTTPS static web host (or localhost for development). On iPad, open the link in Safari, tap Share, Add to Home Screen, and Open as Web App. On desktop Chrome or Edge, use Install Satchel when offered.

## Data
Notes, folders, pages, photos, planner and flashcards save in IndexedDB on the current device. To migrate existing notes, use Settings > Storage and backup > Back up everything in the original Satchel, then restore the file in this app. Do not commit personal backup files into this repository. Storage is device-specific and clearing site data may delete notes. Back up regularly.

The main app and tutorial work offline once the first launch and service worker installation finish. PDF import and PDF export need an internet connection on first use to load their external libraries. Cloud sync is not included. The source does not send any notes to Claude.

## Development
The original JavaScript modules are combined in satchel.js. Serve from localhost or HTTPS to enable the service worker. No runtime build step is required.
