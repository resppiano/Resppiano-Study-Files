(function (global) {

  // Tiny helpers used by lesson templates.
  // Which scale-degree index (0-based) is the Barry Harris "passing tone"?
  const PASSING_INDEX = { major6dim: 5, minor6dim: 5, dominant6dim: 7, halfDim6dim: 5 };
  function scaleRow(scaleType, key, useFlats) {
    const rootMidi = Theory.noteToMidi(key, 4);
    const notes = Theory.buildScale(rootMidi, scaleType).concat(rootMidi + 12);
    const accentIdx = PASSING_INDEX[scaleType];
    return '<div class="scale-row">' + notes.map((m, i) => {
      const isAccent = i === accentIdx;
      return `<span class="scale-note ${isAccent ? 'accent' : ''}">${Theory.midiToName(m, useFlats).replace(/-?\d+$/, '')}</span>`;
    }).join('') + '</div>';
  }
  function chordRow(midiArr, useFlats) {
    return '<div class="scale-row">' + midiArr.map(m =>
      `<span class="scale-note">${Theory.midiToName(m, useFlats).replace(/-?\d+$/, '')}</span>`
    ).join('') + '</div>';
  }

  // Each lesson object has:
  //   id, group, title, render(ctx) -> HTML string,
  //   exercises: [ { id, title, description, build(ctx) -> { type, targetSequence?, targetChord?, chords?, displayPcs? } } ]
  // The renderer in app.js attaches Play / Listen-MIDI buttons based on exercise type.

  const LESSONS = [

    // ────────────────────────────────────────────────────────────────
    {
      id: 'welcome',
      group: 'Start here',
      title: 'Welcome — how to use this tutor',
      render: () => `
        <h1>Welcome — how to use this tutor</h1>
        <p>This app is a self-paced companion to <strong>Barry Harris's</strong> approach
        to jazz harmony, built for piano. Barry teaches harmony as the
        <em>movement of two chords</em> on every scale — a <em>sixth</em> chord and a
        <em>diminished</em> chord — that take turns in every bar of every tune.</p>

        <h2>What you'll learn</h2>
        <ul>
          <li>The four <strong>6th-diminished scales</strong> (major, minor, dominant, half-diminished)</li>
          <li>The two chords inside every scale and the eight voice-led inversions they generate</li>
          <li>How a dominant-seventh chord is "really" a diminished chord, and how that powers every ii–V–I</li>
          <li>Applying it through 12-bar blues and rhythm changes</li>
          <li>Where the same harmonic moves live in <strong>Bach, Chopin, Czerny, Bertini, Brahms,</strong>
              and even <strong>Schoenberg</strong> — so you can hear Barry's "movement" inside the classical repertoire</li>
        </ul>

        <h2>How a lesson works</h2>
        <ol>
          <li>Pick a <strong>key</strong> in the top bar (or hit <em>Random key</em>).</li>
          <li>Read the concept and watch the <strong>piano dock</strong> below highlight the notes.</li>
          <li>Press <strong>Play example</strong> to hear it. Press <strong>Start audio</strong> once per session
              (browsers require a user click before they make sound).</li>
          <li>Hit <strong>Connect MIDI</strong> in the top bar to plug in your keyboard. Each exercise can then
              <em>check</em> what you play and walk you through note-by-note.</li>
        </ol>

        <blockquote>
        Barry liked to say: "It's only two chords. The major-sixth chord and the diminished chord.
        Every chord in any tune you'll ever play is one of those two."  Most of this curriculum
        is convincing yourself he was right.
        </blockquote>
      `,
      exercises: [],
    },

    // ────────────────────────────────────────────────────────────────
    {
      id: 'major6dim',
      group: 'Foundations',
      title: 'The Major 6th-Diminished Scale',
      render: (ctx) => `
        <h1>The Major 6th-Diminished Scale — key of ${ctx.key}</h1>
        <p>Take your major scale and insert one extra note: a passing tone between the
        5th and the 6th degrees (the ♭6 / ♯5).  That single addition turns a 7-note scale
        into an 8-note scale — and unlocks Barry Harris's entire system.</p>

        <h3>Scale (key of ${ctx.key})</h3>
        ${scaleRow('major6dim', ctx.key, true)}
        <p class="status">The orange note is the added passing tone.</p>

        <h3>Why an 8-note scale matters</h3>
        <p>An 8-note scale means there are two ways to "play every other note."
        From the 1st: <code>1 3 5 6</code> = a <strong>6 chord</strong>.
        From the 2nd: <code>2 4 ♭6 7</code> = a <strong>diminished 7</strong> chord.
        Those two chords are the two characters in every tune.</p>

        <blockquote>
        Practice tip — Barry's "drop the pinky" drill: ascend the scale, on each step also
        play the chord built by taking every other note <em>downward</em> from that note.
        You should hear C6 and B°7 alternating all the way up.
        </blockquote>
      `,
      exercises: [
        {
          id: 'maj6dim-ascend',
          title: 'Ascend the scale (one octave)',
          description: 'Play the scale one note at a time, slowly, in even quarter notes.',
          build: (ctx) => ({
            type: 'sequence',
            targetSequence: Exercises.scaleSequence('major6dim', ctx.key, 4).concat([Theory.noteToMidi(ctx.key,4)+12]),
            label: `${ctx.key} major 6-dim, ascending`,
          }),
        },
        {
          id: 'maj6dim-updown',
          title: 'Up and down the scale',
          description: 'Now ascend and descend in one continuous line. Keep the rhythm steady.',
          build: (ctx) => {
            const up = Exercises.scaleSequence('major6dim', ctx.key, 4).concat([Theory.noteToMidi(ctx.key,4)+12]);
            return {
              type: 'sequence',
              targetSequence: up.concat(up.slice(0, -1).reverse()),
              label: `${ctx.key} major 6-dim, up & down`,
            };
          },
        },
        {
          id: 'maj6dim-twelve-keys',
          title: 'All 12 keys — drill of the day',
          description: 'Hit "Random key" up top and run the scale. Repeat until you have played it in all twelve. ' +
                       'No clean transition between keys: that is the whole point.',
          build: (ctx) => ({
            type: 'sequence',
            targetSequence: Exercises.scaleSequence('major6dim', ctx.key, 4).concat([Theory.noteToMidi(ctx.key,4)+12]),
            label: `${ctx.key} major 6-dim`,
          }),
        },
      ],
    },

    // ────────────────────────────────────────────────────────────────
    {
      id: 'minor6dim',
      group: 'Foundations',
      title: 'The Minor 6th-Diminished Scale',
      render: (ctx) => `
        <h1>The Minor 6th-Diminished Scale — key of ${ctx.key} minor</h1>
        <p>Same idea, minor flavour. Take a minor scale with a <strong>natural sixth</strong>
        and a <strong>natural seventh</strong> (so it sounds like melodic minor ascending),
        and add the passing ♯5 between the 5th and 6th degrees.</p>

        <h3>Scale (${ctx.key} minor 6-dim)</h3>
        ${scaleRow('minor6dim', ctx.key, true)}

        <h3>The two chords inside</h3>
        <p>Alternate notes give <strong>${ctx.key}m6</strong> (1 ♭3 5 6) and <strong>the same diminished 7</strong>
        you had in the major scale (built off the 7th of the scale).  That is the secret:
        a major key and its parallel minor share the same diminished chord. Barry called this
        "the same diminished in both houses."</p>

        <blockquote>
        Hear it: play <code>${ctx.key}m6</code>, then the diminished 7 a half-step below the root, then
        back to <code>${ctx.key}m6</code>.  That is a whole tune already.
        </blockquote>
      `,
      exercises: [
        {
          id: 'min6dim-ascend',
          title: 'Ascend the minor 6-dim scale',
          description: 'Slow, even, listen to the raised 6 and raised 7 against the minor third.',
          build: (ctx) => ({
            type: 'sequence',
            targetSequence: Exercises.scaleSequence('minor6dim', ctx.key, 4).concat([Theory.noteToMidi(ctx.key,4)+12]),
            label: `${ctx.key} minor 6-dim, ascending`,
          }),
        },
        {
          id: 'min6dim-chord-alt',
          title: 'Alternate m6 and dim7',
          description: 'Play the minor-6 chord, then the diminished 7 (root = the 7th of the scale), back and forth.',
          build: (ctx) => {
            const r = Theory.noteToMidi(ctx.key, 4);
            const m6 = Theory.buildChord(r, 'min6');
            const dim = Theory.buildChord(r + 11, 'dim7'); // vii°7
            return { type: 'progression', chords: [m6, dim, m6, dim], label: `${ctx.key}m6 ↔ ${Theory.pcName((r+11)%12,true)}°7` };
          },
        },
      ],
    },

    // ────────────────────────────────────────────────────────────────
    {
      id: 'dom6dim',
      group: 'Foundations',
      title: 'The Dominant 6th-Diminished Scale',
      render: (ctx) => `
        <h1>The Dominant 6th-Diminished Scale — ${ctx.key}7</h1>
        <p>This is what most jazz textbooks call the <strong>bebop dominant</strong> scale: take
        the Mixolydian (1 2 3 4 5 6 ♭7) and add the natural 7 as a passing tone between the ♭7
        and the root.</p>

        <h3>Scale (${ctx.key}7)</h3>
        ${scaleRow('dominant6dim', ctx.key, true)}

        <h3>The two chords inside</h3>
        <p>Alternate notes from beat 1 give <code>1 3 5 ♭7</code> = ${ctx.key}7. Alternate notes
        from beat 2 give <code>2 4 6 7</code>, a <em>diminished 7</em> chord. Same trick — every
        bar of a dominant chord is really <strong>${ctx.key}7 alternating with that diminished 7</strong>.</p>

        <h3>The line cliché</h3>
        <p>Descending the scale starting on the natural 7 against the chord root produces the
        signature bebop line — the "Charlie Parker" line: 7 ♭7 6 5 4 3 2 1, with the 7 as a
        chromatic neighbour to the root.</p>
      `,
      exercises: [
        {
          id: 'dom6dim-ascend',
          title: 'Ascend, then descend the dominant 6-dim',
          description: 'On the way down, land the root of the chord on beat 1, the ♭7 on beat 2 — that is the bebop trick.',
          build: (ctx) => {
            const up = Exercises.scaleSequence('dominant6dim', ctx.key, 4).concat([Theory.noteToMidi(ctx.key,4)+12]);
            return { type: 'sequence', targetSequence: up.concat(up.slice(0, -1).reverse()), label: `${ctx.key} dominant 6-dim, up & down` };
          },
        },
        {
          id: 'dom6dim-arpeggio',
          title: 'Arpeggiate the two chords inside',
          description: 'Play the dominant-7 chord (root position) on the chosen key, then the diminished a step up.',
          build: (ctx) => {
            const r = Theory.noteToMidi(ctx.key, 4);
            const seven  = Theory.buildChord(r, 'dom7');
            const dim    = Theory.buildChord(r + 2, 'dim7');
            return { type: 'sequence', targetSequence: seven.concat(dim), label: `${ctx.key}7 arpeggio → ${Theory.pcName((r+2)%12,true)}°7 arpeggio` };
          },
        },
      ],
    },

    // ────────────────────────────────────────────────────────────────
    {
      id: 'sixth-and-dim',
      group: 'Barry Harris family',
      title: 'The 6 Chord and the Diminished Chord',
      render: (ctx) => {
        const r = Theory.noteToMidi(ctx.key, 4);
        const fam = Theory.familyFromMajor6Dim(r);
        return `
          <h1>Two chords on every scale</h1>
          <p>The whole Barry Harris system can be reduced to a sentence:</p>
          <blockquote>"There are only two chords: a sixth chord and a diminished chord. They take
          turns."</blockquote>
          <p>In the key of ${ctx.key} major:</p>
          <h3>The 6 chord (${ctx.key}6)</h3>
          ${chordRow(fam.sixth, true)}
          <h3>The diminished 7 (${Theory.pcName((r+11)%12,true)}°7) — built from the 7th of the scale</h3>
          ${chordRow(fam.dim7, true)}
          <p>If you alternate <code>${ctx.key}6 → ${Theory.pcName((r+11)%12,true)}°7 → ${ctx.key}6 → ${Theory.pcName((r+11)%12,true)}°7</code>
          on every beat, you have a tune. Try it.</p>

          <h3>One small surprise</h3>
          <p>The diminished chord here, <code>${Theory.pcName((r+11)%12,true)}°7</code>, is the
          <strong>same four notes</strong> as
          <code>${Theory.pcName(r+1,true)}°7</code>,
          <code>${Theory.pcName(r+4,true)}°7</code>,
          and <code>${Theory.pcName(r+7,true)}°7</code> — just different inversions. That is the
          <em>symmetry trick</em> that makes a single diminished chord usable in four ways.</p>
        `;
      },
      exercises: [
        {
          id: '6-dim-alternation',
          title: 'Alternate the two chords',
          description: 'Hold the 6 chord for one beat, the diminished for the next, both hands. Repeat for one minute.',
          build: (ctx) => {
            const r = Theory.noteToMidi(ctx.key, 4);
            const f = Theory.familyFromMajor6Dim(r);
            return { type: 'progression', chords: [f.sixth, f.dim7, f.sixth, f.dim7], label: `${ctx.key}6 ↔ vii°7` };
          },
        },
        {
          id: 'play-the-6',
          title: 'MIDI check — play the 6 chord',
          description: 'Hold the four notes of the 6 chord (root position). The check passes when you have exactly those four notes down.',
          build: (ctx) => {
            const r = Theory.noteToMidi(ctx.key, 4);
            return { type: 'chord', targetChord: Theory.familyFromMajor6Dim(r).sixth, label: `${ctx.key}6` };
          },
        },
        {
          id: 'play-the-dim',
          title: 'MIDI check — play the diminished',
          description: 'Now hold the diminished 7 built off the 7th of the scale.',
          build: (ctx) => {
            const r = Theory.noteToMidi(ctx.key, 4);
            return { type: 'chord', targetChord: Theory.familyFromMajor6Dim(r).dim7, label: `vii°7 of ${ctx.key}` };
          },
        },
      ],
    },

    // ────────────────────────────────────────────────────────────────
    {
      id: 'family-of-eight',
      group: 'Barry Harris family',
      title: 'The Voice-Led Family of Eight',
      render: (ctx) => `
        <h1>The Voice-Led Family of Eight</h1>
        <p>If you build a four-note chord on every degree of the 8-note scale, using strict
        "every other note," you generate <strong>eight</strong> voicings: four positions of
        the 6 chord, and four positions of the diminished 7. They voice-lead by step — each
        chord moves to the next by every voice going up one scale degree.</p>

        <p>This is the cornerstone Barry Harris drill: <em>chord scales</em>. Go up and down the
        scale playing four-note chords. Two-handed. Slow.</p>

        <p>The eight voicings in ${ctx.key} are shown below as you play them.</p>

        <blockquote>
        Why it matters for tunes: the chord on beat 1 of a bar is usually a 6 chord; beats 2-3-4
        are usually voice-led <em>diminished 7</em> chords that take you back. This drill is the
        muscle memory for that.
        </blockquote>
      `,
      exercises: [
        {
          id: 'family-up',
          title: 'Play the 8 voicings ascending',
          description: 'Listen first, then play along with both hands (top three notes in right hand, bass note in left).',
          build: (ctx) => {
            const r = Theory.noteToMidi(ctx.key, 3);
            return { type: 'progression', chords: Theory.familyVoicings(r, 'major6dim'), label: `${ctx.key} family — ascending` };
          },
        },
        {
          id: 'family-down',
          title: 'Play the 8 voicings descending',
          description: 'Now reverse. Notice that every note moves down one scale step at a time — pure voice-leading.',
          build: (ctx) => {
            const r = Theory.noteToMidi(ctx.key, 3);
            const v = Theory.familyVoicings(r, 'major6dim').slice().reverse();
            return { type: 'progression', chords: v, label: `${ctx.key} family — descending` };
          },
        },
      ],
    },

    // ────────────────────────────────────────────────────────────────
    {
      id: 'dom-equals-dim',
      group: 'Cycles & movement',
      title: 'Dominant = Diminished (the b9 trick)',
      render: (ctx) => {
        const root = Theory.noteToMidi(ctx.key, 4);
        const v = root + 7;                  // V of the key
        const vName = Theory.pcName(v % 12, true);
        const dimName = Theory.pcName((v + 1) % 12, true);
        return `
          <h1>Dominant = Diminished</h1>
          <p>Take any dominant 7 chord, say <strong>${vName}7</strong>: ${vName} ${Theory.pcName((v+4)%12,true)} ${Theory.pcName((v+7)%12,true)} ${Theory.pcName((v+10)%12,true)}.
          Now add a <strong>♭9</strong> on top — that is ${Theory.pcName((v+1)%12,true)}.</p>
          <p>The top four notes — <code>3 5 ♭7 ♭9</code> — spell a <strong>diminished 7 chord</strong>:
          <strong>${dimName}°7</strong>.</p>
          <p>That is the trick: a dominant-7♭9 chord (the standard "altered" sound resolving to a
          tonic) is the same four notes as a <strong>diminished 7 a half-step above</strong> its root.
          Which is why your right hand can play diminished, and your left hand can play <em>any one
          of four roots</em> — all four feel like a V going somewhere.</p>

          <h3>Four V7s from one diminished chord</h3>
          <p>Because a diminished 7 is symmetric (stacks of minor thirds), ${dimName}°7 = ${Theory.pcName((v+1+3)%12,true)}°7 = ${Theory.pcName((v+1+6)%12,true)}°7 = ${Theory.pcName((v+1+9)%12,true)}°7.
          Each of those is the b9 of a <strong>different</strong> dominant chord. Same right hand → four
          different resolutions in the left hand. This is how a pianist can imply a key center
          with a single gesture.</p>
        `;
      },
      exercises: [
        {
          id: 'v7b9-listen',
          title: 'Hear V7♭9 resolve to I',
          description: 'Play the rootless V7♭9 (= the diminished a half-step above V), then the tonic 6 chord.',
          build: (ctx) => {
            const r = Theory.noteToMidi(ctx.key, 4);
            const dim = Theory.buildChord(r + 7 + 1, 'dim7');
            const i6  = Theory.buildChord(r, 'maj6');
            return { type: 'progression', chords: [dim, i6, dim, i6], label: `V7♭9 (rootless) → ${ctx.key}6` };
          },
        },
        {
          id: 'four-dominants',
          title: 'One diminished, four resolutions',
          description: 'Hold a diminished 7. Move it down a half step into a 6 chord — try this with four different roots a minor-third apart.',
          build: (ctx) => {
            const r = Theory.noteToMidi(ctx.key, 4);
            const seed = Theory.buildChord(r + 7 + 1, 'dim7'); // V+1
            const resolutions = [0, 3, 6, 9].map(offset => Theory.buildChord(r + offset, 'maj6'));
            const seq = [];
            resolutions.forEach(c => { seq.push(seed); seq.push(c); });
            return { type: 'progression', chords: seq, step: 0.9, label: `dim7 → four different I chords` };
          },
        },
      ],
    },

    // ────────────────────────────────────────────────────────────────
    {
      id: 'tritone-sub',
      group: 'Cycles & movement',
      title: 'Tritone Substitution & Half-Step Approach',
      render: (ctx) => {
        const r = Theory.noteToMidi(ctx.key, 4);
        const V = (r + 7) % 12, sub = (V + 6) % 12;
        return `
          <h1>Tritone Sub & the Half-Step Approach</h1>
          <p>Take ${Theory.pcName(V,true)}7 → ${ctx.key}6. The <strong>tritone substitute</strong> for
          ${Theory.pcName(V,true)}7 is ${Theory.pcName(sub,true)}7: the same 3rd and ♭7 (they are a tritone
          apart), but now the root sits a half-step above the tonic and slides chromatically into it.</p>
          <p>Why it works: ${Theory.pcName(V,true)}7 and ${Theory.pcName(sub,true)}7 share the same
          diminished-7 chord on top — they are the same b9 voicing under two different roots.</p>

          <h3>Half-step approach as a general rule</h3>
          <p>Any chord may be approached from a half-step above (or below). In Barry's language:
          the chord on beat 4 is often a <em>chromatic neighbour</em> of the chord on beat 1 of the
          next bar. This is exactly how Bach's chorales connect phrases — chromatic neighbours
          are the universal lubricant.</p>
        `;
      },
      exercises: [
        {
          id: 'tritone-compare',
          title: 'Compare V7 → I and ♭II7 → I',
          description: 'Play the standard V7 → I, then the tritone sub → I.  Same target, different colour.',
          build: (ctx) => {
            const r = Theory.noteToMidi(ctx.key, 4);
            return {
              type: 'progression',
              chords: [
                Theory.buildChord(r + 7, 'dom7'),
                Theory.buildChord(r, 'maj6'),
                Theory.buildChord(r + 1, 'dom7'),
                Theory.buildChord(r, 'maj6'),
              ],
              label: 'V7→I, then ♭II7→I',
            };
          },
        },
      ],
    },

    // ────────────────────────────────────────────────────────────────
    {
      id: 'ii-v-i',
      group: 'Cycles & movement',
      title: 'ii–V–I, in major and minor',
      render: (ctx) => `
        <h1>ii–V–I — the unit of every tune</h1>
        <p>If you can play one ii–V–I beautifully in every key, you can play any standard.
        Barry's ii–V–I is built straight from the 6-dim scale: every chord is a "two chords"
        situation.</p>
        <h3>Major (in ${ctx.key})</h3>
        <ul>
          <li><strong>ii</strong> = ${Theory.pcName((Theory.noteToMidi(ctx.key,4)+2)%12,true)}m7 (which is the relative of IV6)</li>
          <li><strong>V</strong> = ${Theory.pcName((Theory.noteToMidi(ctx.key,4)+7)%12,true)}7 (which is "really" a diminished — see prior lesson)</li>
          <li><strong>I</strong> = ${ctx.key}6</li>
        </ul>
        <h3>Minor (in ${ctx.key}m)</h3>
        <ul>
          <li><strong>iiø</strong> = ${Theory.pcName((Theory.noteToMidi(ctx.key,4)+2)%12,true)}m7♭5 (use the half-dim 6-dim scale)</li>
          <li><strong>V7♭9</strong> = a diminished a half-step above V's root</li>
          <li><strong>i6</strong> = ${ctx.key}m6</li>
        </ul>
        <p>Note how the same diminished chord that is the V7♭9 of major is <em>also</em> the V7♭9
        of the parallel minor: the V chord doesn't know whether you are going major or minor
        until the last instant.</p>
      `,
      exercises: [
        {
          id: 'ii-v-i-major',
          title: 'ii–V–I in ' + 'major',
          description: 'Three chords, even quarter notes, then double-time.',
          build: (ctx) => {
            const r = Theory.noteToMidi(ctx.key, 3);
            return { type: 'progression', chords: [
              Theory.buildChord(r + 2, 'min7'),
              Theory.buildChord(r + 7, 'dom7'),
              Theory.buildChord(r,     'maj6'),
            ], step: 0.9, label: `${ctx.key} ii–V–I` };
          },
        },
        {
          id: 'ii-v-i-minor',
          title: 'ii–V–i in ' + 'minor',
          description: 'Notice the m7♭5 — same notes as a m6 chord whose root is the 3rd of the m7♭5.',
          build: (ctx) => {
            const r = Theory.noteToMidi(ctx.key, 3);
            return { type: 'progression', chords: [
              Theory.buildChord(r + 2, 'm7b5'),
              Theory.buildChord(r + 7 + 1, 'dim7'),   // V7b9 rootless
              Theory.buildChord(r,     'min6'),
            ], step: 0.9, label: `${ctx.key}m iiø–V7♭9–i` };
          },
        },
      ],
    },

    // ────────────────────────────────────────────────────────────────
    {
      id: 'blues',
      group: 'Song-form applications',
      title: 'Apply: 12-Bar Blues',
      render: (ctx) => `
        <h1>12-Bar Blues in ${ctx.key}</h1>
        <p>The Barry Harris move: each chord in the blues is its own 6th-diminished scale.
        On <strong>I</strong>, you alternate <em>I6</em> with <em>vii°7</em>. On <strong>IV</strong>, you alternate
        <em>IV6</em> with the diminished from <em>its</em> 7th. On <strong>V</strong>, you alternate
        <em>V7</em> with the diminished a step above.</p>
        <p>Form (jazz blues):</p>
        <pre style="background:var(--bg-2); padding:8px 12px; border-radius:6px; border:1px solid var(--line); font-family:ui-monospace,monospace; font-size:13px;">
| I7   | IV7  | I7   | I7   |
| IV7  | IV7  | I7   | VI7  |
| ii7  | V7   | I7   | V7   |</pre>
      `,
      exercises: [
        {
          id: 'blues-progression',
          title: 'Play the 12-bar blues, two beats per chord',
          description: 'Use a 6 voicing on each chord. On bar 8, the VI7 is the secondary dominant of ii.',
          build: (ctx) => {
            const r = Theory.noteToMidi(ctx.key, 3);
            const I  = Theory.buildChord(r,     'dom7');
            const IV = Theory.buildChord(r + 5, 'dom7');
            const V  = Theory.buildChord(r + 7, 'dom7');
            const ii = Theory.buildChord(r + 2, 'min7');
            const VI = Theory.buildChord(r + 9, 'dom7');
            return { type: 'progression', chords: [
              I, IV, I, I, IV, IV, I, VI, ii, V, I, V,
            ], step: 0.7, label: `${ctx.key} jazz blues` };
          },
        },
      ],
    },

    // ────────────────────────────────────────────────────────────────
    {
      id: 'rhythm-changes',
      group: 'Song-form applications',
      title: 'Apply: Rhythm Changes A-Section',
      render: (ctx) => `
        <h1>Rhythm Changes A in ${ctx.key}</h1>
        <p>The A section is a four-bar I–VI–ii–V loop, repeated and modified. It is the perfect
        playground for the 6/dim family: every chord change is a half-step move in one or
        two voices.</p>
        <pre style="background:var(--bg-2); padding:8px 12px; border-radius:6px; border:1px solid var(--line); font-family:ui-monospace,monospace; font-size:13px;">
| I  VI | ii V | I  VI | ii V |
| I  I7 | IV ♯iv°| I V | I |</pre>
        <p>The <strong>♯iv°</strong> in bar 6 is the chromatic-passing diminished move Barry talks
        about constantly — and which Bach uses every other chorale (see the next lesson).</p>
      `,
      exercises: [
        {
          id: 'rhythm-a',
          title: 'Play one A-section, two beats per chord',
          description: 'Aim for smooth voice-leading: keep the common tone, move the others by half/whole step.',
          build: (ctx) => {
            const r = Theory.noteToMidi(ctx.key, 3);
            const I   = Theory.buildChord(r,     'maj6');
            const VI  = Theory.buildChord(r + 9, 'dom7');
            const ii  = Theory.buildChord(r + 2, 'min7');
            const V   = Theory.buildChord(r + 7, 'dom7');
            const I7  = Theory.buildChord(r,     'dom7');
            const IV  = Theory.buildChord(r + 5, 'maj6');
            const sharp_iv_dim = Theory.buildChord(r + 6, 'dim7');
            return { type: 'progression', chords: [
              I, VI, ii, V,
              I, VI, ii, V,
              I, I7, IV, sharp_iv_dim,
              I, V,  I,  I,
            ], step: 0.6, label: 'Rhythm changes A' };
          },
        },
      ],
    },

    // ────────────────────────────────────────────────────────────────
    {
      id: 'bach',
      group: 'Classical bridges',
      title: 'Bach: Passing Diminished & Secondary Dominants',
      render: (ctx) => `
        <h1>Bach — the passing diminished is everywhere</h1>
        <p>If Barry's central claim is that "every chord is a 6 or a diminished," J. S. Bach
        had already written the textbook. Inspect any four-part chorale and you will find
        that what looks like ten different chords is, harmonically, two chords with diminished
        passing chords between them.</p>

        <h3>Look at BWV 269 — "Aus meines Herzens Grunde"</h3>
        <p>Phrase 1 in G major. The cadence near the middle goes:
        <code>G → C → G/B → D7 → G</code>. Bach often inserts a passing diminished —
        <code>C → C♯°7 → D7</code> — to reach the dominant. That C♯°7 is, by the trick from the
        previous lesson, exactly D7♭9 without the root. Bach is writing a jazz V7♭9.</p>

        <h3>Common-tone diminished</h3>
        <p>Bach also uses the diminished as a <em>common-tone</em> ornament: he sits on a chord
        and replaces it momentarily with the diminished 7 that shares one note, then resolves
        back. This is the same gesture Barry uses to colour a tonic.</p>

        <h3>The chorale exercise</h3>
        <p>Below: a four-bar Bach-style phrase in ${ctx.key}, with a passing diminished. Play it
        until you can voice it cleanly in both hands.</p>
      `,
      exercises: [
        {
          id: 'bach-passing-dim',
          title: 'Bach cadence — I → IV → ♯iv°7 → V7 → I',
          description: 'The ♯iv°7 is the bridge between IV and V; it is the same chord as V7♭9 without the root.',
          build: (ctx) => {
            const r = Theory.noteToMidi(ctx.key, 3);
            return { type: 'progression', chords: [
              Theory.buildChord(r,     'maj'),
              Theory.buildChord(r + 5, 'maj'),
              Theory.buildChord(r + 6, 'dim7'),
              Theory.buildChord(r + 7, 'dom7'),
              Theory.buildChord(r,     'maj'),
            ], step: 1.0, label: `Bach: I → IV → ♯iv°7 → V7 → I` };
          },
        },
        {
          id: 'bach-secondary',
          title: 'Bach secondary dominant — V7/ii → ii → V → I',
          description: 'Bach loves to tonicize the supertonic on the way to a cadence. The V7/ii here is the same as a #I°7 over an A bass.',
          build: (ctx) => {
            const r = Theory.noteToMidi(ctx.key, 3);
            return { type: 'progression', chords: [
              Theory.buildChord(r + 9, 'dom7'),     // V7/ii
              Theory.buildChord(r + 2, 'min'),
              Theory.buildChord(r + 7, 'dom7'),
              Theory.buildChord(r,     'maj'),
            ], step: 1.0, label: 'V7/ii → ii → V → I' };
          },
        },
      ],
    },

    // ────────────────────────────────────────────────────────────────
    {
      id: 'chopin',
      group: 'Classical bridges',
      title: 'Chopin: Chromatic Voice-Leading & Common-Tone Diminished',
      render: (ctx) => `
        <h1>Chopin — slow chromatic descents and "magic" diminished pivots</h1>
        <p>Chopin shares with Barry an obsession with one technique: <strong>holding a note
        constant and chromatically shifting everything else</strong>. That is the entire texture
        of the Prelude Op.28 No.4 in E minor, and it is how the Nocturne Op.9 No.2 in E♭
        gets its sighing colour.</p>

        <h3>Op.28 No.4 — the chromatic descent</h3>
        <p>The right hand sits on a B (the 5th of E minor) while the inner voices slide down
        by half steps. Each "chord" along the way is a diminished or a half-diminished
        passing chord — exactly Barry's "the chord on beat 4 is a chromatic neighbour" rule.</p>

        <h3>The common-tone diminished</h3>
        <p>Chopin moves between chords a third apart by going through a diminished 7 that
        shares one note with both. Same idea as Barry's "Sister chord" trick: replace a chord
        momentarily with the diminished above its 7th, then move.</p>

        <h3>Nocturne Op.9 No.2 — V7♭9 colour</h3>
        <p>Listen for the moment near the cadence where Chopin writes
        <code>B♭7</code> → <code>C dim7</code> → <code>E♭6</code>. That is V7 → V7♭9-rootless → I6.
        It is a textbook Barry Harris cadence written 130 years before Barry.</p>
      `,
      exercises: [
        {
          id: 'chopin-descent',
          title: 'Chromatic descent over a held top note',
          description: 'Right hand holds the 5th. Left hand walks the bass down by half steps and you play the diminished or half-dim sonority that fits.',
          build: (ctx) => {
            const r = Theory.noteToMidi(ctx.key, 4);
            const top = r + 7; // 5th
            const chords = [];
            for (let i = 0; i < 5; i++) {
              chords.push([r - i, r + 3 - i, r + 6 - i, top]); // walks down, top stays
            }
            return { type: 'progression', chords, step: 0.85, label: 'Chopin-style chromatic descent under a held 5th' };
          },
        },
        {
          id: 'chopin-cadence',
          title: 'V7 → V7♭9 → I (Chopin nocturne cadence)',
          description: 'Slow, with a tiny rubato on the second chord.',
          build: (ctx) => {
            const r = Theory.noteToMidi(ctx.key, 3);
            return { type: 'progression', chords: [
              Theory.buildChord(r + 7, 'dom7'),
              Theory.buildChord(r + 7 + 1, 'dim7'),
              Theory.buildChord(r,     'maj6'),
            ], step: 1.1, label: 'V7 → V7♭9-rootless → I6' };
          },
        },
      ],
    },

    // ────────────────────────────────────────────────────────────────
    {
      id: 'czerny-bertini',
      group: 'Classical bridges',
      title: 'Czerny & Bertini: Daily Drill Patterns',
      render: (ctx) => `
        <h1>Czerny &amp; Bertini — the classical daily drill</h1>
        <p>Carl <strong>Czerny</strong> (Op. 299, "School of Velocity"; Op. 740, "Art of Finger Dexterity")
        and Henri <strong>Bertini</strong> (Op. 100, 24 Études) wrote what are essentially the
        19th-century version of Barry Harris's daily drill book: <em>patterns moved around the
        scale and around all 12 keys</em>.</p>

        <h3>Czerny patterns to steal</h3>
        <ul>
          <li><strong>Op. 299 No. 1</strong> — running 16ths on the major scale. Replace the 7-note
            scale with the 6-dim scale and you are doing Barry's "ascending scale, accenting
            chord tones" drill.</li>
          <li><strong>Op. 740 No. 17</strong> — broken arpeggios outlining I, IV, V. Replace IV with
            its 6-dim family and V with its dominant 6-dim, and the same etude becomes
            modern.</li>
        </ul>

        <h3>Bertini Op. 100 — voice-leading studies</h3>
        <p>Bertini's études are short and pedagogically transparent. Many of them are
        literally "play this voice-led four-part chord pattern around all 12 keys." Compare
        the texture to the <em>Family of Eight</em> drill from this app — it is the same exercise
        in disguise.</p>
      `,
      exercises: [
        {
          id: 'czerny-broken-chord',
          title: 'Czerny-style broken chord pattern',
          description: 'Outline the 6 chord across two octaves, root-3-5-6, then back. Do it in all 12 keys.',
          build: (ctx) => {
            const r = Theory.noteToMidi(ctx.key, 3);
            const c = Theory.buildChord(r, 'maj6');
            const up = c.concat([c[0] + 12, c[1] + 12, c[2] + 12, c[3] + 12]);
            return { type: 'sequence', targetSequence: up.concat(up.slice(0, -1).reverse()), label: `${ctx.key}6 broken — two octaves up & down` };
          },
        },
        {
          id: 'bertini-voice-led',
          title: 'Bertini-style voice-led four-part study',
          description: 'Same as the Family of Eight, but slower: hold each chord one full beat and listen to every voice move.',
          build: (ctx) => {
            const r = Theory.noteToMidi(ctx.key, 3);
            return { type: 'progression', chords: Theory.familyVoicings(r, 'major6dim'), step: 1.1, label: `Bertini-style ${ctx.key} voice-led étude` };
          },
        },
      ],
    },

    // ────────────────────────────────────────────────────────────────
    {
      id: 'brahms',
      group: 'Classical bridges',
      title: 'Brahms: Chromatic Mediants & Augmented Sixths',
      render: (ctx) => `
        <h1>Brahms — chromatic mediants and the German 6th</h1>
        <p>Brahms's harmonic signature is third-related chord motion (<em>chromatic mediants</em>)
        and the lush <em>augmented sixth</em> chord. Both fit cleanly into Barry's worldview.</p>

        <h3>Chromatic mediants ↔ Barry's "sister keys"</h3>
        <p>Brahms loves moving from I to ♭III or ♭VI without modulating — same as Barry's
        "drop a major third and you're in a sister key" trick. Try ${ctx.key}6 → ${Theory.pcName((Theory.noteToMidi(ctx.key,4)+3)%12,true)}6
        → back. The shared note is the third of ${ctx.key} and the fifth of ${Theory.pcName((Theory.noteToMidi(ctx.key,4)+3)%12,true)} — a
        common-tone pivot.</p>

        <h3>The German augmented 6th ≡ dominant 7</h3>
        <p>A <strong>German 6</strong> in the key of ${ctx.key} is spelled
        <code>♭6 1 ♭3 ♯4</code>. Enharmonically it is the same four notes as
        <code>♭VI7</code>: a dominant-7 chord. So a Brahms intermezzo cadence that goes
        Ger6 → V → I is, in jazz terms, ♭II-tritone-sub → V → I, or simply the descent
        of a half step into the dominant. Once you see this, the late-Romantic and the
        bebop blur into the same musical language.</p>
      `,
      exercises: [
        {
          id: 'brahms-mediants',
          title: 'Chromatic mediant motion',
          description: 'I6 → ♭III6 → I6 → ♭VI6 → I6 in the chosen key. Hold the common tone between each pair.',
          build: (ctx) => {
            const r = Theory.noteToMidi(ctx.key, 3);
            return { type: 'progression', chords: [
              Theory.buildChord(r,     'maj6'),
              Theory.buildChord(r + 3, 'maj6'),
              Theory.buildChord(r,     'maj6'),
              Theory.buildChord(r + 8, 'maj6'),
              Theory.buildChord(r,     'maj6'),
            ], step: 1.0, label: `${ctx.key} chromatic mediants` };
          },
        },
        {
          id: 'german-6',
          title: 'German 6 = tritone-sub V7',
          description: 'Play the German 6 (♭6 1 ♭3 ♯4), then V, then I. Notice how that first chord is enharmonically a dominant 7.',
          build: (ctx) => {
            const r = Theory.noteToMidi(ctx.key, 3);
            // Ger6 in ${ctx.key}: notes ♭6, 1, ♭3, ♯4 = r+8, r+12, r+15, r+18
            const ger = [r + 8, r + 12, r + 15, r + 18];
            return { type: 'progression', chords: [
              ger,
              Theory.buildChord(r + 7, 'dom7'),
              Theory.buildChord(r,     'maj6'),
            ], step: 1.1, label: `Ger+6 → V7 → ${ctx.key}6` };
          },
        },
      ],
    },

    // ────────────────────────────────────────────────────────────────
    {
      id: 'schoenberg',
      group: 'Classical bridges',
      title: 'Schoenberg: When the Diminished Wins',
      render: (ctx) => `
        <h1>Schoenberg — when diminished symmetry takes over</h1>
        <p>Barry Harris's system rests on <em>asymmetry</em>: the 6 chord is asymmetric (it has a
        root), but the diminished 7 is perfectly <strong>symmetric</strong> — four minor thirds
        stacked. The diminished does not have a root; any of its four notes can be the root.
        That symmetry is what gives it its "magic substitution" power.</p>

        <p>Arnold Schoenberg pushed that observation one step further. In Op. 11 No. 1 (1909),
        he writes whole passages in which the only chord type is the diminished or its
        near-cousin — and because the diminished has no root, tonality dissolves. The piece
        sounds like a Barry Harris exercise stripped of its anchors.</p>

        <h3>What to listen for</h3>
        <ul>
          <li>Stacked minor thirds in the left hand (e.g. C–E♭–G♭–A — a diminished 7).</li>
          <li>"Resolutions" by half step into another diminished 7 instead of a 6 chord. The
          ear keeps expecting Barry's resolution and never gets it.</li>
          <li>Op. 19 No. 6 — six chords, slow, in memory of Mahler. Each chord is a diminished
          coloured by one chromatic addition. Pure ambient harmony.</li>
        </ul>

        <blockquote>
        Why study this for Barry's system? Because Schoenberg shows you the <em>limit</em>: the
        diminished is so powerful that without the 6 chord to anchor it, you get pure
        ambiguity. Bebop is the music that walks right up to that line — and steps back.
        </blockquote>
      `,
      exercises: [
        {
          id: 'schoenberg-dim-stack',
          title: 'Stack and shift diminished chords',
          description: 'Play a diminished 7, move it down a half step, down again, down again. ' +
                       'You traverse all 12 pitches in 3 chords. That is Schoenberg.',
          build: (ctx) => {
            const r = Theory.noteToMidi(ctx.key, 3);
            return { type: 'progression', chords: [
              Theory.buildChord(r,      'dim7'),
              Theory.buildChord(r - 1,  'dim7'),
              Theory.buildChord(r - 2,  'dim7'),
            ], step: 1.3, label: 'Diminished traversal — all 12 pitches in 3 chords' };
          },
        },
        {
          id: 'schoenberg-resolve',
          title: 'Anchor the diminished — Barry vs Schoenberg',
          description: 'First play dim7 → 6 (Barry). Then play dim7 → dim7 (Schoenberg). Same first chord; different worlds.',
          build: (ctx) => {
            const r = Theory.noteToMidi(ctx.key, 3);
            return { type: 'progression', chords: [
              Theory.buildChord(r + 11, 'dim7'),
              Theory.buildChord(r,      'maj6'),
              Theory.buildChord(r + 11, 'dim7'),
              Theory.buildChord(r + 10, 'dim7'),
            ], step: 1.2, label: 'dim7 → I6   then   dim7 → dim7' };
          },
        },
      ],
    },

  ];

  global.Lessons = { LESSONS };
})(window);
