// 相机和宣传页共用：认出是哪位小丑，画 logo、QR code 和相片上的宣传
window.Card = (() => {
  const JUBI = { code: '', name: 'Clown Jubi', phone: '016-323 4624', social: '@jubileerednose', logo: '' };
  const FACE = '"Fredoka","ZCOOL KuaiLe","PingFang SC","Noto Sans SC",sans-serif';
  const digits = p => { const d = String(p).replace(/\D/g, ''); return d.startsWith('0') ? '6' + d : d; };   // 016… 变成 6016…
  const wa = (who, text) => `https://wa.me/${digits(who.phone)}` + (text ? '?text=' + encodeURIComponent(text) : '');
  const find = code => (window.CLOWNS || []).find(c => c.code === String(code || '').toLowerCase()) || JUBI;
  const matrix = text => { const q = qrcode(0, 'M'); q.addData(text); q.make(); const n = q.getModuleCount(); return [...Array(n)].map((_, r) => [...Array(n)].map((_, c) => q.isDark(r, c) ? '1' : '0').join('')); };
  const word = new Path2D(BRAND.word), small = new Path2D(BRAND.small);

  function drawLogo(ctx, x, y, h, ink = '#2a1210', halo = 0) {
    const k = h / BRAND.H, [bx, by, r] = BRAND.ball;
    ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
    if (halo) { ctx.strokeStyle = '#fff'; ctx.lineJoin = 'round'; ctx.lineWidth = halo; ctx.stroke(word); ctx.stroke(small); ctx.beginPath(); ctx.arc(bx, by, r, 0, 7); ctx.stroke(); }
    ctx.fillStyle = ink; ctx.fill(word); ctx.fillStyle = '#d9141c'; ctx.fill(small);
    const q = ctx.createRadialGradient(bx - 14, by - 18, 0, bx - 14, by - 18, r * 1.7); [[0, '#ff5a4c'], [.32, '#e8181c'], [.68, '#ba0812'], [1, '#78020c']].forEach(c => q.addColorStop(...c));
    ctx.fillStyle = q; ctx.beginPath(); ctx.arc(bx, by, r, 0, 7); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,.85)'; ctx.beginPath(); ctx.ellipse(bx - 15, by - 18, 14, 9, -.6, 0, 7); ctx.fill(); ctx.restore();
  }
  function drawQR(ctx, x, y, size, rows = BRAND.qr) {
    const n = rows.length, m = Math.floor(size / (n + 8)), o = Math.round((size - m * n) / 2);
    x = Math.round(x); y = Math.round(y); ctx.fillStyle = '#fff'; ctx.fillRect(x, y, size, size); ctx.fillStyle = '#000';
    rows.forEach((row, j) => [...row].forEach((c, i) => c === '1' && ctx.fillRect(x + o + i * m, y + o + j * m, m, m)));
  }
  function fit(ctx, t, x, y, size, max, weight = 600) {
    ctx.font = `${weight} ${size}px ${FACE}`; const w = ctx.measureText(t).width; if (w > max) ctx.font = `${weight} ${size * max / w}px ${FACE}`; ctx.fillText(t, x, y);
  }
  // 把图片放进框里，不变形
  function contain(ctx, im, x, y, w, h) {
    const k = Math.min(w / im.naturalWidth, h / im.naturalHeight), a = im.naturalWidth * k, b = im.naturalHeight * k;
    ctx.drawImage(im, x + (w - a) / 2, y + (h - b) / 2, a, b);
  }
  // 小丑的 logo 要先载入；载入失败就用艺名
  const pic = (who, key, src, base) => new Promise(done => {
    if (!src) return done();
    const im = new Image(); im.onload = () => { who[key] = im; done(); }; im.onerror = () => done(); im.src = base + src;
  });
  const ready = (who, base = '') => Promise.all([pic(who, 'img', who.logo, base), pic(who, 'fig', who.figure, base)]).then(() => who);
  // 相片上的宣传：没有底色，直接放在相片下缘。左边是小丑造型或 logo，右边是名字、电话和 QR code
  // bottom 是相片最下面的位置，h 是大小；会挡到脸就自动缩小
  function drawPromo(ctx, W, bottom, h, who, strip, faces = []) {
    ctx.save(); ctx.textBaseline = 'middle'; ctx.lineJoin = 'round'; ctx.imageSmoothingQuality = 'high';
    const art = who.fig || who.img, own = who.code === '', size = k => {
      const u = h * k, p = u * .1, qr = Math.round(u * .74), ah = who.fig ? u * 1.5 : u * .66;
      const aw = art ? Math.min(W * .42, ah * art.naturalWidth / art.naturalHeight) : own ? u * .54 * BRAND.W / BRAND.H : 0;
      return { u, p, qr, ah, aw };
    };
    const text = own ? [] : [[who.name, .23, '#d9141c']];
    text.push([strip, .13, '#2a1210'], [who.phone, .25, own ? '#d9141c' : '#2a1210']); if (!own) text.push(['by Jubilee Red Nose', .08, '#2a1210']);
    const tall = text.reduce((t, l) => t + l[1] * 1.22, 0);
    const width = u => Math.max(...text.map(([t, s]) => { ctx.font = `600 ${u * s}px ${FACE}`; return ctx.measureText(t).width; }));
    const hit = (x0, y0) => (x1 => faces.some(n => Math.hypot(n.x - Math.max(x0, Math.min(x1, n.x)), n.y - Math.max(y0, n.y)) < n.r * 3));
    let L; for (const k of [1, .85, .7, .55]) {
      L = size(k); const right = W - L.p * 2.4 - L.qr - width(L.u);
      if (!hit(L.p, bottom - L.p - L.ah)(L.p + L.aw) && !hit(right, bottom - L.p - Math.max(L.qr, tall * L.u))(W)) break;
    }
    const { u, p, qr, ah, aw } = L;
    if (art) contain(ctx, art, p, bottom - p * .6 - ah, aw, ah); else if (own) drawLogo(ctx, p * 1.4, bottom - p - aw * BRAND.H / BRAND.W, aw * BRAND.H / BRAND.W, '#2a1210', 30);
    const qx = Math.round(W - p - qr), qy = Math.round(bottom - p - qr);
    ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.roundRect ? ctx.roundRect(qx - p * .2, qy - p * .2, qr + p * .4, qr + p * .4, p * .6) : ctx.rect(qx, qy, qr, qr); ctx.fill();
    drawQR(ctx, qx, qy, qr, own ? BRAND.qr : who.rows ||= matrix(wa(who)));
    const x = qx - p * .9, max = x - aw - p * 2; let y = bottom - p - tall * u; ctx.textAlign = 'right';
    for (const [t, s, c] of text) {   // 字有白边，什么颜色的相片都看得清楚
      const z = u * s; ctx.font = `600 ${z}px ${FACE}`; const w = ctx.measureText(t).width; if (w > max) ctx.font = `600 ${z * max / w}px ${FACE}`;
      ctx.strokeStyle = '#fff'; ctx.lineWidth = z * .26; ctx.strokeText(t, x, y + z * .61); ctx.fillStyle = c; ctx.fillText(t, x, y + z * .61); y += z * 1.22;
    }
    ctx.restore();
  }
  return { JUBI, FACE, wa, find, matrix, drawLogo, drawQR, fit, contain, ready, drawPromo };
})();
