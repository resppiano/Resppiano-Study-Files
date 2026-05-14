(function (global) {
  const listeners = new Set();
  let access = null;

  async function init() {
    if (!navigator.requestMIDIAccess) {
      throw new Error('Web MIDI is not supported in this browser. Use Chrome, Edge, or Opera.');
    }
    access = await navigator.requestMIDIAccess({ sysex: false });
    attachInputs();
    access.onstatechange = attachInputs;
    return access;
  }
  function attachInputs() {
    if (!access) return;
    for (const input of access.inputs.values()) {
      input.onmidimessage = handleMessage;
    }
  }
  function handleMessage(msg) {
    const [status, data1, data2] = msg.data;
    const cmd = status & 0xf0;
    if (cmd === 0x90 && data2 > 0)      emit({ type: 'on',  midi: data1, velocity: data2 });
    else if (cmd === 0x80 || (cmd === 0x90 && data2 === 0)) emit({ type: 'off', midi: data1 });
  }
  function emit(e) { listeners.forEach(fn => { try { fn(e); } catch (_) {} }); }
  function onNote(fn) { listeners.add(fn); return () => listeners.delete(fn); }
  function inputs() {
    if (!access) return [];
    return Array.from(access.inputs.values()).map(i => i.name);
  }
  global.MIDI = { init, onNote, inputs };
})(window);
