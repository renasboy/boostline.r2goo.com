BOOSTLINE — Version 0.8
=======================

An original, single-player, static browser game. No backend, accounts,
multiplayer, API keys, build step or external dependencies.

PLAY
Open boostline-v0.8.html directly in a modern browser.
Or extract boostline-v0.8.zip and serve the files together, for example:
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

CAMPAIGN — 12 CIRCUITS
Launch, Sweeper, Momentum, Hairpin, Overpass, Canyon, Chicane,
Switchbacks, Viaduct, Crossfire, Technical and Finale.

Round 1 retains the version 0.7 circuit layouts, deadlines,
boost allowances, and driving physics. Completing all 12 circuits
advances to the next round with circuit-specific tighter deadlines
and fewer boosts. Round 4 is the mastery tier; later rounds retain
that tier's limits so difficulty doesn't escalate indefinitely.
The round and circuit are saved locally, when browser storage is
available. Legacy v0.7 circuit progress and personal bests migrate
automatically on the same origin. No account is needed.

VERSION 0.8
* Checkered finish stays; FINISH text removed.
* Tighter campaign rounds and medal goals.
* Rougher engine rumble and throttle bark, tyre skid and impact thud.
* Crash slide, visible bonnet/wheel damage and dust, without explosion.
* Car coasts to a stop after a successful finish and medal celebrates.
* No boosts left: race ends when the car has actually stopped.
  A rolling car can still finish using its remaining momentum.
* Round transitions and all core controls stay single-tap.

VALIDATION
All 48 circuit/tier combinations tested with automated gold-medal
runs. Rapid-tap and stop-and-go trials fail in every combination.
UI tests cover crash animation, early boost exhaustion, retry,
medal, round advancement, local persistence, sound graph, and
portrait/fullscreen canvas rendering. Real-device sound and
difficulty feel still need human playtesting.

SOURCE
index.html - game interface
style.css - responsive layout
engine.js - circuit definitions, rounds and driving physics
game.js - drawing, controls, audio, results and campaign progress
package.json - JavaScript module configuration
