// Portfolio Philippe Roumbo : langue, schémas animés, filtres, copie, envoi du CV.
(function(){
  // Bascule FR / EN
  var nodes = document.querySelectorAll('[data-en]');
  nodes.forEach(function(el){ el.dataset.fr = el.innerHTML; });
  var arias = document.querySelectorAll('[data-aria-en]');
  arias.forEach(function(el){ el.dataset.ariaFr = el.getAttribute('aria-label'); });
  var lang = 'fr';
  var btn = document.getElementById('langBtn');
  function apply(l){
    lang = l;
    document.documentElement.lang = l;
    var desc = document.querySelector('meta[name="description"]');
    if (desc) { if (!desc.dataset.fr) desc.dataset.fr = desc.content; desc.content = l === 'en' ? desc.dataset.en : desc.dataset.fr; }
    nodes.forEach(function(el){ el.innerHTML = l === 'en' ? el.dataset.en : el.dataset.fr; });
    arias.forEach(function(el){ el.setAttribute('aria-label', l === 'en' ? el.dataset.ariaEn : el.dataset.ariaFr); });
    btn.textContent = l === 'en' ? 'FR' : 'EN';
    btn.setAttribute('aria-label', l === 'en' ? 'Passer en français' : 'Switch to English');
    try { localStorage.setItem('pr-lang', l); } catch(e){}
  }
  btn.addEventListener('click', function(){ apply(lang === 'fr' ? 'en' : 'fr'); });
  try { if (localStorage.getItem('pr-lang') === 'en') apply('en'); } catch(e){}

  // Schémas : animation au moment où ils entrent à l'écran
  var figs = document.querySelectorAll('[data-fig]');
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce || !('IntersectionObserver' in window)) {
    figs.forEach(function(f){
      f.classList.add('on');
      var s = f.querySelector('svg');
      if (reduce && s && s.pauseAnimations) s.pauseAnimations();
    });
  } else {
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(e){ if (e.isIntersecting) { e.target.classList.add('on'); io.unobserve(e.target); } });
    }, { threshold: 0.3 });
    figs.forEach(function(f){ io.observe(f); });
  }

  // Projets : visionneuse (un projet à la fois, choisi dans l'index)
  var docs = document.querySelector('.docs');
  if (docs) {
    docs.classList.add('js');
    var tabs = Array.prototype.slice.call(docs.querySelectorAll('.pi'));
    var panels = Array.prototype.slice.call(docs.querySelectorAll('.proj'));
    var visible = function(){ return tabs.filter(function(t){ return !t.hidden; }); };
    var current = null;
    var show = function(id, opts){
      opts = opts || {};
      current = id;
      panels.forEach(function(p){
        var on = p.id === id;
        p.classList.toggle('cur', on);
        if (on && opts.replay && !reduce) {
          var f = p.querySelector('[data-fig]');
          if (f) { f.classList.remove('on'); void f.offsetWidth; f.classList.add('on'); }
        }
      });
      tabs.forEach(function(t){
        var on = t.getAttribute('aria-controls') === id;
        t.setAttribute('aria-selected', on ? 'true' : 'false');
        t.tabIndex = on ? 0 : -1;
        if (on) {
          if (opts.focus) t.focus();
          // garde l'onglet visible dans l'index (défilement interne uniquement)
          var box = t.parentNode, tr = t.offsetTop - box.offsetTop, tl = t.offsetLeft - box.offsetLeft;
          if (box.scrollHeight > box.clientHeight && (tr < box.scrollTop || tr + t.offsetHeight > box.scrollTop + box.clientHeight)) box.scrollTop = tr - 8;
          if (box.scrollWidth > box.clientWidth && (tl < box.scrollLeft || tl + t.offsetWidth > box.scrollLeft + box.clientWidth)) box.scrollLeft = tl - 8;
        }
      });
      if (opts.hash && history.replaceState) history.replaceState(null, '', '#' + id);
      document.dispatchEvent(new CustomEvent('proj:show', { detail: id }));   // le petit bonhomme commente le projet
    };
    var step = function(d, focus, isAuto){
      var v = visible(), i = v.findIndex(function(t){ return t.getAttribute('aria-controls') === current; });
      var n = v[(i + d + v.length) % v.length];
      if (n) show(n.getAttribute('aria-controls'), { replay: true, hash: !isAuto, focus: focus });
    };
    tabs.forEach(function(t){
      t.addEventListener('click', function(e){ e.preventDefault(); show(t.getAttribute('aria-controls'), { replay: true, hash: true }); });
      t.addEventListener('keydown', function(e){
        var k = e.key;
        if (k === 'ArrowDown' || k === 'ArrowRight') { e.preventDefault(); step(1, true); }
        else if (k === 'ArrowUp' || k === 'ArrowLeft') { e.preventDefault(); step(-1, true); }
        else if (k === 'Home' || k === 'End') { e.preventDefault(); var v = visible(); var t2 = k === 'Home' ? v[0] : v[v.length - 1]; show(t2.getAttribute('aria-controls'), { replay: true, hash: true, focus: true }); }
      });
    });
    docs.querySelectorAll('.proj-nav button').forEach(function(b){
      b.addEventListener('click', function(){ step(Number(b.dataset.step)); });
    });
    // Filtres : masquent les entrées de l'index ; « à venir » reste seulement avec « Tous »
    var fbtns = docs.querySelectorAll('.filters button');
    fbtns.forEach(function(b){
      b.addEventListener('click', function(){
        var f = b.dataset.f;
        fbtns.forEach(function(x){ x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
        tabs.forEach(function(t){ t.hidden = !(f === 'all' || t.dataset.cat.split(' ').indexOf(f) > -1); });
        docs.querySelectorAll('.pg').forEach(function(h){ h.hidden = !(f === 'all' || h.dataset.cat === f); });
        var v = visible();
        if (v.length && v.every(function(t){ return t.getAttribute('aria-controls') !== current; })) show(v[0].getAttribute('aria-controls'), { replay: true });
      });
    });
    var start = location.hash.slice(1);
    show(panels.some(function(p){ return p.id === start; }) ? start : panels[0].id);
    if (start.indexOf('p-') === 0) { var sec = document.getElementById('projets'); if (sec) sec.scrollIntoView(); }

    // Défilement automatique : un projet toutes les 5 s, seulement quand la section est à l'écran.
    // Il s'arrête pour de bon dès que le visiteur touche la visionneuse (clic, toucher, clavier) ;
    // il se met en pause le temps du survol à la souris. Pas de défilement si les mouvements sont réduits.
    var DELAY = 5000;
    var auto = { on: !reduce && start.indexOf('p-') !== 0, timer: null, inView: false, hover: false };
    var autoBtn = docs.querySelector('.auto-btn');
    var autoLabel = function(){
      if (!autoBtn) return;
      autoBtn.setAttribute('aria-pressed', auto.on ? 'true' : 'false');
      autoBtn.querySelector('span').textContent = auto.on
        ? (lang === 'en' ? 'Auto-play · stop' : 'Défilement auto · arrêter')
        : (lang === 'en' ? 'Auto-play · start' : 'Défilement auto · relancer');
    };
    var schedule = function(){
      clearTimeout(auto.timer);
      docs.classList.remove('ticking');
      if (!auto.on || !auto.inView || auto.hover || document.hidden) return;
      void docs.offsetWidth;            // relance la barre de progression
      docs.classList.add('ticking');
      auto.timer = setTimeout(function tick(){
        if (docs.dataset.hold) { auto.timer = setTimeout(tick, 500); return; }   // le petit bonhomme finit sa phrase
        step(1, false, true); schedule();
      }, DELAY);
    };
    var stopAuto = function(){ if (!auto.on) return; auto.on = false; schedule(); autoLabel(); };
    if (autoBtn) {
      if (reduce) autoBtn.hidden = true;
      autoBtn.addEventListener('click', function(){ auto.on = !auto.on; schedule(); autoLabel(); });
      var lb2 = document.getElementById('langBtn');
      if (lb2) lb2.addEventListener('click', function(){ setTimeout(autoLabel, 0); });
    }
    ['pointerdown', 'keydown'].forEach(function(ev){
      docs.addEventListener(ev, function(e){ if (!autoBtn || !autoBtn.contains(e.target)) stopAuto(); });
    });
    var main = docs.querySelector('.docs-main');
    main.addEventListener('mouseenter', function(){ auto.hover = true; schedule(); });
    main.addEventListener('mouseleave', function(){ auto.hover = false; schedule(); });
    document.addEventListener('visibilitychange', schedule);
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function(es){ auto.inView = es[0].isIntersecting; schedule(); }, { threshold: 0.35 }).observe(docs);
    }
    autoLabel();
  }

  // Copier l'e-mail
  document.querySelectorAll('.copy').forEach(function(b){
    b.addEventListener('click', function(){
      var el = document.getElementById(b.dataset.copy);
      if (!el) return;
      var done = function(){ var t = b.textContent; b.textContent = lang === 'en' ? 'Copied' : 'Copié'; setTimeout(function(){ b.textContent = t; }, 1600); };
      var fallback = function(){ var r = document.createRange(); r.selectNodeContents(el); var s = getSelection(); s.removeAllRanges(); s.addRange(r); };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(el.textContent.trim()).then(done, fallback);
      } else { fallback(); }
    });
  });

  // Recevoir CV + lettre de motivation par e-mail, en FR ou EN (envoi via Google Apps Script, voir apps-script/)
  // Clé de site Cloudflare Turnstile (publique). Vide = pas de vérification anti-robot.
  var TURNSTILE_SITEKEY = '0x4AAAAAAGgRQMUzBUqBDE1G';
  var CV_ENDPOINT = 'https://script.google.com/macros/s/AKfycbztQM_mOCR4I2Y28ETYCmuTdprCDw4CEwaN_vvxtrgEaplS8fx7TmKuYOqlV_KoZLdJ/exec';
  var dlg = document.getElementById('cvDialog');
  var form = document.getElementById('cvForm');
  var input = document.getElementById('cvEmail');
  var msg = document.getElementById('cvMsg');
  var submit = document.getElementById('cvSubmit');
  var t = function(fr, en){ return lang === 'en' ? en : fr; };
  var resendBtn = document.getElementById('cvResend');
  var againMsg = document.getElementById('cvAgainMsg');
  var pending = null; // { email, lang } en attente de confirmation de renvoi
  if (!dlg || !form || !input || !msg || !submit) return;
  function show(id){
    ['cvStep', 'cvDone', 'cvAgain'].forEach(function(s){ document.getElementById(s).hidden = s !== id; });
  }
  // Anti-robot Cloudflare Turnstile : chargé à la première ouverture, visible seulement si une interaction est nécessaire.
  var ts = { id: null, token: '', loading: false };
  function renderCaptcha(){
    if (!window.turnstile || ts.id !== null) return;
    ts.id = turnstile.render('#cvCaptcha', {
      sitekey: TURNSTILE_SITEKEY,
      appearance: 'interaction-only',
      language: lang,
      theme: document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light',
      callback: function(tok){ ts.token = tok; },
      'expired-callback': function(){ ts.token = ''; },
      'error-callback': function(){ ts.token = ''; }
    });
  }
  function loadCaptcha(){
    if (!TURNSTILE_SITEKEY) return;
    if (window.turnstile) { renderCaptcha(); return; }
    if (ts.loading) return;
    ts.loading = true;
    window.onTurnstileLoad = renderCaptcha;
    var sc = document.createElement('script');
    sc.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit&onload=onTurnstileLoad';
    sc.async = true;
    document.head.appendChild(sc);
  }
  function resetCaptcha(){
    ts.token = '';
    if (window.turnstile && ts.id !== null) turnstile.reset(ts.id);
  }
  function openCv(){
    show('cvStep');
    loadCaptcha();
    msg.textContent = ''; msg.className = 'cv-msg';
    form.doclang.value = lang;
    if (dlg.showModal) dlg.showModal(); else dlg.setAttribute('open', '');
    setTimeout(function(){ input.focus(); }, 50);
  }
  function closeCv(){ if (dlg.close) dlg.close(); else dlg.removeAttribute('open'); }
  document.querySelectorAll('[data-open-cv]').forEach(function(b){ b.addEventListener('click', openCv); });
  document.querySelectorAll('[data-close-cv]').forEach(function(b){ b.addEventListener('click', closeCv); });
  dlg.addEventListener('click', function(e){ if (e.target === dlg) closeCv(); });
  form.addEventListener('submit', function(e){
    e.preventDefault();
    var email = input.value.trim();
    msg.className = 'cv-msg err';
    if (!/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(email)) {
      msg.textContent = t('Cette adresse e-mail ne semble pas valide.', 'This email address does not look valid.');
      input.focus(); return;
    }
    msg.textContent = '';
    if (TURNSTILE_SITEKEY && !ts.token) {
      msg.className = 'cv-msg err';
      msg.textContent = t('Vérification anti-robot en cours, réessayez dans un instant.', 'Bot check in progress, please try again in a moment.');
      loadCaptcha();
      return;
    }
    send({ email: email, lang: form.doclang.value, website: form.website.value, turnstile: ts.token }, submit, msg);
  });
  // Renvoi confirmé depuis la fenêtre « Déjà envoyé »
  resendBtn.addEventListener('click', function(){
    if (!pending) return;
    againMsg.textContent = '';
    send({ email: pending.email, lang: pending.lang, resend: true }, resendBtn, againMsg);
  });
  function send(payload, button, out){
    button.disabled = true;
    var label = button.innerHTML;
    button.textContent = t('Envoi en cours…', 'Sending…');
    fetch(CV_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(payload)
    }).then(function(r){ return r.json(); }).then(function(res){
      if (!res.ok) throw new Error(res.error || 'server');
      if (res.already) {
        // Le script refuse encore le renvoi (ancienne version déployée) : on ne boucle pas.
        if (payload.resend) throw new Error('too_many');
        pending = { email: payload.email, lang: payload.lang };
        var txt = document.getElementById('cvAgainTxt');
        txt.textContent = t('Mon CV et ma lettre ont déjà été envoyés à ', 'My resume and cover letter have already been sent to ');
        var b = document.createElement('strong'); b.textContent = payload.email; txt.appendChild(b);
        txt.appendChild(document.createTextNode(t(' récemment. Pensez à vérifier vos spams. Voulez-vous les recevoir à nouveau ?', ' recently. Please check your spam folder. Would you like to receive them again?')));
        againMsg.textContent = '';
        show('cvAgain');
        return;
      }
      pending = null;
      show('cvDone');
      document.dispatchEvent(new CustomEvent('cv:sent'));
      form.reset();
    }).catch(function(err){
      out.className = 'cv-msg err';
      out.textContent = err.message === 'captcha'
        ? t("La vérification anti-robot n'a pas abouti. Réessayez, ou écrivez-moi à roumbop@gmail.com.", "The bot check failed. Please try again, or email me at roumbop@gmail.com.")
        : err.message === 'invalid_email'
        ? t('Cette adresse e-mail ne semble pas valide.', 'This email address does not look valid.')
        : err.message === 'too_many'
        ? t("Les documents ont déjà été renvoyés plusieurs fois à cette adresse. Réessayez plus tard ou écrivez-moi à roumbop@gmail.com.", 'The documents have already been resent several times to this address. Please try again later or email me at roumbop@gmail.com.')
        : t("L'envoi n'a pas abouti. Vous pouvez télécharger le CV ou m'écrire à roumbop@gmail.com.", 'Sending failed. You can download the resume or email me at roumbop@gmail.com.');
    }).finally(function(){ button.disabled = false; button.innerHTML = label; resetCaptcha(); });
  }
})();

// Bouton jour / nuit
(function () {
  var root = document.documentElement, btn = document.getElementById('themeBtn');
  if (!btn) return;
  var mq = matchMedia('(prefers-color-scheme: dark)');
  function label() {
    var dark = root.getAttribute('data-theme') === 'dark', en = root.lang === 'en';
    btn.setAttribute('aria-label', dark ? (en ? 'Switch to day mode' : 'Passer en mode jour') : (en ? 'Switch to night mode' : 'Passer en mode nuit'));
    btn.title = btn.getAttribute('aria-label');
  }
  function set(t, save) {
    root.setAttribute('data-theme', t);
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', t === 'dark' ? '#2A1E17' : '#DBC8B0');
    if (save) { try { localStorage.setItem('theme', t); } catch (e) {} }
    label();
  }
  btn.addEventListener('click', function () { set(root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark', true); });
  // Sans choix mémorisé, on suit le système s'il change.
  mq.addEventListener('change', function (e) {
    var saved = null; try { saved = localStorage.getItem('theme'); } catch (err) {}
    if (!saved) set(e.matches ? 'dark' : 'light', false);
  });
  var lb = document.getElementById('langBtn');
  if (lb) lb.addEventListener('click', function () { setTimeout(label, 0); });
  label();
})();
