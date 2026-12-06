# After Hours: A Gallery Quest

A SNES-style top-down adventure set in the National Gallery of Art after closing. You play a security officer sweeping the Sculpture Garden, the West Building, and the East Building to return escaped painting creatures to their frames.

**Play:** https://mcfnga.github.io/after-hours-gallery-quest/

## Controls

| Action | Keyboard | Touch | Gamepad |
|---|---|---|---|
| Move | Arrows / WASD | D-pad | Left stick / D-pad |
| A: baton, talk, open | Z / Space | A | A / Cross |
| B: use item | X or B | B | B / X |
| Swap item | C | SWAP | Y / shoulders |
| Pause & floor plan | Enter | START | Start |
| Mute | M | — | — |

Progress saves automatically in the player's browser (localStorage), per device.

## World

- **Sculpture Garden:** overworld hub; start at the Pavilion Café.
- **West Building, Ground Floor:** find the Flashlight; boss: Cat and Kittens.
- **West Building, Main Floor:** find the Velvet Rope; boss: the Lions of Gallery 45.
- **East Building:** Concourse, Atrium, Mezzanine, Bridge 416; boss: the dragon on the Roof Terrace.

Room layouts are loosely inspired by the published visitor floor plans. All art, sprites, music, and sound are original and generated in code; no collection images are included.

## Artworks

Twelve real West Building paintings hang in the galleries that match their real locations. Face one and press A to see an 8-bit version with its title, artist, date, medium, gallery and a short note. Titles, dates, media and gallery numbers come from the [NGA open data](https://github.com/NationalGalleryOfArt/opendata) snapshot of 2026-12-01; the pixel art is hand-drawn interpretation, not reproductions.

## Run locally

The game is one self-contained file. Open `index.html` in a browser, or serve the folder:

```sh
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Deploy

Pushing to `main` runs `.github/workflows/pages.yml`, which publishes the repo root to GitHub Pages. One-time setup: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
