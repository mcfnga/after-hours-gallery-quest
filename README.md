# After Hours: The Combined Quest

A retro browser game set in an art museum at night. You explore the National Gallery of Art campus from above, room by room, then cross into side-scrolling stages and back again.

## Play

**Play online:** https://mcfnga.github.io/after-hours-gallery-quest/

Or open `index.html` in a browser. The whole game is in that one file. The top-down text loads the Press Start 2P font from Google Fonts and falls back to a plain font offline.

| Action | Keyboard |
| --- | --- |
| Move | Arrow keys or WASD |
| B: baton, and talk, open or look in the top-down view | X |
| A: use an item in the top-down view, jump in the side view | Z or Space |
| Swap item in the top-down view | C |
| Talk, read or enter in the side view | Up |
| Start or pause | Enter |
| Mute | M, or the speaker button on a phone |

Phones and tablets get on-screen buttons, and gamepads work too. Progress is saved in the browser.

## Build

`index.html` is generated, so change the files in `src/` or `build.py` and rebuild:

```
python3 build.py
```

| File | What it holds |
| --- | --- |
| `src/top-down.html` | The original top-down game |
| `src/side-view.html` | The side-view stages, which also host the page, input and sound |
| `src/west-art.js`, `src/west-art-2.js` | Pixel-art versions of West Building works, with their labels |
| `src/west-rooms.js`, `src/west-shapes.js` | West Building floors, walls and shaped rooms |
| `build.py` | Joins the two games and applies the changes between them |

To take a work off a wall, delete its entry in `ARTPLACE`, in `build.py` or at the end of `src/west-art-2.js`.

## Test

The tests need Node and [Playwright](https://playwright.dev) with Chromium.

```
npm install playwright
npx playwright install chromium
node tests/keys.cjs           # every order of opening doors, plus saves that were stuck
node tests/barred.cjs         # barred rooms explain themselves, and defeat always wakes up safe
node tests/crates.cjs         # pushes the crates around at random and checks they can always be solved
node tests/rope.cjs           # throws the rope from everywhere and checks the guard always lands somewhere safe
node tests/fuzz.cjs           # random play in every rope room, and the way back from every water square
node tests/doors.cjs          # side view: doorways win over labels, and every label can still be read
node tests/respawn.cjs        # side view: every fall and checkpoint, then five seconds without touching anything
node tests/creatures.cjs      # no creature starts or stays inside something solid, and barred rooms can be cleared
node tests/zoom.cjs           # pinches and double taps must not zoom the page; the way back if they do
node tests/version.cjs        # the version label and the update notice
node tests/labels.cjs         # opens every top-down artwork label
node tests/spawns.cjs         # checks every spot where the guard can appear
node tests/sound.cjs          # music, effects and the sound button on a simulated phone
node tests/replay.cjs doc s1  # an automated player finishes the full quest twice
```

## Deploy

Pushing to `main` runs `.github/workflows/pages.yml`, which publishes the repository to GitHub Pages.

## Artwork and rights

The pixel art and music were made for this game, and no collection images are included. Titles, artists and dates come mainly from the National Gallery of Art's [open data](https://github.com/NationalGalleryOfArt/opendata), as of December 30, 2026. Gallery numbers can change.

Most of the works shown are marked open access in that data. These four West Building works are not confirmed as open access:

- Family of Saltimbanques, Pablo Picasso
- Improvisation 31 (Sea Battle), Wassily Kandinsky
- The Farm, Joan Miró
- The Shaw 54th Regiment Memorial, Augustus Saint-Gaudens (a long-term loan)

The side-view lettering is based on Press Start 2P, under the SIL Open Font License in `src/FONT-LICENSE.txt`. No license has been chosen for the rest of this repository.

## Releasing

Raise the number in `version.txt`, run `python3 build.py`, and push both. Pages that are still open see the new number and offer the update.
