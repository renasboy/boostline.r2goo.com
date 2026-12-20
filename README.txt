BOOSTLINE — Version 0.10
========================

Original single-player static browser game. No backend, accounts,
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
Round 2 (levels 13–24): slippery oil on corner approaches.
Round 3 (levels 25–36): gravel joins oil; it costs momentum on straights.
Round 4 (levels 37–48): mud combines drag and low grip in turns.
Round 5 and later: an extra oil patch and rotating mastery layouts.
Three deterministic mastery layouts alternate after round 5. Their
deadline/boost budgets remain capped to prevent unbounded difficulty.
Within a round, hazards are fixed between attempts and reloads.

Time and boost allocations are calibrated for each circuit; time
tightens through round 4 and boosts decrease where feasible. Medal
goals are calibrated per hazard layout. Existing campaign position,
sound preference and overall personal bests remain available on the
same origin when local browser storage is enabled; updated hazard
layouts use a new set of layout-specific best times.

VERSION 0.10
* Rounded, translucent, irregular oil puddles with sheen and droplets.
* Stronger grip reduction on oil, plus temporary post-puddle slip.
* Gravel confined to straight sections with a buffer before turns.
* Enhanced speed-dependent gravel resistance.
* Mud replaces wet roads, reducing both grip and speed.
* Oil/mud leave persistent tyre trails through the current attempt.
* Mud droplets fly from the rear wheels; spraying intensifies on boost.
* Surface-specific tyre audio, existing crash/finish animation,
  no-boost game-over, and mobile fullscreen preserved.
* No additional controls, permanent indicators, random hazard locations
  or steering controls.

VALIDATION
All 84 circuit/layout combinations completed automated gold-medal runs.
All 168 rapid-tap and stop-and-go trials failed. Controlled physics
checks demonstrated oil's lingering grip loss, gravel's speed loss,
and mud's simultaneous speed loss and increased lateral slip. Hazard
positions, bridge clearance and deterministic placement were checked.
Campaign UI tested through round 6; portrait canvas frames inspected
for oil tracks, mud spray and mud tyre marks. Real-device sound and
gameplay feel still need human playtesting.

SOURCE
index.html - game interface
style.css - responsive layout
engine.js - circuit definitions, surface physics and rounds
game.js - drawing, controls, audio, results and campaign progress
package.json - JavaScript module configuration
