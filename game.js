// Easter egg : Pipeline Runner. Le petit bonhomme court sur un pipeline de données,
// saute par-dessus les lignes corrompues et ramasse des cubes de données propres (Bronze, Silver, Gold).
(function(){
  'use strict';
  var btn = document.getElementById('gameBtn');
  var dlg = document.getElementById('gameDialog');
  var cv = document.getElementById('gameCanvas');
  if (!btn || !dlg || !cv || !cv.getContext || typeof dlg.showModal !== 'function') { if (btn) btn.hidden = true; return; }
  btn.hidden = false;

  var W = 320, H = 120, GROUND = 100, MX = 40;          // monde en pixels « de jeu »
  var ctx = cv.getContext('2d');
  var en = function(){ return document.documentElement.lang === 'en'; };
  var tr = function(fr, e){ return en() ? e : fr; };
  var KEY = 'runner-best';
  var BAD = ['NULL', 'DUP', 'NaN', '#REF!', 'ERR', '???', 'N/A'];
  var LEVELS = [
    { name: 'BRONZE', at: 0, speed: 110, color: 'bronze' },
    { name: 'SILVER', at: 300, speed: 145, color: 'silver' },
    { name: 'GOLD', at: 800, speed: 180, color: 'gold' }
  ];

  var C = {}, sheet = null, halo = null, raf = 0, last = 0;
  var g = null;                                            // état de la partie
  var best = 0;
  try { best = parseInt(localStorage.getItem(KEY), 10) || 0; } catch (e) {}

  function colors(){
    var cs = getComputedStyle(document.documentElement);
    var v = function(n, d){ return (cs.getPropertyValue(n) || '').trim() || d; };
    C = { ink: v('--ink', '#2A2620'), paper: v('--sheet', '#F1E8DC'), muted: v('--muted', '#4E483F'), accent: v('--accent', '#F0BE86'),
          bronze: v('--bronze', '#C18845'), silver: '#9A948A', gold: v('--gold', '#E3CD8B'), line: v('--trait', '#7F7769') };
  }
  function loadSheet(){
    var night = document.documentElement.getAttribute('data-theme') === 'dark';
    sheet = new Image();
    halo = null;
    if (night) sheet.onload = function(){
      // silhouette claire pour le liseré de nuit
      var c = document.createElement('canvas'); c.width = sheet.width; c.height = sheet.height;
      var x = c.getContext('2d'); x.drawImage(sheet, 0, 0);
      x.globalCompositeOperation = 'source-in'; x.fillStyle = '#F1ECE1'; x.fillRect(0, 0, c.width, c.height);
      halo = c;
    };
    sheet.src = 'assets/mascotte-' + (night ? 'nuit' : 'jour') + '.png';
  }
  function resize(){
    var dpr = window.devicePixelRatio || 1;
    var s = Math.max(2, Math.round(cv.clientWidth * dpr / W));
    cv.width = W * s; cv.height = H * s;
    ctx.setTransform(s, 0, 0, s, 0, 0);
    ctx.imageSmoothingEnabled = false;
  }

  function reset(){
    g = { state: 'ready', t: 0, dist: 0, cubes: 0, y: GROUND - 16, vy: 0, hold: false, ground: true,
          obs: [], items: [], pops: [], next: 120, level: 0, flash: 0, scroll: 0, record: false };
  }
  function score(){ return Math.floor(g.dist / 10) + g.cubes * 10; }
  function levelOf(sc){ var l = 0; LEVELS.forEach(function(L, i){ if (sc >= L.at) l = i; }); return l; }

  // ---- Commandes --------------------------------------------------------------------
  function press(){
    if (!g) return;
    if (g.state === 'ready') { g.state = 'run'; }
    else if (g.state === 'over') { if (g.t > 0.5) { reset(); g.state = 'run'; } return; }
    if (g.ground) { g.vy = -260; g.ground = false; g.hold = true; }
  }
  function release(){ if (g) g.hold = false; }
  dlg.addEventListener('keydown', function(e){
    if (e.code === 'Space' || e.code === 'ArrowUp' || e.code === 'KeyW') { e.preventDefault(); if (!e.repeat) press(); }
  });
  dlg.addEventListener('keyup', function(e){ if (e.code === 'Space' || e.code === 'ArrowUp' || e.code === 'KeyW') release(); });
  cv.addEventListener('pointerdown', function(e){ e.preventDefault(); press(); });
  ['pointerup', 'pointercancel', 'pointerleave'].forEach(function(t){ cv.addEventListener(t, release); });

  // ---- Boucle -------------------------------------------------------------------------
  function update(dt){
    g.t += dt;
    if (g.flash > 0) g.flash -= dt;
    g.pops = g.pops.filter(function(p){ p.t += dt; return p.t < 0.8; });
    if (g.state !== 'run') return;
    var lv = levelOf(score());
    if (lv > g.level) { g.level = lv; g.flash = 1.4; }
    var speed = LEVELS[g.level].speed + Math.min(60, g.dist / 400);
    var dx = speed * dt;
    g.dist += dx; g.scroll += dx;

    // saut : maintenir le bouton prolonge la montée
    if (!g.ground) {
      g.vy += (g.hold && g.vy < 0 ? 520 : 1100) * dt;
      g.y += g.vy * dt;
      if (g.y >= GROUND - 16) { g.y = GROUND - 16; g.vy = 0; g.ground = true; }
    }

    // apparition des lignes corrompues et des cubes
    g.next -= dx;
    if (g.next <= 0) {
      var w = 14 + Math.floor(Math.random() * 14), h = 10 + Math.floor(Math.random() * (g.level ? 14 : 9));
      g.obs.push({ x: W + 4, w: w, h: h, label: BAD[Math.floor(Math.random() * BAD.length)] });
      if (g.level === 2 && Math.random() < 0.3) g.obs.push({ x: W + 4 + w + 2, w: 12, h: 10, label: 'DUP' });
      if (Math.random() < 0.6) g.items.push({ x: W + 4 + w + 30 + Math.random() * 40, y: GROUND - 30 - Math.random() * 24 });
      g.next = speed * (0.75 + Math.random() * 0.9) + 40;
    }
    g.obs.forEach(function(o){ o.x -= dx; });
    g.items.forEach(function(it){ it.x -= dx; });
    g.obs = g.obs.filter(function(o){ return o.x + o.w > -4; });
    g.items = g.items.filter(function(it){ return it.x > -8 && !it.got; });

    // collisions (boîte du personnage un peu réduite, pour être indulgent)
    var px0 = MX + 4, px1 = MX + 12, py0 = g.y + 3, py1 = g.y + 16;
    for (var i = 0; i < g.obs.length; i++) {
      var o = g.obs[i];
      if (px1 > o.x + 1 && px0 < o.x + o.w - 1 && py1 > GROUND - o.h + 1) { over(); return; }
    }
    g.items.forEach(function(it){
      if (it.x + 3 > px0 && it.x - 3 < px1 && it.y + 3 > py0 && it.y - 3 < py1) {
        it.got = true; g.cubes++; g.pops.push({ x: it.x, y: it.y, t: 0 });
      }
    });
  }
  function over(){
    g.state = 'over'; g.t = 0;
    var sc = score();
    if (sc > best) { best = sc; g.record = true; try { localStorage.setItem(KEY, String(best)); } catch (e) {} }
  }

  // ---- Dessin ---------------------------------------------------------------------------
  function text(s, x, y, size, color, align){
    ctx.fillStyle = color; ctx.textAlign = align || 'left'; ctx.textBaseline = 'alphabetic';
    ctx.font = size + 'px RX100, ui-monospace, Menlo, Consolas, monospace';
    ctx.fillText(s, x, y);
  }
  function sprite(row, f, x, y){
    if (!sheet || !sheet.complete || !sheet.naturalWidth) return;
    x = Math.round(x); y = Math.round(y);
    if (halo) [[1,0],[-1,0],[0,1],[0,-1]].forEach(function(d){ ctx.drawImage(halo, f * 16, row * 16, 16, 16, x + d[0], y + d[1], 16, 16); });
    ctx.drawImage(sheet, f * 16, row * 16, 16, 16, x, y, 16, 16);
  }
  function draw(){
    ctx.fillStyle = C.paper; ctx.fillRect(0, 0, W, H);
    var lv = LEVELS[g.level];

    // pipeline : deux traits et des tirets qui défilent
    ctx.fillStyle = C.ink;
    ctx.fillRect(0, GROUND, W, 1);
    ctx.fillRect(0, GROUND + 6, W, 1);
    ctx.fillStyle = C[lv.color];
    var off = g.scroll % 16;
    for (var x = -off; x < W; x += 16) ctx.fillRect(Math.round(x), GROUND + 3, 8, 1);
    LEVELS.forEach(function(L, i){
      text(L.name, 12 + i * 52, H - 6, 6, i === g.level ? C.ink : C.line);
    });

    // cubes de données propres
    g.items.forEach(function(it){
      var x0 = Math.round(it.x), y0 = Math.round(it.y + Math.sin((g.dist + it.x) / 14) * 1.5);
      ctx.fillStyle = C.ink;
      ctx.fillRect(x0 - 1, y0 - 4, 3, 9); ctx.fillRect(x0 - 4, y0 - 1, 9, 3); ctx.fillRect(x0 - 3, y0 - 3, 7, 7);
      ctx.fillStyle = C[lv.color];
      ctx.fillRect(x0 - 2, y0 - 2, 5, 5);
    });
    // lignes corrompues
    g.obs.forEach(function(o){
      var x0 = Math.round(o.x), y0 = GROUND - o.h;
      ctx.fillStyle = C.ink; ctx.fillRect(x0, y0, o.w, o.h);
      ctx.fillStyle = C.paper;
      for (var k = 2; k < o.h - 1; k += 3) ctx.fillRect(x0 + 2, y0 + k, o.w - 4, 1);
      ctx.fillStyle = C.ink; ctx.fillRect(x0 + 1, y0 + Math.floor(o.h / 2) - 4, o.w - 2, 7);
      text(o.label, x0 + o.w / 2, y0 + Math.floor(o.h / 2) + 2, 5, C.paper, 'center');
    });

    // le petit bonhomme
    if (g.state === 'ready') sprite(0, Math.floor(g.t / 0.16) % 4, MX, g.y);
    else if (g.state === 'over') sprite(15, 0, MX, g.y);
    else if (!g.ground) sprite(4, g.vy < -60 ? 2 : g.vy < 60 ? 3 : 5, MX, g.y);
    else sprite(5, Math.floor(g.dist / 9) % 6, MX, g.y);

    g.pops.forEach(function(p){ text('+10', p.x, p.y - 6 - p.t * 14, 6, C.ink, 'center'); });

    // tableau de bord
    var sc = String(score()); while (sc.length < 5) sc = '0' + sc;
    text('SCORE ' + sc, 8, 12, 7, C.ink);
    text(tr('RECORD ', 'BEST ') + best, W - 8, 12, 6, C.muted, 'right');
    ctx.fillStyle = C[lv.color]; ctx.fillRect(W / 2 - 22, 5, 44, 10);
    text(lv.name, W / 2, 13, 7, C.ink, 'center');

    if (g.flash > 0 && Math.floor(g.flash * 6) % 2 === 0) text(lv.name + ' !', W / 2, 44, 12, C.ink, 'center');
    if (g.state === 'ready') {
      text(tr('Espace ou toucher pour lancer le pipeline', 'Space or tap to run the pipeline'), W / 2, 44, 7, C.ink, 'center');
      text(tr('Évite les lignes corrompues, ramasse les cubes', 'Dodge corrupted rows, grab the cubes'), W / 2, 56, 6, C.muted, 'center');
    }
    if (g.state === 'over') {
      ctx.fillStyle = C.paper; ctx.fillRect(W / 2 - 92, 26, 184, 46);
      ctx.fillStyle = C.ink; ctx.fillRect(W / 2 - 92, 26, 184, 1); ctx.fillRect(W / 2 - 92, 71, 184, 1);
      text(tr('Bien tenté !', 'Nice try!'), W / 2, 40, 10, C.ink, 'center');
      text((g.record ? tr('Nouveau record : ', 'New best: ') : 'Score : ') + score(), W / 2, 53, 7, C.ink, 'center');
      text(tr('Espace ou toucher pour relancer', 'Space or tap to run again'), W / 2, 65, 6, C.muted, 'center');
    }
  }
  function loop(now){
    var dt = Math.min(0.05, (now - last) / 1000 || 0);
    last = now;
    update(dt);
    draw();
    raf = requestAnimationFrame(loop);
  }

  // ---- Ouverture / fermeture --------------------------------------------------------------
  btn.addEventListener('click', function(){
    colors(); loadSheet(); reset();
    dlg.showModal();
    resize();
    last = performance.now();
    cancelAnimationFrame(raf); raf = requestAnimationFrame(loop);
    cv.focus();
  });
  dlg.querySelector('[data-close-game]').addEventListener('click', function(){ dlg.close(); });
  dlg.addEventListener('click', function(e){ if (e.target === dlg) dlg.close(); });
  dlg.addEventListener('close', function(){
    cancelAnimationFrame(raf);
    var sc = g ? (g.state === 'ready' ? 0 : score()) : 0;
    document.dispatchEvent(new CustomEvent('game:closed', { detail: { score: sc, best: best } }));
  });
  addEventListener('resize', function(){ if (dlg.open) resize(); });
  document.addEventListener('visibilitychange', function(){ if (document.hidden && g && g.state === 'run') { g.state = 'ready'; } });
})();
