BOOSTLINE — Version 0.16
========================

Original single-player static browser game. No backend, accounts,
multiplayer, API keys, build step or external dependencies.

PLAY
Open the separate standalone HTML directly in a modern browser.
Or extract this ZIP and serve the files together, for example:
    python3 -m http.server 8000
Then open http://localhost:8000.

PUBLISH
Extract the ZIP and upload all files together (including assets/)
to a static web host. index.html is the game's entry point.
Use HTTPS for mobile players.

OPENING SPLASH
The selected cinematic sunset artwork is provided in portrait and
matching landscape orientations. The image is fitted on screen so
the title, truck and tap prompt remain visible. Tap the splash once
to see your circuit, then tap to race as before. Keyboard Space
also dismisses the splash. The opening screen is not shown between
circuits or retries. The splash tap is silent and never uses a boost. The first
race tap starts the engine audio, if sound is enabled. Both images are locally bundled and compressed.
The standalone HTML embeds these assets, so it remains one file.

CONTROLS
Tap anywhere on the game screen, or press Space on desktop.
The first race tap starts the race. Further taps boost the car.
Coast into corners, conserve your boosts and beat the clock.
Tap after the result to return to the ready screen for a retry
or the next circuit. That tap never spends a boost or starts audio.
Tap again to start the race. The single compact HUD contains sound
and fullscreen controls.

CAMPAIGN — 12 CIRCUITS PER ROUND
Launch, Sweeper, Momentum, Hairpin, Overpass, Canyon, Chicane,
Switchbacks, Viaduct, Crossfire, Technical and Finale.

Round 1 (levels 1–12): clean circuits.
Round 2 (levels 13–24): slippery oil on corner approaches.
Round 3 (levels 25–36): gravel joins oil; it costs momentum on straights.
Round 4 (levels 37–48): mud combines drag and low grip in turns.
Round 5 and later: an extra oil patch and rotating mastery layouts.
Three deterministic mastery layouts alternate after round 5. Their
deadline/boost budgets remain capped to prevent unbounded difficulty.
Within a round, hazards are fixed between attempts and reloads.

Time and boost allocations and medal goals are unchanged from 0.10.
Existing campaign position, sound preference and personal bests
remain available on the same origin when storage is enabled.

VERSION 0.16
* Actual truck paint deepens to a richer, darker green when an
  accepted boost occurs. Smooth build and recovery, no outline,
  halo, screen-wide flash or extra particles. Rapid taps sustain
  the color rather than producing repeated abrupt flashes.
* A small waving hand emerges from the truck's side window on
  victory, then withdraws before the result overlay. The lamps
  are slightly larger and brighten with a small warm spill,
  synchronized with the existing honk or three-part motor rev.
* All finish sounds remain unchanged. The ordinary horn-only
  celebration is held for roughly one second to show the wave.
  Reduced-motion preference disables the new animated cues.
* Physics, 12 circuits, hazards, medal timing, boost budgets,
  campaign progression and silent navigation are unchanged.

VERSION 0.15
* A soft, local truck-outline glow confirms a real boost. Repeated
  taps sustain the glow instead of restarting a bright flash.
* The existing honk-honk is unchanged; rev victories now have two
  short growls and a longer, more expressive final throttle burst.
* The truck's headlights gently brighten in sync with each victory
  sound, including in muted mode. The circuit remains visible
  until the short celebration ends, before the result is shown.
* Both new visual cues respect the reduced-motion preference.
  No screen-wide boost flash or new permanent controls.
* All driving physics, levels, obstacles, times and boost budgets
  are unchanged. Retry and advance remain silent navigation.

VERSION 0.14
* Solid rail collision corridors on bridge decks and underpass
  approaches. A truck cannot keep driving beside a bridge; it
  crashes on the rail or at the blocked entrance. Short, in-place
  crash animation prevents the vehicle from sliding off the deck.
* Visible underpass barriers clarify the restricted path.
* Normal off-road recovery remains unchanged everywhere else.
* Removed the bright tap-triggered boost streak and green particles,
  browser tap highlight, pulsing timer, screen-edge urgency glow,
  and splash press-brightness effect. Timer warning is static amber;
  audio countdown and boost bark remain.
* The existing trophy flourish is a single, restrained animation
  respecting reduced-motion preference. The visual changes reduce
  unnecessary flashing; they are not medical or WCAG certification.
* 84 gold-medal layout simulations, 168 naive strategy failures,
  28 side-rail impacts, 14 blocked entries and 14 legal bridge passes
  verified. Same circuit layouts, deadlines and boost budgets.

VERSION 0.13
* Successful circuits alternate a friendly two-part car horn and
  a cheerful engine rev, respecting the existing sound toggle.
* Completing all twelve circuits triggers a distinct trophy bounce
  with mint and gold sparkles and a special horn/rev combination.
* Round celebration plays briefly before advancing; reduced-motion
  preferences suppress the animation. No additional messages or controls.
* Core driving physics, circuits, artwork, progression and retry
  behavior are unchanged.

VERSION 0.12
* Splash dismissal and retry/next-circuit navigation are silent.
* A retry returns to the ready state with all boosts and full time.
* The following explicit tap starts the race and engine audio.

VERSION 0.11
* Original selected sunset pickup artwork, with a matching wide
  companion image and a short opening fade. Supports reduced motion.
* Brief vibration for crash and medal/finish on capable browsers
  and devices. Unsupported or restricted vibration is silently skipped.
* Subtle low pulse when coasting toward the end with no boosts left,
  only when sound is enabled.
* No redraw loop while the opening splash is being displayed.
* Physics, 12 circuits, round tuning, obstacles, tyre trails, mud
  spray, crash/finish animations and all in-race controls unchanged.

No deployment included. Real-device sound and vibration behavior
still require human playtest.

SOURCE
index.html - game interface and splash
style.css - responsive layout
engine.js - circuit definitions, surface physics and rounds
game.js - drawing, controls, audio, results and campaign progress
assets/ - compressed original artwork
package.json - JavaScript module configuration
