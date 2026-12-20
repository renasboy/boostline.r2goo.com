BOOSTLINE — Version 0.9
=======================

An original, single-player, static browser game. No backend, accounts,
multiplayer, API keys, build step or external dependencies.

PLAY
Open the separate standalone HTML directly in a modern browser.
Or extract this ZIP and serve the files together, for example:
    python3 -m http.server 8000
Then open http://localhost:8000.

PUBLISH
Extract the ZIP and upload all files together to a static web host.
index.html is the game's entry point. Use HTTPS for mobile players.

CONTROLS
Tap anywhere on the game screen, or press Space on desktop.
The first tap starts the race. Further taps boost the car.
Coast into corners, conserve your boosts and beat the clock.
Tap after the result to retry or advance. The single compact HUD
contains sound and fullscreen controls.

CAMPAIGN — 12 CIRCUITS PER ROUND
Launch, Sweeper, Momentum, Hairpin, Overpass, Canyon, Chicane,
Switchbacks, Viaduct, Crossfire, Technical and Finale.

Round 1 (levels 1–12): clean circuits, unchanged driving physics.
Round 2 (levels 13–24): oil puddles reduce grip on bends.
Round 3 (levels 25–36): gravel joins oil; it costs momentum.
Round 4 (levels 37–48): wet road sections add sustained low grip.
Round 5 and later: an extra oil patch and rotating mastery layouts.
Three deterministic mastery layouts alternate after round 5. Their
deadline/boost budgets remain capped to prevent unbounded difficulty.
Within a round, hazards are fixed between attempts and reloads.

Time and boost allocations are calibrated for each circuit; the
deadlines tighten through round 4 and boosts decrease where feasible.
Medal goals are calibrated for individual hazard layouts. Existing
v0.8 circuit/round progress, sound preference and personal bests
remain available on the same origin when browser storage is enabled.

VERSION 0.9
* Start and finish words removed; checkered markings remain.
* Cumulative, clearly visible hazard surfaces introduced only after
  completing all 12 clean circuits.
* Distinct tyre slip, gravel crunch, wet-road sounds and dust/spray.
* Existing crash animations, early boost exhaustion, finish
  celebration, mobile fullscreen and minimal controls retained.
* No random hazards or new steering controls.

VALIDATION
All 84 circuit/layout combinations tested with automated gold-medal
runs. Rapid tap and stop-and-go trials failed all 168 tests.
Controlled physics tests verified oil increases lateral slip and
gravel costs speed; bridge clearance and deterministic placement
tested. Campaign UI tests covered transitions through round 6,
retry, preserved saves, sound graph and mobile canvas rendering.
Real-device audio and difficulty feel still require human playtest.

SOURCE
index.html - game interface
style.css - responsive layout
engine.js - circuit definitions, surface physics and rounds
game.js - drawing, controls, audio, results and campaign progress
package.json - JavaScript module configuration
