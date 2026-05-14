(function () {
  const KEYS = ['C', 'Db', 'D', 'Eb', 'E', 'F', 'Gb', 'G', 'Ab', 'A', 'Bb', 'B'];
  const STORAGE = 'bh-tutor:v1';

  const state = {
    key: 'C',
    lessonId: 'welcome',
    midiConnected: false,
  };

  let piano = null;   // returned by Piano.render()
  let activeCleanups = []; // MIDI listener teardown handlers for the current lesson

  // ─── persistence ─────────────────────────────────────────────────────────
  function load() {
    try {
      const raw = localStorage.getItem(STORAGE);
      if (!raw) return;
      const o = JSON.parse(raw);
      if (o.key && KEYS.includes(o.key)) state.key = o.key;
      if (o.lessonId) state.lessonId = o.lessonId;
    } catch (_) {}
  }
  function save() {
    try { localStorage.setItem(STORAGE, JSON.stringify({ key: state.key, lessonId: state.lessonId })); } catch (_) {}
  }

  // ─── sidebar ─────────────────────────────────────────────────────────────
  function renderSidebar() {
    const nav = document.getElementById('lessonNav');
    nav.innerHTML = '';
    const groups = {};
    const order = [];
    Lessons.LESSONS.forEach((l, idx) => {
      if (!groups[l.group]) { groups[l.group] = []; order.push(l.group); }
      groups[l.group].push({ ...l, idx });
    });
    order.forEach(group => {
      const h = document.createElement('h3');
      h.textContent = group;
      nav.appendChild(h);
      groups[group].forEach(l => {
        const a = document.createElement('a');
        a.className = 'lesson-item' + (l.id === state.lessonId ? ' active' : '');
        a.dataset.id = l.id;
        a.innerHTML = `<span class="lesson-num">${String(l.idx + 1).padStart(2, '0')}</span>${l.title}`;
        a.addEventListener('click', () => selectLesson(l.id));
        nav.appendChild(a);
      });
    });
  }

  function selectLesson(id) {
    state.lessonId = id;
    save();
    renderSidebar();
    renderLesson();
  }

  // ─── lesson rendering ────────────────────────────────────────────────────
  function renderLesson() {
    teardownExercises();
    const lesson = Lessons.LESSONS.find(l => l.id === state.lessonId) || Lessons.LESSONS[0];
    const view = document.getElementById('lessonView');
    const ctx = { key: state.key };
    const body = typeof lesson.render === 'function' ? lesson.render(ctx) : '';
    view.innerHTML = body;

    if (lesson.exercises && lesson.exercises.length) {
      const wrap = document.createElement('div');
      wrap.innerHTML = '<h2>Exercises</h2>';
      lesson.exercises.forEach(ex => wrap.appendChild(buildExercise(ex, ctx)));
      view.appendChild(wrap);
    }

    // Reset piano highlights when switching lessons.
    if (piano) piano.clearAll();
  }

  function buildExercise(ex, ctx) {
    const built = ex.build ? ex.build(ctx) : {};
    const div = document.createElement('div');
    div.className = 'exercise';
    div.innerHTML = `
      <h4>${ex.title}</h4>
      <div class="ex-body">${ex.description ? `<p>${ex.description}</p>` : ''}
        <div class="target-display">${built.label || ''}</div>
      </div>
      <div class="exercise-controls"></div>
      <div class="progress-bar" style="display:none;"><div></div></div>
    `;
    const controls  = div.querySelector('.exercise-controls');
    const progress  = div.querySelector('.progress-bar');
    const progFill  = progress.querySelector('div');
    const targetDisplay = div.querySelector('.target-display');

    const setStatus = (text) => { targetDisplay.textContent = (built.label || '') + (text ? ' — ' + text : ''); };

    if (built.type === 'sequence') {
      const seq = built.targetSequence;

      const playBtn = mkBtn('Play example', 'primary', async () => {
        if (piano) piano.highlight(seq, 'highlight');
        await Piano.playSequence(seq, { step: built.step || 0.32 });
      });
      const showBtn = mkBtn('Show on piano', null, () => {
        if (piano) piano.highlight(seq, 'highlight');
      });
      const checkBtn = mkBtn('Practice on MIDI', 'primary', () => startSequenceCheck());
      controls.append(playBtn, showBtn, checkBtn);

      function startSequenceCheck() {
        if (!state.midiConnected) { setStatus('connect MIDI first'); return; }
        if (piano) piano.clearAll();
        progress.style.display = 'block'; progFill.style.width = '0%';
        let idx = 0;
        const highlightNext = () => {
          if (piano) piano.highlight([seq[idx]], 'target');
        };
        highlightNext();
        setStatus(`note 1 / ${seq.length}`);
        const stop = Exercises.startSequenceCheck({
          target: seq,
          strictOctave: false,
          onProgress: (i, total) => {
            idx = i;
            progFill.style.width = `${(i / total) * 100}%`;
            if (i < total) { setStatus(`note ${i + 1} / ${total}`); highlightNext(); }
          },
          onComplete: () => {
            setStatus('✓ complete');
            progFill.style.width = '100%';
            if (piano) piano.clearAll();
          },
          onWrong: (got, want) => {
            if (piano) piano.markWrong(got);
            setStatus(`expected ${Theory.midiToName(want, true)}, got ${Theory.midiToName(got, true)}`);
          },
        });
        activeCleanups.push(stop);
      }

    } else if (built.type === 'chord') {
      const chord = built.targetChord;

      const playBtn = mkBtn('Play example', 'primary', async () => {
        if (piano) piano.highlight(chord, 'highlight');
        await Piano.playChord(chord);
      });
      const showBtn = mkBtn('Show on piano', null, () => { if (piano) piano.highlight(chord, 'highlight'); });
      const checkBtn = mkBtn('MIDI check — hold the chord', 'primary', () => {
        if (!state.midiConnected) { setStatus('connect MIDI first'); return; }
        if (piano) piano.highlight(chord, 'target');
        setStatus('hold the four notes…');
        const stop = Exercises.startChordCheck({
          target: chord,
          onComplete: () => { setStatus('✓ matched'); if (piano) piano.clearAll(); },
        });
        activeCleanups.push(stop);
      });
      controls.append(playBtn, showBtn, checkBtn);

    } else if (built.type === 'progression') {
      const chords = built.chords;
      let pos = 0;

      const playBtn = mkBtn('Play progression', 'primary', async () => {
        await Piano.playChordProgression(chords, { step: built.step || 1.0 });
        // step through visually in time with playback
        chords.forEach((c, i) => setTimeout(() => {
          if (piano) piano.highlight(c, 'highlight');
        }, i * (built.step || 1.0) * 1000));
      });
      const showOne = mkBtn('Next chord', null, () => {
        if (piano) piano.highlight(chords[pos], 'highlight');
        setStatus(`chord ${pos + 1} / ${chords.length}`);
        pos = (pos + 1) % chords.length;
      });
      const reset = mkBtn('Restart', 'ghost', () => { pos = 0; if (piano) piano.clearAll(); setStatus(''); });
      controls.append(playBtn, showOne, reset);
    } else {
      controls.innerHTML = '<span class="status">No interactive action for this exercise.</span>';
    }
    return div;
  }

  function mkBtn(label, kind, onClick) {
    const b = document.createElement('button');
    b.className = 'btn' + (kind ? ' ' + kind : '');
    b.textContent = label;
    b.addEventListener('click', onClick);
    return b;
  }

  function teardownExercises() {
    activeCleanups.forEach(fn => { try { fn(); } catch (_) {} });
    activeCleanups = [];
  }

  // ─── top bar wiring ──────────────────────────────────────────────────────
  function setKey(newKey) {
    state.key = newKey;
    document.getElementById('globalKey').value = newKey;
    save();
    renderLesson();
  }

  function wireTopBar() {
    const sel = document.getElementById('globalKey');
    sel.value = state.key;
    sel.addEventListener('change', () => setKey(sel.value));

    document.getElementById('randomKeyBtn').addEventListener('click', () => {
      const next = KEYS[Math.floor(Math.random() * KEYS.length)];
      setKey(next);
    });

    document.getElementById('midiConnectBtn').addEventListener('click', async () => {
      const status = document.getElementById('midiStatus');
      try {
        await MIDI.init();
        state.midiConnected = true;
        const names = MIDI.inputs();
        status.textContent = names.length
          ? `MIDI: ${names.join(', ')}`
          : 'MIDI: connected, no inputs detected';
        status.classList.add('ok');
        MIDI.onNote(ev => {
          if (!piano) return;
          if (ev.type === 'on') {
            piano.markPlayed(ev.midi, true);
            Piano.attack(ev.midi);
          } else {
            piano.markPlayed(ev.midi, false);
            Piano.release(ev.midi);
          }
        });
      } catch (e) {
        status.textContent = 'MIDI: ' + e.message;
        status.classList.add('err');
      }
    });

    document.getElementById('audioStartBtn').addEventListener('click', async () => {
      const status = document.getElementById('audioStatus');
      try {
        await Tone.start();
        await Piano.initAudio((t, kind) => {
          status.textContent = t;
          status.classList.toggle('ok', kind === 'ok');
        });
        status.textContent = 'Audio: ready';
        status.classList.add('ok');
      } catch (e) {
        status.textContent = 'Audio: ' + e.message;
        status.classList.add('err');
      }
    });

    document.getElementById('clearHighlightBtn').addEventListener('click', () => {
      if (piano) piano.clearAll();
    });
  }

  // ─── boot ────────────────────────────────────────────────────────────────
  function boot() {
    load();
    piano = Piano.render(document.getElementById('pianoContainer'), { startMidi: 36, endMidi: 84 });
    wireTopBar();
    renderSidebar();
    renderLesson();
  }
  document.addEventListener('DOMContentLoaded', boot);
})();
