BOOSTLINE — Version 0.7
========================

A standalone, single-player, static browser game. No backend, database,
accounts, multiplayer, API keys, build step or external dependencies.

PUBLISH
1. Extract the ZIP, then upload the files together to your static web
   hosting folder. index.html is the game's entry point.
2. Open the public HTTPS address on your phone or desktop browser.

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

CAMPAIGN — 12 CIRCUITS
1. Launch
2. Sweeper
3. Momentum
4. Hairpin
5. Overpass
6. Canyon
7. Chicane
8. Switchbacks
9. Viaduct
10. Crossfire
11. Technical
12. Finale

The six original layouts are retained, with a reordered campaign and
rebalanced deadlines. Six new layouts expand the campaign. All core
driving physics are unchanged. Circuit progression, best times, and
sound preferences are saved locally when browser storage is available.
Version 0.7 uses track-based campaign saving; existing personal best
records remain intact, and new early circuits are available.
Completing the last circuit lets you start the campaign again.

FULLSCREEN & FEEDBACK
Fullscreen and the expanded fallback use a compact HUD overlay and fit
the circuit more closely to the screen. The sound toggle enables boost,
engine, skid, countdown and result sounds. The last three seconds
have rising countdown tones and a subtle warning glow. Skid marks
and dust are purely visual and do not alter the physics.

SOURCE
index.html - game interface
style.css  - responsive layout
engine.js  - circuit definitions and unchanged core driving physics
game.js    - drawing, controls, sound, medals and campaign progress
package.json - JavaScript module configuration for local development

All twelve circuits were validated with automated driving simulations,
including branching checks on overpasses and attainable gold medals.
Campaign UI logic and portrait/fullscreen painting were tested locally.
Difficulty and sound balance still require real-device playtesting.
