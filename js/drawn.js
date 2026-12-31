// 벽에 붙는 네컷 그림(실제 사진 대신). 게임 안에서 눌러 바꾼 사진은 그 기기에만 저장돼요
function drawnPhoto(i) {
  const W = 600, H = 900, c = document.createElement('canvas'), g = c.getContext('2d'); c.width = W; c.height = H; const A = Math.PI * 2;
  const T = [['#FFFDF8', ['#BFE0F2', '#FAD7D2', '#FCE7B2', '#CFE8CF'], '#7A5C48'], ['#1D1B20', ['#F3EFEA', '#E7E3EE', '#F3EFEA', '#E7E3EE'], '#fff'], ['#F9C6CF', ['#FFF6EE', '#FFE4DC', '#FFE4DC', '#FFF6EE'], '#8A3349'], ['#BFD9F0', ['#FFF9EC', '#E4F0FA', '#FFF9EC', '#E4F0FA'], '#2F5474'], ['#FBE3A6', ['#FFF9EC', '#FBD9C0', '#D5EAD6', '#FFF9EC'], '#7A5018']][i];
  g.fillStyle = T[0]; g.fillRect(0, 0, W, H); g.lineCap = g.lineJoin = 'round';
  const dot = (x, y, r, f) => { g.fillStyle = f; g.beginPath(); g.arc(x, y, r, 0, A); g.fill(); }, line = (p, w, s) => { g.strokeStyle = s; g.lineWidth = w; g.beginPath(); p(); g.stroke(); };
  const heart = (x, y, s, f) => { g.save(); g.translate(x, y); g.scale(s, s); g.fillStyle = f; g.beginPath(); g.moveTo(0, 8); g.bezierCurveTo(-18, -5, -9, -19, 0, -9); g.bezierCurveTo(9, -19, 18, -5, 0, 8); g.fill(); g.restore(); };
  const face = (x, y, boy, m, tilt) => {
    g.save(); g.translate(x, y); g.rotate(tilt); const hair = boy ? '#2E2627' : '#6B4433', D = '#2C1E1D';
    if (!boy) { g.fillStyle = hair; g.beginPath(); g.ellipse(0, 26, 74, 104, 0, 0, A); g.fill(); }
    g.fillStyle = boy ? '#4B4954' : '#F0A79A'; g.beginPath(); g.ellipse(0, 132, 72, 66, 0, 0, A); g.fill();
    if (boy) { dot(-64, 12, 15, '#F9BE98'); dot(64, 12, 15, '#F9BE98'); dot(0, -14, 70, hair); } dot(0, 8, 60, '#FFD0AE');
    g.fillStyle = hair; g.beginPath(); g.moveTo(-64, 0); g.bezierCurveTo(-70, -84, 70, -84, 64, 0); for (let k = 4; k >= 0; k--) g.quadraticCurveTo(-64 + k * 25.6 + 13, -2, -64 + k * 25.6, -18); g.fill();
    const wink = m === 'wink', happy = m === 'happy'; for (const s of [-1, 1]) { const ex = s * 25; if (happy || (wink && s < 0)) line(() => g.arc(ex, 12, 9, Math.PI * 1.1, Math.PI * 1.9), 5, D); else { dot(ex, 8, 8.5, D); dot(ex - 3, 5, 2.8, '#fff'); } g.globalAlpha = .55; dot(s * 40, 29, 9, '#FF8F86'); g.globalAlpha = 1; if (boy) line(() => g.roundRect(ex - 20, -9, 40, 34, 13), 5, '#211F24'); }
    if (boy) line(() => { g.moveTo(-5, 6); g.lineTo(5, 6); }, 5, '#211F24'); g.fillStyle = boy ? '#F2621C' : '#F09A7E'; g.beginPath(); g.moveTo(0, 17); g.lineTo(-5, 26); g.lineTo(5, 26); g.fill();
    if (m === 'kiss') { dot(0, 40, 7, '#EE7C86'); dot(0, 40, 2.5, '#B34A4A'); } else if (happy) { g.fillStyle = '#B34A4A'; g.beginPath(); g.arc(0, 34, 13, 0, Math.PI); g.fill(); } else line(() => g.arc(0, 30, 10, .3, Math.PI - .3), 4.5, D); g.restore();
  };
  const M = [['happy', 'happy', .1, -.12, 1], ['wink', 'kiss', -.08, .14, 1], ['kiss', 'happy', .2, .06, 1], ['open', 'wink', .05, -.18, 0]], top = i % 2 ? 78 : 40, pw = 252, ph = 372;
  for (let k = 0; k < 4; k++) { const m = M[(k + i) % 4], x = 40 + (k % 2) * (pw + 16), y = top + (k >> 1) * (ph + 16); g.save(); g.beginPath(); g.rect(x, y, pw, ph); g.clip(); g.fillStyle = T[1][k]; g.fillRect(x, y, pw, ph); const f = (k + i) % 2; g.save(); g.translate(x + pw / 2, y + 214); g.scale(.98, .98); face(f ? -56 : 58, -28, true, m[0], f ? m[2] : -m[2]); face(f ? 58 : -56, 22, false, m[1], f ? m[3] : -m[3]); g.restore(); if (m[4]) { heart(x + pw / 2, y + 52, 1.7, '#F2466A'); heart(x + pw / 2 + 48, y + 78, .9, '#FF8FA6'); } g.restore(); }
  g.fillStyle = T[2]; g.font = '34px Jua, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(['채랭 ♥ 재혁', '우리 네컷', 'D+' + US.days(), '노릇노릇 사진관', '오늘도 최고'][i], W / 2, i % 2 ? 40 : 858); return c;
}
