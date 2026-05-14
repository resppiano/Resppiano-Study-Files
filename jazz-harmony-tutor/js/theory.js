(function (global) {
  const NOTE_SHARP = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
  const NOTE_FLAT  = ['C', 'Db', 'D', 'Eb', 'E', 'F', 'Gb', 'G', 'Ab', 'A', 'Bb', 'B'];
  const LETTER_PC  = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };

  function noteToMidi(name, octave) {
    const m = String(name).match(/^([A-Ga-g])([b#]?)(-?\d+)?$/);
    if (!m) return null;
    const letter = m[1].toUpperCase();
    const acc = m[2] === '#' ? 1 : m[2] === 'b' ? -1 : 0;
    const oct = m[3] !== undefined && m[3] !== '' ? parseInt(m[3], 10) : (octave === undefined ? 4 : octave);
    return 12 * (oct + 1) + LETTER_PC[letter] + acc;
  }

  function midiToName(midi, useFlats) {
    const names = useFlats ? NOTE_FLAT : NOTE_SHARP;
    const oct = Math.floor(midi / 12) - 1;
    return names[((midi % 12) + 12) % 12] + oct;
  }

  function pcName(pc, useFlats) {
    const names = useFlats ? NOTE_FLAT : NOTE_SHARP;
    return names[((pc % 12) + 12) % 12];
  }

  // Scale formulas — semitone offsets from the root.
  const SCALES = {
    major:        [0, 2, 4, 5, 7, 9, 11],
    naturalMinor: [0, 2, 3, 5, 7, 8, 10],
    // Barry Harris 8-note "6th-diminished" scales.
    major6dim:    [0, 2, 4, 5, 7, 8, 9, 11],   // 1 2 3 4 5 b6 6 7
    minor6dim:    [0, 2, 3, 5, 7, 8, 9, 11],   // 1 2 b3 4 5 b6 6 7  (minor with raised 7)
    dominant6dim: [0, 2, 4, 5, 7, 9, 10, 11],  // 1 2 3 4 5 6 b7 7
    halfDim6dim:  [0, 2, 3, 5, 6, 8, 9, 11],   // 1 2 b3 4 b5 b6 6 7
    diminishedWH: [0, 2, 3, 5, 6, 8, 9, 11],
    diminishedHW: [0, 1, 3, 4, 6, 7, 9, 10],
    bebopDom:     [0, 2, 4, 5, 7, 9, 10, 11],  // same as dominant6dim — passing 7
  };

  const CHORDS = {
    maj:    [0, 4, 7],
    min:    [0, 3, 7],
    dim:    [0, 3, 6],
    aug:    [0, 4, 8],
    maj6:   [0, 4, 7, 9],
    min6:   [0, 3, 7, 9],
    dim7:   [0, 3, 6, 9],
    dom7:   [0, 4, 7, 10],
    maj7:   [0, 4, 7, 11],
    min7:   [0, 3, 7, 10],
    m7b5:   [0, 3, 6, 10],
    dom7b9: [0, 4, 7, 10, 13],
  };

  function buildScale(rootMidi, type) {
    const f = SCALES[type];
    if (!f) throw new Error('Unknown scale: ' + type);
    return f.map(i => rootMidi + i);
  }

  function buildChord(rootMidi, type) {
    const f = CHORDS[type];
    if (!f) throw new Error('Unknown chord: ' + type);
    return f.map(i => rootMidi + i);
  }

  // The two chords inside the major 6th-diminished scale, alternating notes.
  // Index 0,2,4,6 = the 6 chord;  index 1,3,5,7 = the dim7.
  function familyFromMajor6Dim(rootMidi) {
    const scale = buildScale(rootMidi, 'major6dim');
    return {
      scale,
      sixth: [scale[0], scale[2], scale[4], scale[6]],
      dim7:  [scale[1], scale[3], scale[5], scale[7]],
    };
  }

  // Voice-led alternating chords up one octave of the scale (8 four-note chords).
  function familyVoicings(rootMidi, scaleType) {
    scaleType = scaleType || 'major6dim';
    const scale = buildScale(rootMidi, scaleType);
    const ext = scale.concat(scale.map(n => n + 12)).concat(scale.map(n => n + 24));
    const chords = [];
    for (let i = 0; i < scale.length; i++) {
      chords.push([ext[i], ext[i + 2], ext[i + 4], ext[i + 6]]);
    }
    return chords;
  }

  // ii-V-I (or i) midi chord roots given a key root midi.
  function iiVI(keyRootMidi, mode) {
    if (mode === 'minor') {
      return {
        ii:  buildChord(keyRootMidi + 2, 'm7b5'),
        V:   buildChord(keyRootMidi + 7, 'dom7b9'),
        i:   buildChord(keyRootMidi,     'min6'),
      };
    }
    return {
      ii: buildChord(keyRootMidi + 2, 'min7'),
      V:  buildChord(keyRootMidi + 7, 'dom7'),
      I:  buildChord(keyRootMidi,     'maj6'),
    };
  }

  global.Theory = {
    NOTE_SHARP, NOTE_FLAT, SCALES, CHORDS,
    noteToMidi, midiToName, pcName,
    buildScale, buildChord,
    familyFromMajor6Dim, familyVoicings,
    iiVI,
  };
})(window);
