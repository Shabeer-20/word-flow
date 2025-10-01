// src/utils/tts.js
const DEFAULT_VOICE_WAIT_MS = 1200;

const normalize = (s) => (s ? s.toLowerCase() : '');

const bestMatchVoice = (voices, targetLocale) => {
  if (!voices || voices.length === 0) return null;
  const target = normalize(targetLocale || '');

  // 1) exact lang match (e.g., "ta-IN")
  let v = voices.find(v => normalize(v.lang) === target);
  if (v) return v;

  // 2) startsWith primary code (e.g., "ta" matches "ta-IN")
  const primary = target.split('-')[0];
  if (primary) {
    v = voices.find(v => normalize(v.lang).startsWith(primary));
    if (v) return v;
  }

  // 3) name contains primary lang name (some voices are named "Google हिन्दी")
  if (primary) {
    v = voices.find(voice => voice.name && voice.name.toLowerCase().includes(primary));
    if (v) return v;
  }

  // 4) any voice that looks non-English if target not en
  if (primary && primary !== 'en') {
    v = voices.find(voice => !normalize(voice.lang).startsWith('en'));
    if (v) return v;
  }

  // 5) fallback to first voice
  return voices[0] || null;
};

const loadVoicesOnce = () => {
  // returns a promise that resolves to voices array
  return new Promise((resolve) => {
    if (!('speechSynthesis' in window)) {
      resolve([]);
      return;
    }
    const synth = window.speechSynthesis;
    let voices = synth.getVoices();
    if (voices && voices.length) {
      resolve(voices);
      return;
    }

    // Wait for onvoiceschanged but also timeout as fallback
    let resolved = false;
    const onVoices = () => {
      if (resolved) return;
      voices = synth.getVoices();
      if (voices && voices.length) {
        resolved = true;
        synth.onvoiceschanged = null;
        resolve(voices);
      }
    };

    synth.onvoiceschanged = onVoices;

    // fallback timeout in case onvoiceschanged doesn't fire quickly
    setTimeout(() => {
      if (resolved) return;
      voices = synth.getVoices() || [];
      resolved = true;
      synth.onvoiceschanged = null;
      resolve(voices);
    }, DEFAULT_VOICE_WAIT_MS);
  });
};

/**
 * TTS helper with:
 *  - init(): preload voices (call once on user gesture)
 *  - speak(text, locale): speak with best voice or fallback to setting utterance.lang
 *  - getAvailableVoices(): returns voices array
 */
const TTS = {
  _voices: [],
  _ready: false,

  async init() {
    if (this._ready) return this._voices;
    this._voices = await loadVoicesOnce();
    this._ready = true;
    return this._voices;
  },

  async getAvailableVoices() {
    await this.init();
    return this._voices;
  },

  async speak(text, locale = 'en-US', opts = {}) {
    if (!('speechSynthesis' in window)) {
      console.warn('TTS: SpeechSynthesis not supported in this browser.');
      return Promise.resolve();
    }

    // ensure voices loaded
    await this.init();
    const voices = this._voices;

    // choose best voice
    const voice = bestMatchVoice(voices, locale);

    // create utterance
    const u = new SpeechSynthesisUtterance(text || '');
    // Set language always (important). Browser may still choose voice differently.
    if (locale) u.lang = locale;

    if (voice) {
      try {
        u.voice = voice;
      } catch (e) {
        // ignore if voice can't be set
      }
    }

    // options
    u.rate = typeof opts.rate === 'number' ? opts.rate : 1;
    u.pitch = typeof opts.pitch === 'number' ? opts.pitch : 1;
    u.volume = typeof opts.volume === 'number' ? opts.volume : 1;

    // cancel any playing before speak
    window.speechSynthesis.cancel();
    return new Promise((resolve) => {
      u.onend = () => resolve();
      u.onerror = () => resolve();
      window.speechSynthesis.speak(u);
    });
  },

  // Optional: attempt to speak, or return false if not supported / no suitable voice
  async speakIfAvailable(text, locale) {
    await this.init();
    const v = bestMatchVoice(this._voices, locale);
    if (!v && (!('speechSynthesis' in window))) return false;
    await this.speak(text, locale);
    return true;
  }
};

export default TTS;
