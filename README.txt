BOOSTLINE — Version 0.6
========================

A standalone, single-player, static browser game. No backend, database,
accounts, multiplayer, API keys, build step or external dependencies.

PUBLISH
1. Extract the ZIP.
2. Upload the files together to your static web hosting folder.
   index.html is the game's entry point.
3. Open the public HTTPS address on your phone or desktop browser.

PLAY LOCALLY
Open the separate standalone HTML file in a browser. Alternatively,
run a local server from the extracted ZIP folder:
    python3 -m http.server 8000
Then open http://localhost:8000.

CONTROLS
Tap anywhere on the game screen, or press Space on desktop.
The first tap starts a race. Further taps boost the car.
Coast into corners, conserve your boosts, and beat the clock.
After a failure, tap to retry. After completing a level, tap to see
the next circuit, then tap to race it.
Sound and fullscreen commands sit in the single top HUD.

CAMPAIGN
Six circuits: Momentum, Hairpin, Chicane, Overpass, Technical, Crossfire.
Overpass has one layered crossing, and Crossfire has two.
Circuit progression, personal bests and sound preference are saved
locally in your browser when storage is available. Completing the last
circuit lets you start the campaign again. No circuit selector,
restart button or bottom controls.

SOURCE
index.html - game interface
style.css  - responsive layout
engine.js  - circuit definitions and unchanged core driving physics
game.js    - drawing, controls, sound, medals and campaign progress
package.json - JavaScript module configuration for local development

All six circuits were validated with automated driving simulations.
The UI/progression logic and portrait course rendering were tested.
Medal times are initial tuning values; verify the new layout and tracks
on physical phones and your target browsers before public release.
