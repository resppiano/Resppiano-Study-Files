(function (global) {
  const ALL_KEYS = ['C', 'Db', 'D', 'Eb', 'E', 'F', 'Gb', 'G', 'Ab', 'A', 'Bb', 'B'];

  function randomKey() { return ALL_KEYS[Math.floor(Math.random() * 12)]; }

  function scaleSequence(scaleType, rootName, octave, opts) {
    opts = opts || {};
    const rootMidi = Theory.noteToMidi(rootName, octave === undefined ? 4 : octave);
    const up = Theory.buildScale(rootMidi, scaleType).concat(rootMidi + 12);
    if (opts.upDown) return up.concat(up.slice(0, -1).reverse());
    return up;
  }

  function dominantToTonic(keyRootName, mode, octave) {
    const root = Theory.noteToMidi(keyRootName, octave === undefined ? 4 : octave);
    const tones = Theory.iiVI(root, mode);
    if (mode === 'minor') return [tones.ii, tones.V, tones.i];
    return [tones.ii, tones.V, tones.I];
  }

  function dominantDiminishedCycle(startName, octave) {
    // Each V7 paired with its rootless b9 (= dim7 a half step above the root).
    const root = Theory.noteToMidi(startName, octave === undefined ? 3 : octave);
    const out = [];
    for (let i = 0; i < 12; i++) {
      const v = root + (i * 5) % 12; // cycle of 4ths upward
      out.push({
        label: Theory.pcName((v) % 12, true) + '7',
        chord: Theory.buildChord(v, 'dom7'),
        dim:   Theory.buildChord(v + 1, 'dim7'),
      });
    }
    return out;
  }

  // A simple MIDI-checker session: user must play target sequence (pitch-classes,
  // in order, octave-insensitive). Octave-strict mode is also offered.
  function startSequenceCheck(opts) {
    const target = opts.target.slice();
    const strictOctave = !!opts.strictOctave;
    const onProgress = opts.onProgress || (() => {});
    const onComplete = opts.onComplete || (() => {});
    const onWrong    = opts.onWrong    || (() => {});

    let idx = 0;
    onProgress(idx, target.length);

    const unsub = MIDI.onNote(ev => {
      if (ev.type !== 'on') return;
      const need = target[idx];
      const ok = strictOctave ? (ev.midi === need) : ((ev.midi % 12) === (need % 12));
      if (ok) {
        idx++;
        onProgress(idx, target.length);
        if (idx === target.length) { unsub(); onComplete(); }
      } else {
        onWrong(ev.midi, need);
      }
    });
    return () => unsub();
  }

  // Chord-set check: user must hold ALL pitch-classes of the target chord simultaneously
  // (or within a short window). Used for "play the 6 chord" / "play the dim7".
  function startChordCheck(opts) {
    const targetPcs = new Set(opts.target.map(m => m % 12));
    const onComplete = opts.onComplete || (() => {});
    const held = new Set();
    const unsub = MIDI.onNote(ev => {
      if (ev.type === 'on') held.add(ev.midi);
      else held.delete(ev.midi);
      const heldPcs = new Set(Array.from(held).map(m => m % 12));
      // Are all target pcs held and no foreign pcs present?
      let allIn = true;
      for (const p of targetPcs) if (!heldPcs.has(p)) { allIn = false; break; }
      let onlyTarget = true;
      for (const p of heldPcs) if (!targetPcs.has(p)) { onlyTarget = false; break; }
      if (allIn && onlyTarget && heldPcs.size === targetPcs.size) {
        unsub();
        onComplete();
      }
    });
    return () => unsub();
  }

  global.Exercises = {
    ALL_KEYS, randomKey,
    scaleSequence, dominantToTonic, dominantDiminishedCycle,
    startSequenceCheck, startChordCheck,
  };
})(window);
