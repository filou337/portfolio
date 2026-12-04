/**
 * Portfolio Philippe Roumbo — envoi automatique du CV par e-mail.
 *
 * Déployé en "Application Web" Google Apps Script (voir README-envoi-cv.md).
 * Le portfolio envoie { email, lang, website, resend } en POST ; ce script :
 *   1. vérifie l'adresse et les garde-fous anti-abus,
 *   2. envoie au visiteur un e-mail soigné avec le CV et la lettre de motivation
 *      en pièces jointes, dans la langue choisie (fr ou en),
 *   3. te prévient (adresse de notification) qu'un CV vient d'être envoyé.
 */

// Le numéro de téléphone n'est pas écrit ici (ce fichier est public sur GitHub Pages).
// Ajoute-le dans l'éditeur Apps Script : Paramètres du projet > Propriétés du script > PHONE.
const PHONE = PropertiesService.getScriptProperties().getProperty('PHONE') || '';
// Clé secrète Cloudflare Turnstile (anti-robot), même endroit : propriété TURNSTILE_SECRET.
// Tant qu'elle est absente, la vérification est désactivée et le formulaire marche comme avant.
const TURNSTILE_SECRET = PropertiesService.getScriptProperties().getProperty('TURNSTILE_SECRET') || '';
const TURNSTILE_HOSTS = ['filou337.github.io'];

const CONFIG = {
  // PDF publiés sur GitHub Pages (les fichiers sont à la racine du dépôt portfolio)
  BASE_URL: 'https://filou337.github.io/portfolio/',
  ATTACHMENTS: {
    fr: [
      { file: 'CV_Philippe_ROUMBO_Analytics_Engineer_FR.pdf', name: 'CV_Philippe_ROUMBO_Analytics_Engineer.pdf' },
      { file: 'LM_Philippe_ROUMBO_Analytics_Engineer_FR.pdf', name: 'LM_Philippe_ROUMBO_Analytics_Engineer.pdf' }
    ],
    en: [
      { file: 'CV_Philippe_ROUMBO_Analytics_Engineer_EN.pdf', name: 'Resume_Philippe_ROUMBO_Analytics_Engineer.pdf' },
      { file: 'Cover_Letter_Philippe_ROUMBO_Analytics_Engineer_EN.pdf', name: 'Cover_Letter_Philippe_ROUMBO_Analytics_Engineer.pdf' }
    ]
  },
  SENDER_NAME: 'Philippe Roumbo',
  REPLY_TO: 'roumbop@gmail.com',
  NOTIFY_TO: 'roumbop@gmail.com',      // mets '' pour ne pas être notifié
  PORTFOLIO_URL: 'https://filou337.github.io/portfolio/',
  LINKEDIN_URL: 'https://www.linkedin.com/in/philippe-roumbo-69b42a2ab/',
  MAX_PER_DAY: 40,                     // plafond global d'envois par jour
  SAME_EMAIL_COOLDOWN_H: 12,           // une même adresse ne reçoit le CV qu'une fois / 12 h…
  MAX_RESENDS: 2                       // …sauf renvoi confirmé par le visiteur, au plus 2 fois sur cette période
};

function doPost(e) {
  try {
    const body = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    const email = String(body.email || '').trim().toLowerCase();
    const lang = body.lang === 'en' ? 'en' : 'fr';
    const resend = body.resend === true;

    // Champ piège invisible : un humain ne le remplit jamais.
    if (body.website) return json_({ ok: true });

    if (!/^[^\s@<>()"',;]+@[^\s@<>()"',;]+\.[a-z]{2,}$/i.test(email) || email.length > 120) {
      return json_({ ok: false, error: 'invalid_email' });
    }

    // Anti-robot : jeton Turnstile vérifié auprès de Cloudflare. Un jeton ne sert qu'une fois :
    // le renvoi confirmé juste après (« Oui, renvoyer ») est accepté sans nouveau jeton pendant 10 min.
    const vkey = 'verified_' + lang + '_' + Utilities.base64EncodeWebSafe(email);
    if (TURNSTILE_SECRET) {
      const vcache = CacheService.getScriptCache();
      const human = body.turnstile
        ? verifyTurnstile_(String(body.turnstile))
        : (resend && vcache.get(vkey) === '1');
      if (!human) return json_({ ok: false, error: 'captcha' });
      if (resend) vcache.remove(vkey);
    }

    const lock = LockService.getScriptLock();
    lock.waitLock(10000);
    try {
      const cache = CacheService.getScriptCache();
      // Une clé par langue : demander l'autre langue envoie directement, sans confirmation.
      const key = 'sent_' + lang + '_' + Utilities.base64EncodeWebSafe(email);
      // Déjà envoyé récemment : le portfolio demande confirmation, puis rappelle avec resend: true.
      const sent = Number(cache.get(key) || 0);
      if (sent && !resend) {
        if (TURNSTILE_SECRET) cache.put(vkey, '1', 600);
        return json_({ ok: true, already: true });
      }
      if (sent > CONFIG.MAX_RESENDS) return json_({ ok: false, error: 'too_many' });

      const props = PropertiesService.getScriptProperties();
      const today = Utilities.formatDate(new Date(), 'Europe/Paris', 'yyyy-MM-dd');
      const count = props.getProperty('day') === today ? Number(props.getProperty('count') || 0) : 0;
      if (count >= CONFIG.MAX_PER_DAY || MailApp.getRemainingDailyQuota() < 2) {
        return json_({ ok: false, error: 'quota' });
      }

      sendCv_(email, lang);
      props.setProperties({ day: today, count: String(count + 1) });
      cache.put(key, String(sent + 1), CONFIG.SAME_EMAIL_COOLDOWN_H * 3600);
    } finally {
      lock.releaseLock();
    }

    if (CONFIG.NOTIFY_TO) {
      MailApp.sendEmail({
        to: CONFIG.NOTIFY_TO,
        subject: 'Portfolio : CV + LM ' + (resend ? 'renvoyés' : 'envoyés') + ' à ' + email + ' (' + lang.toUpperCase() + ')',
        body: 'Ton CV et ta lettre de motivation viennent d\'être envoyés automatiquement à ' + email + ' (langue : ' + lang + ') depuis ton portfolio.\n\n'
            + 'Pense à le relancer dans quelques jours si c\'est un recruteur.'
      });
    }
    return json_({ ok: true });
  } catch (err) {
    console.error(err);
    return json_({ ok: false, error: 'server' });
  }
}

function verifyTurnstile_(token) {
  if (!token || token.length > 2048) return false;
  try {
    const r = UrlFetchApp.fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'post',
      payload: { secret: TURNSTILE_SECRET, response: token },
      muteHttpExceptions: true
    });
    const res = JSON.parse(r.getContentText());
    return res.success === true && TURNSTILE_HOSTS.indexOf(res.hostname) > -1;
  } catch (err) {
    console.error(err);
    return false;
  }
}

// Permet de vérifier dans le navigateur que le déploiement répond.
function doGet() {
  return json_({ ok: true, service: 'cv-mailer' });
}

function sendCv_(to, lang) {
  const attachments = CONFIG.ATTACHMENTS[lang].map(a =>
    UrlFetchApp.fetch(CONFIG.BASE_URL + a.file + '?v=' + Date.now()).getBlob().setName(a.name));
  const t = TEXT[lang];
  MailApp.sendEmail({
    to: to,
    name: CONFIG.SENDER_NAME,
    replyTo: CONFIG.REPLY_TO,
    subject: t.subject,
    body: t.plain,
    htmlBody: html_(t),
    attachments: attachments
  });
}

const TEXT = {
  fr: {
    subject: 'Ma candidature — Philippe Roumbo, Analytics Engineer junior',
    hello: 'Bonjour,',
    p1: 'Merci d\'avoir pris le temps de parcourir mon portfolio. Comme promis, vous trouverez en pièces jointes mon CV et ma lettre de motivation.',
    p2: 'Je recherche un poste d\'<b>Analytics Engineer junior en CDI ou en CDD</b>, en Île-de-France d\'abord puis en Guadeloupe, en hybride ou sur site. Je construis des pipelines sur Databricks et Azure Data Factory en architecture Bronze / Silver / Gold, je fiabilise les données et je les valorise dans Power BI.',
    p3: 'Si mon profil correspond à l\'un de vos besoins, je serais ravi d\'en discuter avec vous. Il vous suffit de répondre à ce message ou de m\'appeler.',
    bye: 'Bien cordialement,',
    cta: 'Revoir le portfolio',
    phone: 'Téléphone',
    plain: 'Bonjour,\n\nMerci d\'avoir pris le temps de parcourir mon portfolio. Comme promis, vous trouverez en pièces jointes mon CV et ma lettre de motivation.\n\n'
         + 'Je recherche un poste d\'Analytics Engineer junior en CDI ou en CDD, en Île-de-France d\'abord puis en Guadeloupe, en hybride ou sur site.\n\n'
         + 'Si mon profil correspond à l\'un de vos besoins, je serais ravi d\'en discuter avec vous : il vous suffit de répondre à ce message.\n\n'
         + 'Bien cordialement,\nPhilippe Roumbo\n' + (PHONE ? PHONE + '\n' : '') + 'https://filou337.github.io/portfolio/'
  },
  en: {
    subject: 'My application — Philippe Roumbo, Junior Analytics Engineer',
    hello: 'Hello,',
    p1: 'Thank you for taking the time to visit my portfolio. As promised, my resume and cover letter are attached to this email.',
    p2: 'I am looking for a <b>Junior Analytics Engineer role (permanent or fixed-term)</b>, first in the Paris area and later in Guadeloupe, hybrid or on-site. I build pipelines on Databricks and Azure Data Factory with a Bronze / Silver / Gold architecture, make data reliable and turn it into Power BI insights.',
    p3: 'If my profile matches one of your needs, I would be glad to talk. Simply reply to this email or give me a call.',
    bye: 'Best regards,',
    cta: 'Back to the portfolio',
    phone: 'Phone',
    plain: 'Hello,\n\nThank you for taking the time to visit my portfolio. As promised, my resume and cover letter are attached to this email.\n\n'
         + 'I am looking for a Junior Analytics Engineer role (permanent or fixed-term), first in the Paris area and later in Guadeloupe, hybrid or on-site.\n\n'
         + 'If my profile matches one of your needs, I would be glad to talk: simply reply to this email.\n\n'
         + 'Best regards,\nPhilippe Roumbo\n' + (PHONE ? PHONE + '\n' : '') + 'https://filou337.github.io/portfolio/'
  }
};

// E-mail aux couleurs du portfolio (papier, encre, abricot, caramel, sauge, sable), en tableaux pour Gmail/Outlook.
function html_(t) {
  const strata = ['#F0BE86', '#C18845', '#5D7052', '#E3CD8B']
    .map(c => '<td style="height:6px;background:' + c + ';"></td>').join('');
  return ''
  + '<div style="background:#F1ECE1;padding:28px 12px;font-family:Helvetica,Arial,sans-serif;">'
  + '<table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="max-width:560px;margin:0 auto;background:#F9F6EF;border:1px solid #2A2620;">'
  + '<tr><td style="padding:0;"><table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr>' + strata + '</tr></table></td></tr>'
  + '<tr><td style="padding:28px 30px 8px;">'
  +   '<div style="font-family:Menlo,Consolas,monospace;font-size:22px;font-weight:700;color:#2A2620;">Philippe Roumbo</div>'
  +   '<div style="font-family:Menlo,Consolas,monospace;font-size:12px;letter-spacing:.08em;text-transform:uppercase;color:#6A645A;margin-top:6px;">Analytics Engineer · Databricks · Azure · Power BI</div>'
  + '</td></tr>'
  + '<tr><td style="padding:16px 30px 6px;font-size:15px;line-height:1.6;color:#2A2620;">'
  +   '<p style="margin:0 0 14px;">' + t.hello + '</p>'
  +   '<p style="margin:0 0 14px;">' + t.p1 + '</p>'
  +   '<p style="margin:0 0 14px;">' + t.p2 + '</p>'
  +   '<p style="margin:0 0 18px;">' + t.p3 + '</p>'
  +   '<p style="margin:0 0 22px;">' + t.bye + '<br><b>Philippe Roumbo</b></p>'
  +   '<a href="' + CONFIG.PORTFOLIO_URL + '" style="display:inline-block;background:#2A2620;color:#F9F6EF;text-decoration:none;font-weight:600;font-size:14px;padding:11px 20px;">' + t.cta + '</a>'
  + '</td></tr>'
  + '<tr><td style="padding:22px 30px 26px;font-size:13px;color:#6A645A;border-top:1px solid #D9D2C3;">'
  +   'Email : <a href="mailto:' + CONFIG.REPLY_TO + '" style="color:#5D7052;">' + CONFIG.REPLY_TO + '</a><br>'
  +   (PHONE ? t.phone + ' : ' + PHONE + '<br>' : '')
  +   'LinkedIn : <a href="' + CONFIG.LINKEDIN_URL + '" style="color:#5D7052;">in/philippe-roumbo</a>'
  + '</td></tr>'
  + '</table></div>';
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

/** À lancer une fois depuis l'éditeur : autorise le script et t'envoie les deux e-mails de test (FR et EN). */
function testEnvoi() {
  sendCv_(CONFIG.NOTIFY_TO, 'fr');
  sendCv_(CONFIG.NOTIFY_TO, 'en');
}
