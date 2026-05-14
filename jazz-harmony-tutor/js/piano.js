(function (global) {
  const WHITE_W = 36, WHITE_H = 160, BLACK_W = 22, BLACK_H = 100;
  const BLACK_PC = { 1: true, 3: true, 6: true, 8: true, 10: true };

  let synth = null;
  let sampleLoadPromise = null;

  async function initAudio(onStatus) {
    if (synth) return synth;
    if (typeof Tone === 'undefined') {
      throw new Error('Tone.js failed to load (offline?).');
    }
    try {
      const s = new Tone.Sampler({
        urls: {
          A1: 'A1.mp3', A2: 'A2.mp3', A3: 'A3.mp3', A4: 'A4.mp3', A5: 'A5.mp3', A6: 'A6.mp3',
          C2: 'C2.mp3', C3: 'C3.mp3', C4: 'C4.mp3', C5: 'C5.mp3', C6: 'C6.mp3',
          'D#2': 'Ds2.mp3', 'D#3': 'Ds3.mp3', 'D#4': 'Ds4.mp3', 'D#5': 'Ds5.mp3',
          'F#2': 'Fs2.mp3', 'F#3': 'Fs3.mp3', 'F#4': 'Fs4.mp3', 'F#5': 'Fs5.mp3',
        },
        baseUrl: 'https://tonejs.github.io/audio/salamander/',
        release: 1,
      }).toDestination();
      sampleLoadPromise = Tone.loaded().then(() => {
        if (onStatus) onStatus('Audio: piano samples loaded', 'ok');
      }).catch(() => {
        if (onStatus) onStatus('Audio: using synth fallback', 'ok');
      });
      synth = s;
      if (onStatus) onStatus('Audio: loading samples…');
    } catch (e) {
      synth = new Tone.PolySynth(Tone.Synth).toDestination();
      if (onStatus) onStatus('Audio: synth fallback', 'ok');
    }
    return synth;
  }

  function ensureSamplesLoaded() {
    return sampleLoadPromise || Promise.resolve();
  }

  function render(container, opts) {
    opts = opts || {};
    const startMidi = opts.startMidi || 36; // C2
    const endMidi   = opts.endMidi   || 84; // C6
    container.innerHTML = '';
    const whiteCount = (function () {
      let c = 0;
      for (let m = startMidi; m <= endMidi; m++) if (!BLACK_PC[m % 12]) c++;
      return c;
    })();
    const width = whiteCount * WHITE_W;
    const svgNS = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(svgNS, 'svg');
    svg.setAttribute('viewBox', `0 0 ${width} ${WHITE_H}`);
    svg.setAttribute('class', 'piano-svg');
    svg.setAttribute('preserveAspectRatio', 'xMidYMid meet');

    const xByMidi = {};
    let wIdx = 0;
    for (let m = startMidi; m <= endMidi; m++) {
      if (!BLACK_PC[m % 12]) {
        const x = wIdx * WHITE_W;
        xByMidi[m] = x;
        const r = document.createElementNS(svgNS, 'rect');
        r.setAttribute('x', x); r.setAttribute('y', 0);
        r.setAttribute('width', WHITE_W); r.setAttribute('height', WHITE_H);
        r.setAttribute('class', 'key-white'); r.dataset.midi = m;
        svg.appendChild(r);
        if (m % 12 === 0) {
          const t = document.createElementNS(svgNS, 'text');
          t.setAttribute('x', x + WHITE_W / 2);
          t.setAttribute('y', WHITE_H - 8);
          t.setAttribute('text-anchor', 'middle');
          t.setAttribute('class', 'key-label');
          t.textContent = 'C' + (Math.floor(m / 12) - 1);
          svg.appendChild(t);
        }
        wIdx++;
      }
    }
    for (let m = startMidi; m <= endMidi; m++) {
      if (BLACK_PC[m % 12]) {
        const prevWhite = m - 1;
        const x = xByMidi[prevWhite] + WHITE_W - BLACK_W / 2;
        const r = document.createElementNS(svgNS, 'rect');
        r.setAttribute('x', x); r.setAttribute('y', 0);
        r.setAttribute('width', BLACK_W); r.setAttribute('height', BLACK_H);
        r.setAttribute('class', 'key-black'); r.dataset.midi = m;
        svg.appendChild(r);
      }
    }
    container.appendChild(svg);

    function getKey(midi) { return svg.querySelector(`[data-midi="${midi}"]`); }

    svg.addEventListener('mousedown', async (e) => {
      const t = e.target;
      if (!t.dataset || !t.dataset.midi) return;
      await Tone.start();
      await initAudio();
      const midi = parseInt(t.dataset.midi, 10);
      attack(midi);
      t.classList.add('active');
      const up = () => { release(midi); t.classList.remove('active'); document.removeEventListener('mouseup', up); };
      document.addEventListener('mouseup', up);
    });

    return {
      svg,
      highlight(midiArr, cls) {
        cls = cls || 'highlight';
        svg.querySelectorAll('.' + cls).forEach(el => el.classList.remove(cls));
        (midiArr || []).forEach(m => { const el = getKey(m); if (el) el.classList.add(cls); });
      },
      markPlayed(midi, on) {
        const el = getKey(midi);
        if (el) el.classList.toggle('played', !!on);
      },
      markCorrect(midi) { const el = getKey(midi); if (el) { el.classList.add('correct'); setTimeout(() => el.classList.remove('correct'), 400); } },
      markWrong(midi)   { const el = getKey(midi); if (el) { el.classList.add('wrong');   setTimeout(() => el.classList.remove('wrong'),   400); } },
      clearAll() {
        svg.querySelectorAll('.highlight,.played,.target,.correct,.wrong,.active')
          .forEach(el => el.classList.remove('highlight', 'played', 'target', 'correct', 'wrong', 'active'));
      },
    };
  }

  function attack(midi) {
    if (!synth) return;
    synth.triggerAttack(Theory.midiToName(midi));
  }
  function release(midi) {
    if (!synth) return;
    synth.triggerRelease(Theory.midiToName(midi));
  }
  async function playSequence(midiArr, opts) {
    opts = opts || {};
    await Tone.start();
    await initAudio();
    await ensureSamplesLoaded();
    const step = opts.step || 0.32;
    const dur  = opts.dur  || 0.28;
    const now = Tone.now() + 0.05;
    midiArr.forEach((m, i) => {
      synth.triggerAttackRelease(Theory.midiToName(m), dur, now + i * step);
    });
    return (midiArr.length * step + dur) * 1000;
  }
  async function playChord(midiArr, opts) {
    opts = opts || {};
    await Tone.start();
    await initAudio();
    await ensureSamplesLoaded();
    const names = midiArr.map(m => Theory.midiToName(m));
    synth.triggerAttackRelease(names, opts.dur || 1.2);
  }
  async function playChordProgression(chords, opts) {
    opts = opts || {};
    await Tone.start();
    await initAudio();
    await ensureSamplesLoaded();
    const step = opts.step || 1.0;
    const dur  = opts.dur  || 0.9;
    const now = Tone.now() + 0.05;
    chords.forEach((c, i) => {
      const names = c.map(m => Theory.midiToName(m));
      synth.triggerAttackRelease(names, dur, now + i * step);
    });
  }

  global.Piano = {
    render, initAudio, attack, release,
    playSequence, playChord, playChordProgression,
  };
})(window);
