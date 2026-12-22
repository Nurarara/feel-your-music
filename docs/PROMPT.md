# The brief

Paste this into a coding tool that can see both this repo and the Heartbeat repo.

---

You are adding music understanding to Heartbeat, my AI ambient art display. A working prototype is in this repo (`index.html`). Read it and the Heartbeat repo (start with `docs/ROADMAP.md` there) before writing any code.

## Goal

The app understands the music that is playing, then builds a wall of moving tiles, some big, some small, that lines up with it. Image and video models make new pictures in the background while the song plays. It should feel like living art, not a dashboard or a stock music visualiser. Look: super high-def close-ups, sharp cuts on the beat, things that make you think.

## What exists

`index.html` is one file of plain JavaScript and WebGL2 that also runs as a Claude artifact.

- **Input:** laptop mic, 24 kHz mono. Music must play out loud.
- **Beat tracker** (`class Beat`): onset detection every 10 ms, tempo by autocorrelation, phase by folding recent onsets. It predicts beats instead of reacting. Four taps lock the tempo by hand.
- **Tile wall:** 7 layouts, up to 7 tiles. Quiet parts get few big tiles, loud parts many small ones. Layout changes aim for the first beat of a bar; single tiles cut in between.
- **8 live shader shots:** record groove, sand on a vibrating plate, magnetic liquid, water, guitar strings, speaker cone, flame row, inner-ear hairs.
- **Reading the music:** Claude gets a spectrogram of the last 12 seconds plus loudness, brightness and bpm. It returns LINE (a short remark), LOOK (calm, tender, dark, tense, driving, heavy, soaring or playful) and IMAGE (an image prompt). LOOK steers colours and shot choice.
- **Song facts** from web search: two about the song, then one wild one, with a list of any sources returned.
- **Own media:** images and videos can be added as tiles by hand.

`versions/tab-audio.html` is the first version. It captures a browser tab's sound with `getDisplayMedia` and can send 12-second clips to `gpt-audio-1.5`.

## Tested

- Synthetic songs, 74 to 168 bpm (`npm test`): usually locks in about 3.5 s, within about 20 ms of the beat. Sometimes picks half or double time at the extremes.
- In the page, a 103 bpm test track through a simulated mic: 45 of 45 beats.

## Not tested

Real songs through real speakers, real AI replies, frame rate on real laptops, and whether it finds the first beat of the bar reliably.

## Known limits

- As an artifact it cannot call OpenAI or capture tab audio. Heartbeat can do both.
- Claude reads a picture of the sound; it does not hear it.
- Image generation is too slow to happen on the beat, so pictures must be made ahead.

## What to build, in order

1. Test the beat tracker on 10 real songs, including Let Down by Radiohead (guitar and drums in different time signatures), one with no drums and one with a tempo change. Report tempo and beat error for each. Fix it before going further.
2. Move the audio analysis, beat tracker and tile wall into Heartbeat as separate modules with tests. Keep the shader shots as live tiles that cover any wait.
3. Add tab audio capture beside the mic, with clear permission and a visible "listening" state.
4. Build the music reading: every 30 to 45 seconds, or when the song clearly changes, produce mood, energy, tempo, palette and one image prompt. Compare an audio model with the spectrogram method on the same songs and recommend one.
5. Reuse Heartbeat's background cycle to generate images with the OpenAI image model already in that repo. Queue 2 or 3 ahead, keep one visual style per song, and bring each in on the first beat of a bar.
6. Add short video clips after images work well. Start by gently animating the still images, since that is cheaper.
7. Keep time, date and temperature as inputs. With no music, Heartbeat behaves as it does today.

## Rules

- API keys stay on the server, never in the page.
- Do not store raw audio. If any is sent to a model, tell the user.
- Set a spending cap per song and per user, cache results, and show estimated cost per hour.
- No album art, lyrics, or real people in generated images.
- Facts need a source or they are not shown.
- No strobing. Respect reduced-motion settings.
- Check current model names and prices in the official docs. Do not guess.

## Start with

Do not code yet. Give me: (a) what you found in both codebases, (b) which files you would add or change, (c) your plan for steps 1 and 2, (d) the biggest risk. Then wait for my go-ahead.
