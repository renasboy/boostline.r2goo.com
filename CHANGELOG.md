# Boostline — Changelog

All notable changes to Boostline, from the first retained prototype (v0.4) to the final v1.0 release.

This history was reconstructed from the game's development conversation and release descriptions. It is not a source-code diff or an exact Git history. Version numbers follow the original downloadable releases; the later vehicle-art revision keeps the same v1.0 label.

## [1.0] — Stable release

### Added
- Final browser-tab favicon and mobile home-screen shortcut icon featuring the green pickup.
- Polished document metadata, explicit release-version metadata, publishing instructions, privacy and local-storage notes, and development history.
- Complete standalone HTML and self-contained ZIP publishing package, with no build step or external dependencies.

### Changed
- Froze the tested v0.16 gameplay, progression, obstacles, interface and sound design for the first stable release.
- Refined the main pickup graphic in a subsequent revision under the same 1.0 version number:
  - Shaded metallic bodywork, raised side rails, sculpted bonnet and separate panels give the truck depth.
  - Recessed open pickup bed with ridges, cab, windshield, side and rear glass.
  - Chunky tires with recessed sidewalls and tread grooves, mirrors, bumpers, grille, separate headlights and tail lamps.
  - Tight contact shadow beneath the vehicle.
  - Cached high-resolution sprite variants for efficient mobile rendering and smooth green paint feedback.
- Updated the browser and shortcut icons to match the redesigned truck.

### Preserved
- Original driving footprint, collision physics, twelve circuits, round progression, medals, time limits and boost budgets.
- The darker-green boost cue, visible crash damage, mud marks, victory wave, synchronized headlights, horn and three-part victory rev.
- Existing browser-local progress and sound preference on the same origin.
- Mobile-first, single-player design: no accounts, ads, purchases, multiplayer, currencies or upgrades.

### Validation
- Final regression checks covered driving, campaign advancement, bridge collisions, boost exhaustion, retry, saved progress, audio scheduling, reduced-motion behavior, and mobile-sized canvas rendering.
- Recorded engine tests completed 84 gold-medal circuit/layout runs, while all 168 rapid-tap and stop-and-go trials failed as intended.
- Real-device testing on the target mobile and desktop browsers remains recommended before public hosting.

## [0.16] — Richer paint and victory personality

### Changed
- Replaced the external boost halo with an actual change in the truck's body paint: a deeper, more saturated green confirms an accepted boost.
- Smoothed the transition into and out of the paint color; rapid tapping sustains it rather than repeatedly flashing.
- Enlarged the headlight lenses slightly and added a short, warm local light spill so the celebration is easier to see on phones.

### Added
- A small waving hand emerges from the truck's side window on victory, waves, and withdraws before the result overlay.
- The horn-only celebration remains visible for about a second to show the wave.
- The wave, paint transition and headlight animation respect the reduced-motion preference.

### Preserved
- The honk-honk, three-part motor rev, trophy flourish, physics and all campaign tuning.
- Quiet retry and next-circuit navigation, with no automatic boost spent.

## [0.15] — Expressive engine celebrations and local visual feedback

### Changed
- Replaced the short victory rev with three distinct engine bursts: **VRUM, VRUM, VRUUUMM**.
- Layered and shaped the victory engine sound to make it stronger, rougher and more distinct from the ordinary racing motor.
- Delayed the result overlay until the short victory cue completes, so its sound and visuals are not obscured.

### Added
- Soft, localized outline glow around the truck to acknowledge a successful boost without flashing the entire screen.
- Smooth rise and decay; repeated taps extend the glow rather than restarting it abruptly.
- Headlights gently brighten in rhythm with the two horn notes or three motor revs, including when sound is muted.
- New animations honor the reduced-motion setting.

### Preserved
- Existing two-part horn, trophy, interface, physics, obstacles and timing.

## [0.14] — Bridge safety and restrained visual effects

### Fixed
- Added solid collision corridors and rails on elevated bridges and underpass approaches.
- A truck can no longer drive beside a bridge as if floating in mid-air and then re-enter the road.
- Excessive speed into a bridge boundary or an off-track bridge entrance now produces a rail collision and a short, in-place crash.
- Normal off-road recovery remains available elsewhere on the track.
- Added visible underpass barriers to clarify the restricted path.

### Removed
- Bright tap-triggered boost streaks and green boost particles.
- Browser tap-highlight flash, pulsing timer, screen-edge urgency glow, and splash press-brightness effect.

### Changed
- Timer urgency uses a steady amber warning rather than a flashing screen effect.
- Retained sound feedback and the countdown, with a restrained one-time trophy animation that respects reduced-motion preference.
- These changes reduce unnecessary flashing; they are not formal photosensitivity or accessibility certification.

### Validation
- Verified 28 side-rail impacts, 14 blocked off-track entries and 14 legal bridge crossings, along with the 84 successful gold-medal and 168 unsuccessful naive-strategy trials.

## [0.13] — Horn, victory rev and round trophy

### Added
- Successful circuits alternate a cheerful two-part **honk-honk** and an engine rev.
- Completing all twelve circuits triggers a distinct trophy celebration, with a small bounce and mint-and-gold sparkles.
- A special horn-and-rev combination celebrates the end of a round.

### Changed
- The celebration plays briefly before advancing; reduced-motion preferences suppress the trophy animation.
- Kept the interface minimal, without additional permanent controls or tutorial/near-miss messages.

## [0.12] — Separate navigation taps from racing taps

### Fixed
- The **Tap to Race** splash tap now opens the circuit silently, without using a boost or starting the motor.
- **Tap to Retry** only returns to the ready state, restoring the full time and boost budget.
- Advancing after victory opens the next circuit without an accidental boost or rev.
- Only the next explicit race tap starts the timer, spends the first boost and starts engine audio when enabled.

## [0.11] — Splash artwork, haptics and finish tension

### Added
- Original cinematic artwork (selected concept A): the green pickup on a sunset racing circuit, with dust, mud and motion.
- Coordinated portrait and landscape splash images, fitted to the screen and bundled locally as compressed WebP assets.
- Short opening fade and image-loading fallback.
- Brief vibration for crashes and successful finishes on compatible devices; unsupported vibration is skipped.
- Subtle low audio pulses during the final coasting approach when no boosts remain, increasing the suspense of a close finish.

### Changed
- Splash appears at initial launch, not between retries or circuits.
- No racing-canvas redraw loop while the opening splash is visible.
- Opening animation respects the reduced-motion preference.
- Artwork is embedded in the standalone HTML so the game remains a single file.

### Preserved
- Existing physics, circuits, round difficulty, hazards, tire trails, mud spray and minimal controls.

## [0.10] — Improved oil, gravel and mud

### Changed
- Reworked oil patches into irregular, rounded, translucent liquid puddles with sheen, splashes and droplets.
- Placed oil on approaches to curves instead of after them; increased slipperiness and added temporary lingering grip loss after leaving the oil.
- Restricted gravel to fast straight sections, with a buffer before turns, so it cannot help players negotiate corners.
- Increased gravel resistance, with stronger momentum loss at higher speeds.
- Replaced wet-road sections with **mud**, combining the speed loss of gravel with the reduced traction of oil.
- Recalibrated hazard layouts, round timing and boost budgets without adding steering controls.

### Added
- Oil and mud leave visible tire marks on the road for the remainder of an attempt.
- Mud flies from the rear wheels; spraying intensifies when the player boosts while in mud.
- Surface-specific wheel/skid audio and updated layout-specific best times.

### Validation
- Automated tests covered all 84 circuit/layout combinations and 168 naive strategy trials.
- Controlled physics checks confirmed lingering oil slip, gravel speed loss, and mud's combined drag and reduced grip.

## [0.9] — Progressive road hazards

### Added
- Road obstacles introduced only after completing the first twelve clean circuits:
  - Round 1 (levels 1–12): clean road.
  - Round 2 (levels 13–24): oil puddles that reduce grip.
  - Round 3 (levels 25–36): gravel joins oil and costs momentum.
  - Round 4 (levels 37–48): wet-road sections add sustained low grip.
  - Round 5 onward: an extra oil patch and rotating mastery layouts.
- Distinct tire-slip, gravel-crunch and wet-road audio, with dust and spray feedback.
- Three deterministic mastery layouts, with capped time and boost difficulty so the game remains beatable indefinitely.
- Layout-specific medal tuning and saved round/circuit progress.

### Removed
- The redundant **START** word; checkered start and finish markings remain.

### Changed
- Increased the challenge of replaying the same circuits through cumulative surface hazards, not new steering commands or power-ups.
- Kept hazard positions fixed within each layout so players can learn and improve through retries.

## [0.8] — Harder rounds, rougher engine and visible crashes

### Added
- Repeating campaigns that offer tighter, circuit-specific time limits and fewer boosts after each twelve-level round.
- Progressively harder medal goals, with an initially capped mastery tier after round 4.
- Rougher motor rumble and throttle bark, tire-skid audio and impact thud.
- Visible bonnet/wheel crash damage, a short crash slide and dust, without an explosion.
- Finish coast-down and medal celebration.

### Changed
- A run ends early when no boosts remain **and** the truck has actually stopped; a still-moving truck can finish on momentum.
- Round 1 retains the familiar v0.7 circuits, driving behavior and initial budgets.
- Extended local persistence to remember both round and circuit while preserving existing personal bests.

### Removed
- The redundant **FINISH** word, keeping the checkered finish line.

### Validation
- All 48 initial circuit/tier combinations were verified with successful gold-medal runs; rapid-tap and stop-and-go strategies failed all combinations.

## [0.7] — Twelve circuits, natural difficulty and immersive fullscreen

### Added
- Expanded the campaign from six circuits to twelve, retaining the original six:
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
- New crossing and bridge layouts for greater circuit variety.
- Engine, boost, skid, countdown and result sounds through the existing sound toggle.
- Skid marks and dust for visual feedback.
- Rising final-three-second countdown tones and a subtle warning glow (later removed in v0.14).

### Changed
- Reordered circuits and balanced deadlines so early tracks introduce the mechanics and later ones provide increasing challenge.
- Fullscreen and the mobile expanded fallback use an overlay HUD and fit the circuit more tightly to the screen.
- Switched to track-based campaign saving while retaining existing personal-best records.
- Retained the original single-tap driving physics and minimal interface.

## [0.6] — One-tap campaign and overlapping circuits

### Added
- Six sequential circuits: Momentum, Hairpin, Chicane, Overpass, Technical and Crossfire.
- Layered track crossings: Overpass has one crossing and Crossfire has two.
- Automatic campaign progression after each successful circuit, with the option to repeat the campaign after the final level.
- Local storage of campaign position, best times and sound preference.

### Changed
- Consolidated race information and sound/fullscreen commands into one compact top HUD.
- Maximized circuit space by making the entire game area the boost input.
- The first tap starts the race, subsequent taps boost, and result taps navigate to retry or the next circuit.

### Removed
- Bottom boost and control buttons, manual circuit selection, and the restart button.
- Extra interface elements that occupied valuable phone-screen space.

## [0.5] — Compact mobile-first layout

### Changed
- Reduced oversized headers and made the circuit and car larger and easier to see on mobile phones.
- Prioritized portrait-screen real estate, while retaining desktop play and fullscreen/expanded-view support.
- Kept the three circuits and bronze, silver and gold medal goals.
- Retained the underlying v0.4 driving physics, local personal bests and sound preference.
- Kept boost/restart controls and an accessible between-races circuit menu at this stage (removed in v0.6).

## [0.4] — First retained playable prototype

### Added
- Established **Boostline** as a standalone, single-player, mobile-friendly one-touch racing game, originally conceived as Tap Race.
- A limited number of boosts: the player taps to accelerate and the truck follows the track automatically.
- Center-seeking grip, inertia, lateral slip, corner-speed limits and off-road recovery. Excessive acceleration can cause the truck to leave the track or crash; coasting is necessary for curves.
- Race timer and limited boost budget prevent repeated rapid tapping or waiting for the truck to stop between every tap from becoming a trivial winning strategy.
- Initial circuits, bronze/silver/gold medal targets, locally saved personal-best times and sound preference.
- Tap, boost button and desktop Space input, plus manual restart, sound and fullscreen controls.
- Native fullscreen and an expanded-view fallback for mobile browsers.

### Distribution
- Standalone downloadable HTML and static publishing ZIP with HTML, CSS, JavaScript and instructions.
- No server-side gameplay, database, external libraries, game-engine dependency, networked players or user accounts.

---

## Design principles preserved throughout development

- One-tap gameplay: no manual steering, upgrades, power-ups or currencies.
- Mobile-first screen use, accessible on desktop too.
- Challenge comes from speed, boost timing, momentum, curves, time limits and the road surface.
- Clear feedback through the truck, road, sound and short celebrations rather than a cluttered interface.
- Predictable challenges and instant, frictionless retries.
- Standalone static publishing, with no backend, accounts, social features or online competition.
- Progress and records stay in the player's browser.
