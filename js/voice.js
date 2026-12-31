// 말풍선 대사를 읽어주는 목소리. 휴대폰·컴퓨터에 들어 있는 한국어 목소리를 써요
const VOICES = [['rounded', '목소리 1'], ['buttery', '목소리 2'], ['glassy', '목소리 3'], ['airy', '목소리 4'], ['', '끄기']];
// 휴대폰·컴퓨터에 들어 있는 한국어 목소리(번역기가 읽어주는 것과 같은 방식). 어디서나 돼요
const PITCH = { rounded: [1.25, 1.08], buttery: [1.05, 1], glassy: [1.12, 1.12], airy: [1.6, 1.12] };
function deviceVoice() {
  const sp = window.speechSynthesis; if (!sp || !window.SpeechSynthesisUtterance) return null; let cb = () => { }, cur = null;
  const ko = () => { const v = sp.getVoices().filter(x => /^ko/i.test(x.lang)); return v.find(x => /yuna|유나|sunhi|선희|heami|혜미|jimin|지민|female|여성/i.test(x.name)) || v.find(x => !/minsu|민수|injoon|인준|hyunsu|현수|\bmale|남성/i.test(x.name)) || v[0]; }; ko();
  return { device: true, onState(f) { cb = f; }, stop() { cur = null; sp.cancel(); cb({ state: 'idle' }); }, unlock() { const u = new SpeechSynthesisUtterance(' '); u.volume = 0; sp.speak(u); },
    speak(text, o) { return new Promise((ok, no) => { if (!Voice.unlocked) return no({ code: 'locked' }); if (sp.speaking || sp.pending) sp.cancel(); const u = cur = new SpeechSynthesisUtterance(text), v = ko(), [p, r] = PITCH[o.voice] || [1, 1]; if (v) u.voice = v; u.lang = 'ko-KR'; u.pitch = p; u.rate = r;
      const end = () => { clearTimeout(tm); if (cur === u) cb({ state: 'idle' }); ok(); }, tm = setTimeout(end, 3000 + text.length * 260); u.onstart = () => cur === u && cb({ state: 'speaking' }); u.onend = u.onerror = end; sp.speak(u); }); } };
}
const Voice = {
  t: null, name: 'rounded', busy: 0, token: 0, wait: 0, missed: null, speaking: false, unlocked: false, onReady: null,
  init() {
    const use = t => { this.t = t; if (!t) return; t.onState(({ state }) => { this.speaking = state === 'speaking'; }); this.onReady && this.onReady(); };
    use(deviceVoice()); // 클로드 목소리를 쓰면 앱이 스피커 버튼을 하나 더 띄워서 기기 목소리만 써요
  },
  clean(s) { // 글자 그대로 읽으면 이상한 것들 다듬기
    return s.replace(/\([^)]*\)/g, '').replace(/[\u2600-\u27BF\uFE0F]|[\uD83C-\uD83E][\uDC00-\uDFFF]/g, ' ').replace(/([가-힣])([ㅏ-ㅣ]+)/g, (_, c, v) => c + '아'.repeat(Math.min(2, v.length))).replace(/[ㄱ-ㅎㅏ-ㅣ]+/g, ' ').replace(/[;~—"“”]+/g, ' ').replace(/^\s*(\d+)\.\s/, '$1번. ').replace(/([.!?…])\n+/g, '$1 ').replace(/\n+/g, '. ').replace(/\s+([.!?…,])/g, '$1').replace(/\s+/g, ' ').trim();
  },
  say(text, chat) {
    const now = performance.now(), s = this.clean(text); if (!this.t || !this.name || !Sound.on || document.hidden || now < this.wait || !/[가-힣A-Za-z0-9]/.test(s) || /^\d+!?$/.test(s)) return;
    if (!chat && this.busy === 2) return; const id = ++this.token; this.busy = chat ? 2 : 1; const o = { voice: this.name }; if (!chat) o.language = 'ko'; // 채팅 답을 읽는 중에는 혼잣말로 끊지 않아요
    this.t.speak(s, o).catch(e => { const c = e && e.code; if (c === 'rate_limited') this.wait = performance.now() + 30000; else if (c === 'not_granted') { this.t = null; this.onReady && this.onReady(); } else if (id === this.token && !this.unlocked) this.missed = [text, now]; }).then(() => { if (id === this.token) { this.busy = 0; this.speaking = false; } });
  },
  touch() { const first = !this.unlocked; this.unlocked = true; if (first) this.firstAt = performance.now(); const m = this.missed; this.missed = null; if (m && performance.now() - m[1] < 15000) this.say(m[0]); else if (first && this.t && this.t.unlock) this.t.unlock(); }, // 첫 터치 전에 못 읽은 인사
  stop() { this.token++; this.busy = 0; this.speaking = false; if (this.t) try { this.t.stop(); } catch (e) { } },
};
