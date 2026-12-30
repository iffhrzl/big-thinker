# The Big Thinker

Seven quick brain games, one for each star of the Big Dipper. Play them all to light it up.

| Star | Game |
|---|---|
| Light speed | Typing speed, 30 seconds |
| Red shift | Name the paint colour, not the word (then the question starts switching) |
| Join the stars | Remember the order of the stars and draw 11 real constellations |
| Word chain | Type words that each start with the last letter of the one before. They link up like a train |
| Afterglow | Tile memory |
| Countdown | Quick sums, 45 seconds |
| Odd one out | Find the tile in a slightly different shade |

Best scores are saved in the player's own browser.

## Files

- `index.html`: the whole site (HTML, CSS and JavaScript, no build step)
- `words.json`: the Word chain dictionary, most common words first
- `planets.js`: the turning planets on the result screens
- `voyage.js`: the flight on each result screen, and the scores that reach each planet
- `flight.js`: the scroll flight through the stars, and the glowing dot that jumps from title to title
- `earth.js`: the spinning Earth at the end of the flight
- `earth/`: the maps wrapped around it (land and sea, city lights, clouds)
- `favicon.svg`: the tab icon

## Run it locally

Word chain loads `words.json`, so open the site through a small server rather than by double-clicking the file:

```
python3 -m http.server
```

Then go to http://localhost:8000.

## Credits

The word list is built from [an-array-of-english-words](https://www.npmjs.com/package/an-array-of-english-words) (MIT, copyright 2014 Zeke Sikelianos) and [subtlex-word-frequencies](https://www.npmjs.com/package/subtlex-word-frequencies) (ISC). Constellation shapes are simplified.

The spinning Earth is drawn with WebGL in `earth.js`, with no library. Its maps come from the examples in [three-globe](https://www.npmjs.com/package/three-globe) (MIT), based on NASA's Blue Marble and Black Marble images. On a device that can't draw it, the menu shows a [photo by NASA on Unsplash](https://unsplash.com/photos/crescent-earth-seen-from-space-against-blackness-GkpYlUpUOIY) instead.

2026 A project by Iffah Rezali
