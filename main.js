// Portfolio Philippe Roumbo : langue, schémas animés, filtres, copie, envoi du CV.
(function(){
  // Bascule FR / EN
  var nodes = document.querySelectorAll('[data-en]');
  nodes.forEach(function(el){ el.dataset.fr = el.innerHTML; });
  var lang = 'fr';
  var btn = document.getElementById('langBtn');
  function apply(l){
    lang = l;
    document.documentElement.lang = l;
    var desc = document.querySelector('meta[name="description"]');
    if (desc) { if (!desc.dataset.fr) desc.dataset.fr = desc.content; desc.content = l === 'en' ? desc.dataset.en : desc.dataset.fr; }
    nodes.forEach(function(el){ el.innerHTML = l === 'en' ? el.dataset.en : el.dataset.fr; });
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

  // Filtres projets (la carte « à venir » reste visible avec « Tous » uniquement)
  var fbtns = document.querySelectorAll('.filters button');
  var cards = document.querySelectorAll('#cards .card');
  fbtns.forEach(function(b){
    b.addEventListener('click', function(){
      var f = b.dataset.f;
      fbtns.forEach(function(x){ x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
      cards.forEach(function(c){ c.hidden = !(f === 'all' || c.dataset.cat.split(' ').indexOf(f) > -1); });
    });
  });

  // Copier l'e-mail
  document.querySelectorAll('.copy').forEach(function(b){
    b.addEventListener('click', function(){
      var el = document.getElementById(b.dataset.copy);
      var done = function(){ var t = b.textContent; b.textContent = lang === 'en' ? 'Copied' : 'Copié'; setTimeout(function(){ b.textContent = t; }, 1600); };
      var fallback = function(){ var r = document.createRange(); r.selectNodeContents(el); var s = getSelection(); s.removeAllRanges(); s.addRange(r); };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(el.textContent.trim()).then(done, fallback);
      } else { fallback(); }
    });
  });

  // Recevoir CV + lettre de motivation par e-mail, en FR ou EN (envoi via Google Apps Script, voir apps-script/)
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
  function show(id){
    ['cvStep', 'cvDone', 'cvAgain'].forEach(function(s){ document.getElementById(s).hidden = s !== id; });
  }
  function openCv(){
    show('cvStep');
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
    send({ email: email, lang: form.doclang.value, website: form.website.value }, submit, msg);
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
      form.reset();
    }).catch(function(err){
      out.className = 'cv-msg err';
      out.textContent = err.message === 'invalid_email'
        ? t('Cette adresse e-mail ne semble pas valide.', 'This email address does not look valid.')
        : err.message === 'too_many'
        ? t("Les documents ont déjà été renvoyés plusieurs fois à cette adresse. Réessayez plus tard ou écrivez-moi à roumbop@gmail.com.", 'The documents have already been resent several times to this address. Please try again later or email me at roumbop@gmail.com.')
        : t("L'envoi n'a pas abouti. Vous pouvez télécharger le CV ou m'écrire à roumbop@gmail.com.", 'Sending failed. You can download the resume or email me at roumbop@gmail.com.');
    }).finally(function(){ button.disabled = false; button.innerHTML = label; });
  }
})();
