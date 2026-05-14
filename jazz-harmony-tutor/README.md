# Barry Harris Tutor — Jazz Harmony for Piano

A self-paced, browser-based tutor for the **Barry Harris** method of jazz
harmony: the 6th-diminished scales, the two-chord family, the dominant/
diminished cycle, and chord movement through real tunes — with lessons that
bridge to **Bach, Chopin, Czerny, Bertini, Brahms, and Schoenberg**.

## What's inside

- **16 lessons** organised into five groups:
  - *Start here* — orientation
  - *Foundations* — the major / minor / dominant 6th-diminished scales
  - *Barry Harris family* — the 6 chord, the diminished, and the voice-led family of eight
  - *Cycles & movement* — dominant ⇄ diminished, tritone sub, ii–V–I
  - *Song-form applications* — 12-bar blues, rhythm changes
  - *Classical bridges* — Bach passing diminished, Chopin chromatic descents, Czerny/Bertini drills, Brahms mediants, Schoenberg symmetry
- **On-screen piano** with click-to-play and Tone.js piano samples
- **Web MIDI input** — plug in your keyboard and the app can step you through scales note-by-note, or check that you have voiced a chord correctly
- **All exercises transpose** — pick any key, or hit *Random key* for a daily drill

## How to run it

Just open `index.html` in a modern Chromium-based browser (Chrome, Edge, or
Brave). Web MIDI requires Chromium; Safari and Firefox will work for audio
and lessons but not MIDI input.

If your browser blocks the Tone.js samples loading from a `file://` URL,
serve the directory with any tiny static server:

```sh
cd jazz-harmony-tutor
python3 -m http.server 8000
# open http://localhost:8000
```

## How to use it

1. Click **Start audio** once per session (browsers require a user gesture).
2. Click **Connect MIDI** and select your keyboard. The dock will show your input name.
3. Pick a key in the top bar or hit **Random key**.
4. Open a lesson in the sidebar. Each lesson has:
   - A concept page with the scale or chord shown above the piano.
   - **Play example** — hear the scale/chord/progression.
   - **Show on piano** — highlight the notes without playing them.
   - **Practice on MIDI** / **MIDI check** — play through the exercise on your keyboard; the app advances the highlighted note as you hit each correct pitch.

## File layout

```
jazz-harmony-tutor/
├── index.html         # Entry point
├── css/styles.css     # All styling
├── js/
│   ├── theory.js      # Scales, chords, midi-name conversion
│   ├── piano.js       # SVG keyboard + Tone.js playback
│   ├── midi.js        # Web MIDI input
│   ├── exercises.js   # Sequence/chord checkers and drill generators
│   ├── lessons.js     # All lesson content + exercise definitions
│   └── app.js         # Wiring: sidebar, lesson rendering, top-bar controls
└── README.md
```

## Adding a lesson

Each lesson in `js/lessons.js` is a plain JS object:

```js
{
  id: 'my-lesson',
  group: 'Foundations',
  title: 'My Lesson',
  render: (ctx) => `<h1>Hello, key of ${ctx.key}</h1>`,
  exercises: [
    {
      id: 'my-ex',
      title: 'Play a C major chord',
      description: 'Hold C, E, and G.',
      build: (ctx) => ({
        type: 'chord',
        targetChord: Theory.buildChord(Theory.noteToMidi(ctx.key, 4), 'maj'),
        label: 'C major triad',
      }),
    },
  ],
}
```

Exercise `type` is one of:

- `sequence` — `targetSequence` is an array of MIDI numbers played in order.
- `chord` — `targetChord` is an array of MIDI numbers; user must hold them.
- `progression` — `chords` is an array of MIDI-array chords played in sequence.

## A note on accuracy

The terminology used here follows Barry Harris's recorded workshops as
faithfully as possible while staying conservative. Where teachers report
Barry's labels (brother/sister/cousin/family) inconsistently, the app uses
the underlying *function* (e.g. "diminished a half-step above the root of V")
so the music is unambiguous even if your favourite label differs.
