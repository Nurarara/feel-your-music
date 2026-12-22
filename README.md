# Feel Your Music

A wall of moving tiles, some big and some small, that listens to a song and moves with its beat. The page calls it Side by Side.

![The tile wall](docs/wall.jpg)

*Test render with sample text.*

## Run it

1. Clone the repo and run `npm start` (it needs Python 3).
2. Open http://localhost:8000 in Chrome.
3. Play a song out loud. Headphones won't work, because it listens through the mic.
4. Type the song name, press **Start listening** and allow the mic.

If the tempo is half or double what it should be, press **Tap the beat** four times.

Run this way, you get the beat tracking and visuals. **Claude's remarks, moods, song facts and picture ideas only work when the page runs as a Claude artifact**, because they use `window.claude`.

## What's here

| File | What it is |
| --- | --- |
| `index.html` | The current app, in one file with no build step |
| `versions/tab-audio.html` | The first version. Records a browser tab's sound and sends it to GPT, or a picture of it to Claude, using your own API key |
| `test/beat.test.js` | Checks the beat tracker on made-up songs with known tempos. Run `npm test` |
| `docs/PROMPT.md` | The full brief: what exists, its limits and what to build next |

## How it works

1. **Hear:** the mic is read every 20 ms.
2. **Find the beat:** the tracker works out the tempo and predicts each beat.
3. **Understand:** Claude gets a picture of the last 12 seconds and returns a remark, a mood and an image idea.
4. **Show:** eight live close-ups fill the tiles. Quiet parts get a few big tiles, loud parts get many small ones. You can add your own images and videos.

## Where it stands

Tested on made-up songs and a simulated mic only. Real songs through real speakers, real AI replies and speed on ordinary laptops still need testing.

Next: test on real songs, then move this into Heartbeat, with image and video models making new pictures while the song plays. See [the brief](docs/PROMPT.md).

## Privacy

In `index.html`, the sound stays on the page. As an artifact, Claude gets a picture of the sound, its loudness and tempo readings, the song name, and anything you type. In `versions/tab-audio.html`, 12-second clips go to OpenAI if you choose GPT. If you tick "Remember it", your API key is saved in that browser, so never use it on a shared computer or put a key in this repo.
