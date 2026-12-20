BOOSTLINE — Version 0.5
========================

This is a standalone, single-player, static browser game. No backend,
database, accounts, API keys, build step or external dependencies.

PUBLISH
1. Extract the ZIP.
2. Upload the files together to your static web hosting folder.
   index.html is the game's entry point.
3. Open the public HTTPS URL in your phone or desktop browser.

To play locally, use the separate standalone HTML file in a browser,
or run a local server from the extracted folder:
    python3 -m http.server 8000
Then open http://localhost:8000.

FEATURES
Three circuits with bronze, silver and gold medal goals. Personal bests
and sound preferences are stored locally on the device. The compact
interface prioritizes the circuit, especially in mobile portrait view.
Tap the track, use BOOST or press Space on desktop. Press R or Restart
to reset. Circuit selection is accessible from the menu between races.
The fullscreen button uses an expanded view when native fullscreen
is unavailable.

SOURCE
index.html - game interface
style.css  - responsive layout
engine.js  - circuit definitions and driving physics
game.js    - drawing, controls, sound, medals and local records
package.json - JavaScript module configuration for local development

The underlying driving physics are unchanged from v0.4. The v0.5
layout has passed interaction and syntax checks, but should be
verified on physical phones and browsers before a public release.
