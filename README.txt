BOOSTLINE 1.0.0
================

A one-touch, single-player arcade time-trial racing game.

PLAY
Open the separate standalone HTML file in a modern browser.
Alternatively, extract the publishing ZIP and serve its contents:

    python3 -m http.server 8000

Then open http://localhost:8000.

PUBLISH
1. Extract the ZIP into a directory.
2. Upload the contents of that directory, preserving the assets/
   folder and file names, to a static web host.
3. Set index.html as the entry point and enable HTTPS.
4. Open the hosted game on a phone and on a desktop browser.

No build or installation is required. The source uses native browser
JavaScript modules, Canvas 2D and Web Audio. All artwork and icons
are bundled locally. No backend, network API, CDN or accounts.

HOW TO PLAY
Tap the splash to open your first circuit. Tap again to start the
race and boost. Further taps spend boosts; the truck steers itself.
Coast into corners, conserve your remaining boosts and beat the
clock. Tap after the result to return to the ready state, then tap
again to race. Keyboard Space works on desktop. The compact top bar
has sound and fullscreen controls.

CAMPAIGN
Twelve circuits: Launch, Sweeper, Momentum, Hairpin, Overpass,
Canyon, Chicane, Switchbacks, Viaduct, Crossfire, Technical, Finale.

Round 1: Learn on clean circuits.
Round 2: Slippery oil on corner approaches.
Round 3: Gravel on straights costs momentum.
Round 4: Mud adds drag and reduced grip.
Round 5 onward: Extra oil and three rotating mastery layouts.
Medals reward faster times; later rounds reduce time and boost
budgets with capped difficulty. Hazards are deterministic on retry.
Bridge rail collisions prevent driving beside a bridge.

FEATURES
- Portrait and landscape splash artwork with no boost spent opening it.
- Phone-first canvas layout, plus keyboard and desktop support.
- Original synthesized rough engine sound, cheerful honks and revs.
- Brief haptic feedback when supported and permitted by the device.
- Dimensional green pickup with detailed body panels, bed, glass,
  tires, trim and paint that deepens to confirm accepted boosts.
- Victory wave, synchronized headlights, and a trophy at round end.
- Reduced-motion preference suppresses the newer animated cues.
- Browser tab icon and home-screen shortcut icon.
- No ads, purchases, accounts, social features or online competition.

PRIVACY & STORAGE
The game code does not send data to a server or any third party.
Campaign progress, times, personal bests, and the sound preference
are stored locally in the browser when storage is available.
They are not synced across devices. Clearing the browser's site
data removes saved progress. The same hosting origin retains the
existing Boostline progress keys from prior versions.
A hosting provider may independently collect server access logs.

COMPATIBILITY & RELEASE CHECK
The 1.0 release preserves the tested 0.16 gameplay and audio code.
The refined truck is drawn with cached, high-resolution graphics.
Automated driving, progression, bridge, input, audio scheduling,
reduced-motion and rendering checks passed. Before publishing,
perform a final hands-on playtest on iOS Safari, Android Chrome and
a desktop browser, checking sound, fullscreen, rotation and saving
progress. Haptics and native fullscreen support differ by device;
the game has a fullscreen-layout fallback. The game reduces
unnecessary flash effects; this is not a medical or formal
accessibility certification.

PACKAGE CONTENTS
index.html             Game interface and document metadata
style.css              Responsive UI and layout
engine.js              Circuits, physics, obstacles and progression
game.js                Rendering, input, audio, results and persistence
package.json           Module configuration and version metadata
assets/                Local splash artwork and browser icons
README.txt             This guide
CHANGELOG.txt          Historical development notes

No deployment or cloud services are included.
