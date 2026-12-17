// Mascotte pixel : assise sur l'en-tête, elle saute de titre en titre au fil du défilement.
// Planches : assets/mascotte-jour.png et assets/mascotte-nuit.png, une ligne par animation, cases de 16 x 16.
(function(){
  'use strict';
  var KEY = 'mascotte';
  var btn = document.getElementById('mascotBtn');
  var header = document.querySelector('header');
  var brand = document.querySelector('.brand');
  if (!header || !brand || !document.querySelector('main .sec-head') || !window.requestAnimationFrame) { if (btn) btn.hidden = true; return; }

  // nom : [ligne, nombre d'images, durée d'une image en ms]
  var A = {respire:[0,4,160],cligne:[1,3,80],assis:[2,6,140],se_lever:[3,5,70],saut:[4,9,70],course:[5,6,70],regarde:[6,6,220],
           coucou:[7,6,110],bonjour:[8,6,100],bonsoir:[9,6,130],baille:[10,6,140],dort:[11,4,400],applaudit:[12,4,90],rappel:[13,3,110],jetpack:[14,4,60],porte:[15,4,120]};
  var SEAT = -1, FREE = -2;          // assis sur l'en-tête ; posé à la main par le visiteur
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var SLEEP_AFTER = 20000;

  var el = document.createElement('div');
  el.className = 'mascot';
  el.setAttribute('aria-hidden', 'true');
  var spr = document.createElement('div'); spr.className = 'mascot-spr';
  var bub = document.createElement('span'); bub.className = 'mascot-bub';
  var rope = document.createElement('span'); rope.className = 'mascot-rope';
  el.appendChild(rope); el.appendChild(bub); el.appendChild(spr);

  var px = function(){ return parseFloat(getComputedStyle(el).getPropertyValue('--px')) || 2; };
  var en = function(){ return document.documentElement.lang === 'en'; };

  // ---- Lecture des animations -------------------------------------------------
  var anim = { timer: null };
  var frame = function(row, i){ spr.style.setProperty('--r', row); spr.style.setProperty('--f', i); };
  function play(name, o){
    o = o || {};
    clearTimeout(anim.timer);
    var a = A[name], seq = o.seq, i = 0;
    if (!seq) { seq = []; for (var k = 0; k < a[1]; k++) seq.push(k); }
    var ms = o.ms || a[2];
    if (reduce) { frame(a[0], seq[o.loop ? 0 : seq.length - 1]); if (o.done) anim.timer = setTimeout(o.done, 400); return; }
    (function tick(){
      frame(a[0], seq[i]);
      if (state !== 'jump' && state !== 'drag' && started) stick();   // suit les blocs qui bougent (visionneuse, polices…)
      i++;
      if (i >= seq.length) {
        if (!o.loop) { anim.timer = setTimeout(function(){ if (o.done) o.done(); }, ms); return; }
        i = 0;
      }
      anim.timer = setTimeout(tick, ms);
    })();
  }

  // ---- Points d'ancrage ------------------------------------------------------------
  // -1 : assis sur le bord de l'en-tête. Ensuite, dans l'ordre de la page :
  //   section : debout sur le trait au-dessus du titre (il y descend en rappel)
  //   text    : debout sur la première lettre d'un titre (h1, rôle, expériences, missions A à G, outils…)
  //   box     : debout sur le bord haut d'un bloc (schéma d'accueil, projet affiché)
  var L = [];
  function build(){
    var keep = cur >= 0 && L[cur] ? L[cur].el : null;
    L = [];
    var add = function(node, type){ if (node) L.push({ el: node, type: type }); };
    document.querySelectorAll('main section').forEach(function(sec){
      add(sec.querySelector('.sec-head'), 'section');
      sec.querySelectorAll('.xp h3, .mission h3, .tool h3, .card h3').forEach(function(h){ add(h, 'text'); });
      add(sec.querySelector('.docs-main'), 'proj');
    });
    L.forEach(function(a){ a.top = a.el.getBoundingClientRect().top + scrollY; a.say = remark(a.el); a.star = starFor(a.el); });
    L.sort(function(a, b){ return a.top - b.top; });
    if (keep) { cur = -1; L.forEach(function(a, i){ if (a.el === keep) cur = i; }); }
  }
  // Ce qu'il dit en arrivant sur un bloc [français, anglais]
  var REMARKS = [
    ['#parcours .sec-head', 'Bienvenue dans mon parcours !', 'Welcome to my journey!'],
    ['#missions .sec-head', 'Les missions en schémas : ma partie préférée.', 'Missions as diagrams: my favourite part.'],
    ['#projets .sec-head', 'Mes projets perso, c’est par ici !', 'My side projects, this way!'],
    ['#outils .sec-head', 'La boîte à outils !', 'The toolbox!'],
    ['#engagements .sec-head', 'J’adore m’impliquer, au travail comme ailleurs !', 'I love getting involved, at work and beyond!'],
    ['#contact .sec-head', 'Au plaisir d’échanger avec vous !', 'Looking forward to talking with you!'],
    ['#m-a h3', 'Une app qui rassemble toute l’équipe : génial !', 'One app that brings the whole team together: great!'],
    ['#m-b h3', 'Auditer Power BI, c’était passionnant !', 'Auditing Power BI was fascinating!'],
    ['#m-c h3', 'Des équipes BI qui avancent ensemble, top !', 'BI teams moving forward together, great!'],
    ['#m-d h3', 'Mesurer le carbone : un beau projet utile !', 'Measuring carbon: a great, useful project!'],
    ['#m-e h3', 'Une migration réussie, j’en suis fier !', 'A successful migration, I’m proud of it!'],
    ['#m-f h3', 'Bronze, Silver, Gold : j’adore construire ça !', 'Bronze, Silver, Gold: I love building this!'],
    ['#m-g h3', 'Aider à bien choisir, c’était très enrichissant !', 'Helping make the right choice was very rewarding!'],
    ['.docs-main', '17 projets à découvrir, bonne visite !', '17 projects to explore, enjoy!']
  ];
  var BY_TEXT = [
    ['Yaka', 'Yaka Farm : passionnant, toute une ferme dans une app !', 'Yaka Farm: a whole farm in one app, fascinating!'],
    ['Colas Digital', 'Colas : une super expérience BI à grande échelle !', 'Colas: a great experience with BI at scale!'],
    ['DrNIKO', 'DrNIKO : l’IA médicale, quel beau sujet !', 'DrNIKO: medical AI, what a great topic!'],
    ['Data engineering', 'Databricks, mon terrain de jeu.', 'Databricks is my playground.'],
    ['Langages', 'SQL, mon langage préféré !', 'SQL, my favourite language!'],
    ['Analyse', 'Power BI, mon fidèle compagnon.', 'Power BI, my trusty sidekick.'],
    ['Qualité', 'Des données fiables, c’est ma fierté.', 'Reliable data is my pride.'],
    ['Langues', 'Je parle aussi créole !', 'I speak Creole too!'],
    ['En dehors', 'Jeux en pixel art et robotique : mes terrains de jeu !', 'Pixel games and robotics: my playgrounds!'],
    ['Coach', 'Coacher des étudiants : génial !', 'Coaching students: brilliant!'],
    ['Bénévole, Linkee', 'Donner un coup de main, ça rend heureux !', 'Lending a hand makes me happy!'],
    ['Bénévole, UBUS', 'Un cadeau, un sourire : le plus beau des KPI !', 'One gift, one smile: the best KPI there is!']
  ];
  function remark(node){
    for (var i = 0; i < REMARKS.length; i++) if (node.matches(REMARKS[i][0])) return REMARKS[i];
    var t = node.textContent.trim();
    for (var j = 0; j < BY_TEXT.length; j++) if (t.indexOf(BY_TEXT[j][0]) === 0) return BY_TEXT[j];
    return null;
  }
  // Commentaires STAR (star.js) : expériences par début de titre, missions par id
  var STAR = window.STAR || {};
  function starFor(node){
    var m = node.closest('.mission');
    if (m) return STAR[m.id] || null;
    if (!node.matches('.xp h3')) return null;
    var t = node.textContent.trim();
    for (var k in STAR) if (t.indexOf(k) === 0) return STAR[k];
    return null;
  }
  var seen = {};
  function comment(i){
    var a = L[i];
    if (a && a.type === 'proj') { projStar(); return; }
    if (a && a.star) {
      if (!seen[i]) { seen[i] = true; sayseq(a.star); }
      else if (Math.random() < 0.25) sayseq(a.star.slice(3), null, 3);   // en repassant : parfois le résultat seul
      return;
    }
    if (!a || !a.say) return;
    if (seen[i] && Math.random() > 0.25) return;    // la première fois toujours, ensuite de temps en temps
    seen[i] = true;
    say(a.say[1], a.say[2], 2800);
  }
  var JET = [['Wahaaaaaah !', 'Wahaaaaah!'], ['Wooo-oo !', 'Woo-hoo!'], ['Fiuuuuuu !', 'Whoooosh!'], ['Vrouuuum !', 'Vroooom!'], ['Yihaaa !', 'Yee-haw!']];
  var lastJetTalk = 0;
  var metrics = {};
  function capOffset(node){
    // écart entre le haut de la boîte de texte et le haut des capitales, mesuré sur la police réelle
    var cs = getComputedStyle(node), key = cs.fontWeight + ' ' + cs.fontSize + ' ' + cs.fontFamily;
    if (metrics[key] == null) {
      var c = document.createElement('canvas').getContext('2d'); c.font = key;
      var m = c.measureText('H');
      metrics[key] = m.fontBoundingBoxAscent != null ? m.fontBoundingBoxAscent - m.actualBoundingBoxAscent : parseFloat(cs.fontSize) * 0.2;
    }
    return metrics[key];
  }
  function firstLine(node){
    var rg = document.createRange(); rg.selectNodeContents(node);
    var rs = rg.getClientRects();
    for (var i = 0; i < rs.length; i++) if (rs[i].width > 2) return rs[i];
    return node.getBoundingClientRect();
  }
  function anchor(i, seated){
    var p = px(), s = 16 * p;
    if (i === FREE) return { x: Math.round(free.x), y: Math.round(free.y - scrollY) };
    if (i < 0 || !L[i]) {
      var b = brand.getBoundingClientRect(), h = header.getBoundingClientRect();
      // Sur mobile, les liens passent sous le nom : il s'assoit à droite, là où la ligne est libre
      var nav = header.querySelector('.nav'), x0 = innerWidth <= 820 && nav ? nav.getBoundingClientRect().right - s - 16 : b.right + 10;
      return { x: Math.round(x0), y: Math.round(h.bottom - (seated ? 15 : 16) * p) };
    }
    var a = L[i], r, x, y;
    if (a.type === 'section') {
      r = a.el.getBoundingClientRect();
      var h2 = a.el.querySelector('h2');
      x = h2 ? firstLine(h2).right - s * 1.4 : r.left + 8;
      x = Math.max(r.left, Math.min(x, r.right - s));
      y = r.top - s;
    } else if (a.type === 'text') {
      r = firstLine(a.el);
      x = r.left - 3 * p;                       // les pieds sur la première lettre
      y = r.top + capOffset(a.el) - s;
    } else {
      var box = a.type === 'proj' ? (a.el.querySelector('.proj.cur .fig') || a.el) : a.el;
      r = box.getBoundingClientRect();
      x = r.left + 28; y = r.top - s;
    }
    return { x: Math.round(x), y: Math.round(y) };
  }
  var pos = { x: 0, y: 0 }, free = { x: 0, y: 0 }, freeWant = SEAT;
  function place(x, y){ pos.x = x; pos.y = y; el.style.transform = 'translate3d(' + x + 'px,' + y + 'px,0)'; }
  function face(dx){ if (Math.abs(dx) > 4) spr.classList.toggle('flip', dx < 0); }

  // ---- État ---------------------------------------------------------------------
  var cur = -1;            // ancrage actuel
  var want = -1;           // ancrage visé par le défilement
  var state = 'sit';       // sit | stand | sleep | jump | busy
  var idleTimer = null, sleepTimer = null;

  function wanted(){
    // En haut de page il reste assis ; au premier défilement il part directement sur 01 — Parcours.
    if (scrollY <= 24) return SEAT;
    var line = innerHeight * 0.55, w = 0;
    L.forEach(function(a, i){ var r = a.el.getBoundingClientRect(); if (r.height && r.top < line) w = i; });
    return w;
  }
  // Vitesse du défilement (px/s), lissée
  var vel = 0, lastY = scrollY, lastT = performance.now();
  function measure(){
    var now = performance.now(), dt = Math.max(16, now - lastT);
    vel = vel * 0.6 + Math.abs(scrollY - lastY) / dt * 1000 * 0.4;
    lastY = scrollY; lastT = now;
  }
  function speed(){ return vel * Math.max(0, 1 - (performance.now() - lastT) / 600); }
  function fast(){ return speed() > 1300 || Math.abs(want - cur) > 3; }
  // Il suit le rythme : plus on défile vite, plus ses mouvements sont courts (jusqu'à 3 fois plus rapides)
  function pace(){ return Math.max(0.33, Math.min(1, 1 - (speed() - 500) / 2400)); }
  // Trop vite : il demande de ralentir (au plus une fois toutes les 8 s)
  var SLOW = [['Hé, attends-moi !', 'Hey, wait for me!'], ['Pas si vite, je te suis !', 'Not so fast, I’m coming!'], ['Ralentis un peu, je profite de la vue !', 'Slow down a bit, I’m enjoying the view!'], ['Ouh là, quelle vitesse !', 'Whoa, what speed!']];
  var lastSlow = -Infinity, slowPending = false;
  function sayslow(){ var o = SLOW[Math.floor(Math.random() * SLOW.length)]; say(o[0], o[1], 2400); }
  function tooFast(){
    var now = performance.now();
    if (speed() < 3000 || now - lastSlow < 8000 || state === 'drag') return;
    lastSlow = now;
    var r = el.getBoundingClientRect();
    if (r.bottom < 0 || r.top > innerHeight) slowPending = true;   // hors de l'écran : il le dira en arrivant
    else sayslow();
  }
  // Prochaine étape vers le bloc visé
  function nextStep(){
    var f = fast();
    if (cur === FREE) return { to: want, abseil: f };
    if (want > cur) {
      if (cur === SEAT) return { to: firstSection(want), abseil: f };     // premier départ : direct sur la section
      if (!f) return { to: cur + 1, abseil: false };
      var sec = -1;
      for (var i = cur + 1; i <= want; i++) if (L[i].type === 'section') sec = i;
      return sec > -1 ? { to: sec, abseil: true } : { to: want, abseil: false };
    }
    return { to: f ? want : cur - 1, abseil: false };
  }
  function firstSection(w){ for (var i = 0; i <= w; i++) if (L[i].type === 'section') return i; return w; }
  function seated(){ return state === 'sit' || state === 'sleep'; }
  function stick(){ var a = anchor(cur, seated()); place(a.x, a.y); }

  function idle(){
    clearTimeout(idleTimer);
    el.classList.toggle('top', cur === SEAT);
    if (state === 'sit') play('assis', { loop: true });
    else if (state === 'sleep') play('dort', { loop: true });
    else {
      state = 'stand';
      play('respire', { loop: true });
      if (!reduce) idleTimer = setTimeout(fidget, 3500 + Math.random() * 3500);
    }
    armSleep();
  }
  function fidget(){
    if (state !== 'stand') return;
    var r = Math.random();
    state = 'busy';
    var back = function(){ if (state === 'busy') { state = 'stand'; idle(); } };
    if (r < 0.45) play('cligne', { done: back });
    else if (r < 0.8) play('regarde', { done: back });
    else {
      var was = spr.classList.contains('flip');
      spr.classList.toggle('flip', !was); play('respire', { loop: true });
      setTimeout(function(){ if (state === 'busy') { spr.classList.toggle('flip', was); back(); } }, 1400);
    }
  }
  function armSleep(){
    clearTimeout(sleepTimer);
    if (reduce || state === 'sleep') return;
    sleepTimer = setTimeout(function(){
      if (seq.on || el.classList.contains('talk')) { armSleep(); return; }   // pas de sieste en pleine phrase
      if (state === 'sit') { state = 'sleep'; idle(); }
      else if (state === 'stand') {
        state = 'busy';
        play('baille', { done: function(){
          play('se_lever', { seq: [3, 2, 1, 0], done: function(){ state = 'sleep'; stick(); idle(); } });
        } });
      }
    }, SLEEP_AFTER);
  }
  function wake(){
    if (state !== 'sleep') { armSleep(); return; }
    if (cur === SEAT) { state = 'sit'; idle(); return; }
    state = 'busy';
    play('se_lever', { done: function(){ state = 'stand'; stick(); idle(); } });
  }

  // ---- Sauts ----------------------------------------------------------------------
  function hop(to, height, useRope){
    var from = cur;
    var behind = from !== FREE && !useRope && Math.abs(wanted() - from) > 2;   // en retard : sauts plus courts
    var abseil = false;
    stopseq();
    clearTimeout(idleTimer); clearTimeout(sleepTimer);
    var wasSeated = seated();
    state = 'jump';
    el.classList.add('top');
    var go = function(){
      if (reduce) { cur = to; land(); return; }
      if (behind || pace() < 0.6) { fly(); return; }
      play('saut', { seq: [0, 1], done: fly });
    };
    if (wasSeated) play('se_lever', { done: function(){ stickAt(from, false); go(); } }); else go();

    function fly(){
      var a0 = anchor(from, false), b0 = anchor(to, false);
      var dist = Math.hypot(b0.x - a0.x, b0.y - a0.y);
      var off = function(p){ return p.y < -40 || p.y > innerHeight + 40; };
      var dur = (off(a0) && off(b0)) ? 140 : Math.max(380, Math.min(800, 320 + dist * 0.3));
      if (behind) dur = Math.min(dur, 260);
      dur *= pace();
      var H = height != null ? height : 30 + Math.min(Math.abs(b0.x - a0.x), 300) * 0.15;
      if (height == null && !reduce && b0.y < a0.y - 24) { jet(a0, b0, dist, off(a0) && off(b0)); return; }
      abseil = !!useRope && height == null && L[to] && L[to].type === 'section' && b0.y > a0.y;
      // En rappel : petit saut jusqu'au-dessus de la cible, puis descente le long de la corde
      var target = abseil ? function(){ var a = anchor(from, false), b = anchor(to, false); return { x: b.x, y: a.y + 10 }; } : function(){ return anchor(to, false); };
      if (abseil) { dur = 340 * pace(); H = 22; }
      face(target().x - a0.x);
      var t0 = performance.now();
      clearTimeout(anim.timer);
      (function step(now){
        var t = Math.min(1, (now - t0) / dur);
        var a = anchor(from, false), b = target();
        place(Math.round(a.x + (b.x - a.x) * t), Math.round(a.y + (b.y - a.y) * t - H * 4 * t * (1 - t)));
        frame(A.saut[0], t < 0.18 ? 2 : t < 0.42 ? 3 : t < 0.6 ? 4 : 5);
        if (t < 1) requestAnimationFrame(step); else if (abseil) descend(); else { cur = to; land(); }
      })(t0);
    }
    // Vers le haut : jetpack, trajet adouci, léger balancement, et une onomatopée
    function jet(a0, b0, dist, hidden){
      var dur = hidden ? 140 : (behind ? 300 : Math.max(450, Math.min(1100, 320 + dist * 0.5))) * pace();
      face(b0.x - a0.x);
      if (!hidden && performance.now() - lastJetTalk > 2500) {
        lastJetTalk = performance.now();
        var o = JET[Math.floor(Math.random() * JET.length)];
        say(o[0], o[1], 1500);
      }
      play('jetpack', { loop: true });
      var t0 = performance.now();
      (function step(now){
        var t = Math.min(1, (now - t0) / dur);
        var e = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
        var a = anchor(from, false), b = anchor(to, false);
        place(Math.round(a.x + (b.x - a.x) * e + Math.sin(t * Math.PI * 3) * 4 * (1 - t)), Math.round(a.y + (b.y - a.y) * e));
        if (t < 1) requestAnimationFrame(step); else { cur = to; land(); }
      })(t0);
    }
    function descend(){
      var p = px(), d0 = anchor(to, false).y - anchor(from, false).y;
      var dur = Math.max(600, Math.min(1400, 400 + d0 * 0.9)) * pace();
      var t0 = performance.now(), flip = spr.classList.contains('flip');
      play('rappel', { loop: true });
      rope.style.left = ((flip ? 1 : 14) * p + p / 2 - Math.max(1, p / 2) / 2) + 'px';
      el.classList.add('roping');
      (function step(now){
        var t = Math.min(1, (now - t0) / dur);
        var a = anchor(from, false), b = anchor(to, false);
        var top = a.y + 16 * p;                          // la corde est accrochée au bloc de départ
        // trois poussées contre le mur : la descente avance par à-coups
        var e = t + Math.sin(t * Math.PI * 6) * 0.025 * (1 - t);
        var y0 = a.y + 10, y = Math.round(y0 + (b.y - y0) * Math.min(1, e));
        place(b.x, y);
        var len = Math.max(0, y + 6 * p - top);
        rope.style.top = (top - y) + 'px'; rope.style.height = len + 'px';
        if (t < 1) requestAnimationFrame(step);
        else { el.classList.remove('roping'); cur = to; land(); }
      })(t0);
    }
    function land(){
      stickAt(cur, false);
      var next = function(){
        want = wanted();
        if (want !== cur) { var n = nextStep(); hop(n.to, null, n.abseil); return; }
        if (cur === SEAT) {
          spr.classList.remove('flip');
          play('se_lever', { seq: [3, 2, 1, 0], done: function(){ state = 'sit'; stick(); idle(); } });
        } else if (to === from) { state = 'stand'; idle(); }
        else { state = 'busy'; if (slowPending) { slowPending = false; sayslow(); } else if (performance.now() - lastSlow > 2600) comment(cur); play('regarde', { done: function(){ state = 'stand'; idle(); } }); }
      };
      if (reduce) { next(); return; }
      play('saut', { seq: [6, 7, 8], done: next });
    }
  }
  function stickAt(i, s){ var a = anchor(i, s); place(a.x, a.y); }

  // ---- Bulles et réactions -----------------------------------------------------------
  var bubTimer = null;
  function say(fr, enTxt, ms, inSeq){
    if (!inSeq) stopseq();
    bub.classList.toggle('star', !!inSeq);
    bub.textContent = en() ? enTxt : fr;
    el.classList.add('talk');
    // bords mesurés sans la transformation de la bulle (en pleine transition, getBoundingClientRect ment)
    var left = el.getBoundingClientRect().left + bub.offsetLeft - bub.offsetWidth / 2, right = left + bub.offsetWidth, dx = 0;
    if (left < 8) dx = 8 - left; else if (right > innerWidth - 8) dx = innerWidth - 8 - right;
    bub.style.setProperty('--bx', Math.round(dx) + 'px');
    clearTimeout(bubTimer);
    bubTimer = setTimeout(function(){ el.classList.remove('talk'); }, ms || 1800);
  }
  // Méthode STAR : 4 bulles à la suite, chacune le temps de la lire. Un projet commenté retient le défilement auto.
  var STAR_LBL = [['Situation : ', 'Situation: '], ['Tâche : ', 'Task: '], ['Action : ', 'Action: '], ['Résultat : ', 'Result: ']];
  var seq = { timer: null, id: null, on: false };
  var docsEl = document.querySelector('.docs');
  function stopseq(){
    clearTimeout(seq.timer);
    seq.on = false;
    seq.id = null;
    if (docsEl) delete docsEl.dataset.hold;
  }
  function sayseq(parts, id, from){
    stopseq();
    seq.on = true;
    seq.id = id || null;
    if (id && docsEl) docsEl.dataset.hold = '1';
    var i = 0, k = from || 0;
    (function next(){
      if (i >= parts.length) { stopseq(); return; }
      var p = parts[i++], l = STAR_LBL[k++] || ['', ''];
      var ms = Math.min(6500, Math.max(2800, 900 + p[en() ? 1 : 0].length * 50));
      say(l[0] + p[0], l[1] + p[1], ms, true);
      seq.timer = setTimeout(next, ms + 300);
    })();
  }
  function projStar(id){
    if (!id) { var c = document.querySelector('.proj.cur'); id = c && c.id; }
    if (!id || seq.id === id) return;
    if (STAR[id]) sayseq(STAR[id], id); else stopseq();
  }
  document.addEventListener('proj:show', function(e){
    if (!started || !L[cur] || L[cur].type !== 'proj' || state === 'jump' || state === 'drag') return;
    projStar(e.detail);
  });

  function react(name, o){
    o = o || {};
    if (state === 'jump') return;
    var wasSit = seated();
    clearTimeout(idleTimer);
    var after = function(){ state = wasSit ? (cur === SEAT ? 'sit' : 'stand') : 'stand'; stick(); idle(); };
    var run = function(){ state = 'busy'; stick(); play(name, { done: o.repeat ? function(){ play(name, { done: after }); } : after }); };
    if (wasSit) { state = 'busy'; play('se_lever', { done: function(){ stickAt(cur, false); run(); } }); }
    else run();
  }

  // ---- Mise en route -----------------------------------------------------------------
  var started = false;
  function onScroll(){
    measure();
    if (!started) return;
    tooFast();
    wake();
    var w = wanted();
    want = w;
    if (state === 'jump' || state === 'drag') return;
    if (cur === FREE && w === freeWant) { stick(); return; }
    if (w !== cur) { var n = nextStep(); hop(n.to, null, n.abseil); }
    else stick();
  }
  var ticking = false;
  var onScrollRaf = function(){ if (ticking) return; ticking = true; requestAnimationFrame(function(){ ticking = false; onScroll(); }); };

  function start(){
    if (started) return;
    started = true;
    document.body.appendChild(el);
    build();
    cur = wanted();
    state = cur === SEAT ? 'sit' : 'stand';
    stick();
    idle();
    el.classList.add('in');
  }
  function stop(){
    if (!started) return;
    started = false;
    clearTimeout(anim.timer); clearTimeout(idleTimer); clearTimeout(sleepTimer);
    stopseq();
    if (el.parentNode) el.parentNode.removeChild(el);
  }
  addEventListener('scroll', onScrollRaf, { passive: true });
  addEventListener('resize', function(){ if (!started) return; build(); if (state !== 'jump') stick(); });
  // Les polices arrivent après le premier affichage : on remesure les titres
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function(){ metrics = {}; if (started) { build(); if (state !== 'jump') stick(); } });
  var lb0 = document.getElementById('langBtn');
  if (lb0) lb0.addEventListener('click', function(){ setTimeout(function(){ if (started) { build(); if (state !== 'jump') stick(); } }, 0); });

  var canHover = window.matchMedia && matchMedia('(hover: hover)').matches;
  spr.addEventListener('mouseenter', function(){ if (canHover && (state === 'stand' || state === 'sit')) react('coucou'); });
  // Clic : petit saut. Glisser : on le prend et on le pose où on veut.
  var PICK = [['Hé ! On va où ?', 'Hey! Where are we going?'], ['Wouah, je vole !', 'Whoa, I’m flying!'], ['C’est parti !', 'Here we go!']];
  var DROP = [['Pas mal, ici !', 'Nice spot!'], ['Merci du trajet !', 'Thanks for the ride!'], ['Belle vue d’ici.', 'Great view from here.']];
  var pick = function(list){ var o = list[Math.floor(Math.random() * list.length)]; say(o[0], o[1], 1800); };
  var grab = null;
  spr.addEventListener('pointerdown', function(e){
    if (state === 'jump' || e.button > 0) return;
    grab = { id: e.pointerId, x: e.clientX, y: e.clientY, dx: e.clientX - pos.x, dy: e.clientY - pos.y, moved: false };
    try { spr.setPointerCapture(e.pointerId); } catch (err) {}
    e.preventDefault();
  });
  spr.addEventListener('pointermove', function(e){
    if (!grab || e.pointerId !== grab.id) return;
    if (!grab.moved && Math.hypot(e.clientX - grab.x, e.clientY - grab.y) < 6) return;
    if (!grab.moved) {
      grab.moved = true;
      clearTimeout(idleTimer); clearTimeout(sleepTimer);
      state = 'drag';
      stopseq();
      el.classList.add('drag', 'top');
      spr.classList.remove('flip');
      play('porte', { loop: true });
      pick(PICK);
    }
    place(Math.round(e.clientX - grab.dx), Math.round(e.clientY - grab.dy));
  });
  var release = function(e){
    if (!grab || e.pointerId !== grab.id) return;
    var g = grab; grab = null;
    if (!g.moved) {
      if (state === 'jump') return;
      if (state === 'sleep') { wake(); return; }
      hop(cur, 26);
      return;
    }
    el.classList.remove('drag');
    free = { x: pos.x, y: pos.y + scrollY };
    freeWant = wanted();
    cur = FREE;
    state = 'busy';
    el.classList.toggle('top', false);
    play('saut', { seq: [6, 7, 8], done: function(){ state = 'stand'; idle(); } });
    pick(DROP);
  };
  spr.addEventListener('pointerup', release);
  spr.addEventListener('pointercancel', release);

  // Passage jour / nuit : il change de couleurs et dit bonjour ou bonsoir
  new MutationObserver(function(){
    if (!started) return;
    var night = document.documentElement.getAttribute('data-theme') === 'dark';
    if (state === 'sleep') state = cur === SEAT ? 'sit' : 'stand';
    react(night ? 'bonsoir' : 'bonjour');
    say(night ? 'Bonsoir !' : 'Bonjour !', night ? 'Good evening!' : 'Good morning!');
  }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

  // Fin de partie du Pipeline Runner : un mot d'encouragement
  document.addEventListener('game:closed', function(e){
    var sc = e.detail ? e.detail.score : 0;
    if (!started || !sc) return;
    setTimeout(function(){
      react('applaudit');
      say('Bien joué, ' + sc + ' points !', 'Well played, ' + sc + ' points!', 2600);
    }, 250);
  });

  // CV envoyé : il applaudit quand la fenêtre se referme
  var clap = false;
  document.addEventListener('cv:sent', function(){ clap = true; });
  var dlg = document.getElementById('cvDialog');
  if (dlg) dlg.addEventListener('close', function(){
    if (!clap || !started) return;
    clap = false;
    setTimeout(function(){ react('applaudit', { repeat: true }); say('Merci !', 'Thank you!'); }, 250);
  });

  // Bouton du pied de page : masquer / afficher, choix mémorisé
  var off = false;
  try { off = localStorage.getItem(KEY) === 'off'; } catch (e) {}
  function label(){
    if (!btn) return;
    btn.setAttribute('aria-pressed', off ? 'false' : 'true');
    btn.textContent = off
      ? (en() ? 'Show the little guy' : 'Afficher le petit bonhomme')
      : (en() ? 'Hide the little guy' : 'Masquer le petit bonhomme');
  }
  if (btn) {
    btn.hidden = false;
    btn.addEventListener('click', function(){
      off = !off;
      try { localStorage.setItem(KEY, off ? 'off' : 'on'); } catch (e) {}
      if (off) stop(); else start();
      label();
    });
    var lb = document.getElementById('langBtn');
    if (lb) lb.addEventListener('click', function(){ setTimeout(label, 0); });
  }
  label();
  if (!off) start();
})();
