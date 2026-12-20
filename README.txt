BOOSTLINE — Version 0.4
========================

This is a static browser game. No backend, database, build step, API keys,
third-party libraries or paid game engine are required.

PUBLISH
1. Extract the ZIP.
2. Upload the files together to a folder on any static web host, such as
   your existing website hosting. Make sure index.html is the entry point
   and .js files are served with an appropriate JavaScript MIME type.
3. Open the public HTTPS address of that folder on a phone or desktop.

To play locally, a browser may block JavaScript modules opened directly
from the filesystem. Use the separately supplied standalone HTML file,
or run a local server from the extracted directory:
    python3 -m http.server 8000
Then open http://localhost:8000.

CONTROLS
Tap the track, use the Boost button, or press Space on desktop.
Press R or Restart to start again. Sound and fullscreen controls are
at the top. On browsers that do not support native fullscreen, the game
uses an expanded view. Best times and sound preference are saved locally
in that browser; they are not synchronized across devices.

SOURCE
index.html - game interface
style.css  - responsive layout
engine.js  - circuit definitions and driving physics
game.js    - drawing, controls, sound, medals and local records
package.json - JavaScript module configuration for local development

The game is a prototype. Test on your intended phones and browsers
before public release, and check the game name's availability if you
plan to use it commercially.
