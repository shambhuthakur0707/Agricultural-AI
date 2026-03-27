// Voice Service - wraps Web Speech API for recognition + synthesis

export class VoiceService {
  constructor() {
    this.recognition = null;
    this.synthesis = window.speechSynthesis || null;
    this.isListening = false;
    this.isSpeaking = false;
    this.lang = 'en-US';
    this.onResult = null;
    this.onStart = null;
    this.onEnd = null;
    this.onError = null;
    this.supported = this._checkSupport();
    this._initRecognition();
  }

  _checkSupport() {
    return !!(window.SpeechRecognition || window.webkitSpeechRecognition);
  }

  _initRecognition() {
    if (!this.supported) return;
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    this.recognition = new SpeechRecognition();
    this.recognition.continuous = false;
    this.recognition.interimResults = true;
    this.recognition.maxAlternatives = 1;
    this.recognition.lang = this.lang;

    this.recognition.onstart = () => {
      this.isListening = true;
      if (this.onStart) this.onStart();
    };

    this.recognition.onresult = (event) => {
      let finalTranscript = '';
      let interimTranscript = '';
      for (let i = event.resultIndex; i < event.results.length; i++) {
        const transcript = event.results[i][0].transcript;
        if (event.results[i].isFinal) {
          finalTranscript += transcript;
        } else {
          interimTranscript += transcript;
        }
      }
      if (this.onResult) {
        this.onResult(finalTranscript || interimTranscript, !!finalTranscript);
      }
    };

    this.recognition.onerror = (event) => {
      this.isListening = false;
      if (this.onError) this.onError(event.error);
    };

    this.recognition.onend = () => {
      this.isListening = false;
      if (this.onEnd) this.onEnd();
    };
  }

  setLanguage(speechCode) {
    this.lang = speechCode;
    if (this.recognition) this.recognition.lang = speechCode;
  }

  startListening() {
    if (!this.supported || this.isListening) return false;
    try {
      this.recognition.lang = this.lang;
      this.recognition.start();
      return true;
    } catch (e) {
      console.error('Speech recognition error:', e);
      return false;
    }
  }

  stopListening() {
    if (!this.supported || !this.isListening) return;
    try { this.recognition.stop(); } catch (e) { /* ignore */ }
  }

  speak(text, lang = 'en-US') {
    if (!this.synthesis) return Promise.resolve();
    return new Promise((resolve) => {
      this.synthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = lang;
      utterance.rate = 0.9;
      utterance.pitch = 1;
      utterance.volume = 1;

      // Try to find a matching voice
      const voices = this.synthesis.getVoices();
      const langPrefix = lang.split('-')[0];
      const matchingVoice = voices.find(v => v.lang.startsWith(langPrefix));
      if (matchingVoice) utterance.voice = matchingVoice;

      utterance.onstart = () => { this.isSpeaking = true; };
      utterance.onend = () => { this.isSpeaking = false; resolve(); };
      utterance.onerror = () => { this.isSpeaking = false; resolve(); };

      this.synthesis.speak(utterance);
    });
  }

  stopSpeaking() {
    if (this.synthesis) this.synthesis.cancel();
    this.isSpeaking = false;
  }
}
