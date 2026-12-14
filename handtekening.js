/* OA | DMT - automatische handtekening voor Outlook.
   FUNCTIES: per collega een code (afgeleid van het e-mailadres) en de functie.
   Een nieuwe regel maak je met index.html. Wie hier niet in staat, krijgt een handtekening zonder functie. */
var FUNCTIES = {
  "0821650af7be45039b689735a1f349eab4a37ffcb4c48bb4a706a11edb83a95f": "Office Manager",
  "0f5ccee65e1dadca49c642bb1fcf7d78aa20289be1bdcba144a396f96ee38a5b": "Architect",
  "1853750cbf31000a4e2f29570a4c041b39dc84da3a95c1555c31771a05b8f821": "Architect | bestuurder",
  "1f638522a221de6e5b83ccf9b74b12e3315e48d034685ee86ba6ba5460dd54d1": "Architect",
  "21f5ec326f26f3871e3d40364b523ddfab8ed70a94b5e1e430890229ff284dec": "Architect",
  "2fb17b237cd17e2272781de921413490b4d2eeefe2e33db57e5f82fb21a5d42b": "Architect",
  "381e9ff248065ddb7e97f122dffae1bc1b83ffda6b4255e2199e5dc42327b4c3": "Projectarchitect",
  "3bcc96eb8d2015ddc6b5b74161fbad6c6f53b5666442d4e266fa58f08dabf843": "Ingenieur-architect | partner",
  "5924d7c2af50777031bd81e05f63428d37178a0b1fa9795a217feeae1e63483d": "Assistent office manager",
  "6670eeefebb52a01b6ba243cf3885960d2968af0bea69f3014f4c3cfe00890bb": "Projectarchitect",
  "66ff78d4fa18c0d42262dffdb03d496f851fd0facb943a0198ffade1bb01dc66": "Architect | partner",
  "7deb0c5abd59d638f758520334eb41c66a542113c5927ef0fddb2e02187da7f4": "Architect",
  "815248f5525509565af5e9eefc3b5590e87b98d8d01d4df1d9b1e405fdf87bc8": "Architect",
  "82557bc29032938be0a827c60cb48ebcab0a5401aedf7e25e7a7cd60fec2f2b8": "Architect",
  "96f769012b7b856c178534cd7a73734cf5f74f41b8d443fec593093d3d29085a": "Architect",
  "983fe1b53df3ac7a16ba163feafa003f8e635427befdf270cd0dd1e6a729aab4": "Architect",
  "a45ee3622a66b9c166f783ca76f4e5020de37fe7bdb887a2f3c7674a6791f7b3": "Projectarchitect",
  "a82241b0d05c027d2a7ccbb9202fabc0318b6932aa4cf8403e0737a0d4afda3f": "Architect",
  "a9f8dbed2e1b60e7cd75ddd4f111b7fc486413558670040ef8671cbe9deebd72": "BIM modelleur | BIM co\u00f6rdinator",
  "ab2423aabaa6845d5fbe6a461fefe494517ea86680f4b787ee2141aa997f41c4": "Architect | partner",
  "b902a37ab8cb321866d82e3b07b1d18bf206a75d25614ad9d02fa78f5b525349": "Architect",
  "c92807c4956f7a457dfaf369aa0a10d8473196e94d5d820318e5a4d6984caa0c": "Projectarchitect",
  "cb26aa1b84d3f6dc5eb423f12e89013838530275a4ef46ef2d72b656dd64be2f": "Architect | partner",
  "d290eb4f6817dc67b0ba1b905a48468eb54ce2ba086b69365a6f9746d693f039": "Architect",
  "e1921af2cfe209c9df54cdf4fc61a6c3d578fea9d31ce1878410f807f22a86ed": "Architect | partner",
  "e86161ec51f4c607f28ea8ff56bc2c221dfea389f7c95ff97c305e7cdfe2678b": "Architect",
  "e8af86f8576ee9ab7755384b27ff8657508377872b34216bb101dc84291239b5": "Projectarchitect",
  "ec3a8773b2bde2da11588b43a2ef1ea137ae9f4307b595d9ff60589f909304de": "Architect",
  "f2ad4c30afc726add89ed40054ba392cc1882b73bf3a100747be6d283b1b4c14": "BIM modelleur | IT-beheerder"
};

/* AFWIJKEND: informele handtekening voor bepaalde collega's (code zoals hierboven).
   Standaard krijgen zij de informele versie; met de knop "Handtekening" in een mail
   wisselen ze tussen informeel en formeel. Formeel = de gewone handtekening. */
/* TEST_LETTERTYPE: bij deze collega's zet de handtekening een startpunt in Arial 10 pt
   waar je begint te typen (experiment). */
var TEST_LETTERTYPE = {
  "f2ad4c30afc726add89ed40054ba392cc1882b73bf3a100747be6d283b1b4c14": true
};
var TEST_LABEL = "dit is een test (versie 6)";

var AFWIJKEND = {
  "1853750cbf31000a4e2f29570a4c041b39dc84da3a95c1555c31771a05b8f821": { "groet": "Groeten,", "naam": "Peter", "functie": false }
};

var OADMT = (function () {
  var BOVEN = "<table role=\"presentation\" cellpadding=\"0\" cellspacing=\"0\" border=\"0\" style=\"border-collapse:collapse;font-family:Arial,Helvetica,sans-serif;font-size:10pt;line-height:15px;color:#000000;text-align:left;\"><tr><td height=\"15\" style=\"height:15px;font-size:1px;line-height:15px;\">&nbsp;</td></tr><tr><td style=\"padding:0;font-family:Arial,Helvetica,sans-serif;font-size:10pt;line-height:15px;color:#000000;\">{{groet}}<br>{{displayName}}";
  var FUNCTIERIJ = " \u2013 {{jobTitle}}";
  var ONDER = "</td></tr><tr><td height=\"15\" style=\"height:15px;font-size:1px;line-height:15px;\">&nbsp;</td></tr><tr><td style=\"padding:0;\"><table role=\"presentation\" cellpadding=\"0\" cellspacing=\"0\" border=\"0\" style=\"border-collapse:collapse;font-family:Arial,Helvetica,sans-serif;font-size:10pt;line-height:15px;color:#000000;text-align:left;\"><tr><td valign=\"top\" style=\"padding:0 12px 0 0;border-right:1pt solid #808080;vertical-align:top;\"><a href=\"https://www.ontwerpatelier.be/\" style=\"color:#000000;text-decoration:none;\">{{logo}}</a></td><td valign=\"top\" style=\"padding:1px 0 0 17px;vertical-align:top;\"><table role=\"presentation\" cellpadding=\"0\" cellspacing=\"0\" border=\"0\" style=\"border-collapse:collapse;font-family:Arial,Helvetica,sans-serif;font-size:10pt;line-height:15px;color:#000000;text-align:left;\"><tr><td style=\"padding:0;font-family:Arial,Helvetica,sans-serif;font-size:10pt;line-height:15px;color:#000000;font-weight:bold;\">Ontwerpatelier Peter Jannes | DMT architecten bv</td></tr><tr><td height=\"15\" style=\"height:15px;font-size:1px;line-height:15px;\">&nbsp;</td></tr><tr><td style=\"padding:0;font-family:Arial,Helvetica,sans-serif;font-size:10pt;line-height:15px;color:#000000;\">Koning Boudewijnlaan 5 \u2013 2250 Olen<br><a href=\"tel:+3214266739\" style=\"color:#000000;text-decoration:none;\"><span style=\"color:#000000;text-decoration:none;\">+32&nbsp;14&nbsp;26&nbsp;67&nbsp;39</span></a><br>Meirbrug 1 \u2013 2000 Antwerpen<br><a href=\"tel:+3232328226\" style=\"color:#000000;text-decoration:none;\"><span style=\"color:#000000;text-decoration:none;\">+32&nbsp;3&nbsp;232&nbsp;82&nbsp;26</span></a></td></tr><tr><td height=\"8\" style=\"height:8px;font-size:1px;line-height:8px;\">&nbsp;</td></tr><tr><td style=\"padding:0;font-family:Arial,Helvetica,sans-serif;font-size:10pt;line-height:15px;color:#000000;\"><a href=\"https://www.ontwerpatelier.be/\" style=\"color:#000000;text-decoration:underline;\"><span style=\"color:#000000;text-decoration:underline;\">www.ontwerpatelier.be</span></a></td></tr></table></td></tr></table></td></tr></table>";
  var LOGO = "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";
  var LOGO_WEB = 'https://www.ontwerpatelier.be/dist/images/logo.png?v=2';

  function sha256(s) {
    var b = unescape(encodeURIComponent(s)), w = [], h = [], k = [], i, j, p = 2, c = 0, len = b.length;
    function rot(x, r) { return (x >>> r) | (x << (32 - r)); }
    function frac(x) { return ((x - Math.floor(x)) * 4294967296) | 0; }
    while (c < 64) {
      for (i = 2, j = true; i * i <= p; i++) { if (p % i === 0) { j = false; break; } }
      if (j) { if (c < 8) { h[c] = frac(Math.pow(p, 1 / 2)); } k[c++] = frac(Math.pow(p, 1 / 3)); }
      p++;
    }
    b += String.fromCharCode(128);
    while (b.length % 64 !== 56) { b += String.fromCharCode(0); }
    for (i = 0; i < b.length; i++) { w[i >> 2] = (w[i >> 2] || 0) | (b.charCodeAt(i) << (24 - (i % 4) * 8)); }
    w.push(0); w.push(len * 8);
    for (j = 0; j < w.length; j += 16) {
      var x = w.slice(j, j + 16), v = h.slice(0);
      for (i = 0; i < 64; i++) {
        if (i >= 16) {
          var a = x[i - 15], e = x[i - 2];
          x[i] = (x[i - 16] + (rot(a, 7) ^ rot(a, 18) ^ (a >>> 3)) + x[i - 7] + (rot(e, 17) ^ rot(e, 19) ^ (e >>> 10))) | 0;
        }
        var t1 = (v[7] + (rot(v[4], 6) ^ rot(v[4], 11) ^ rot(v[4], 25)) + ((v[4] & v[5]) ^ (~v[4] & v[6])) + k[i] + x[i]) | 0;
        var t2 = ((rot(v[0], 2) ^ rot(v[0], 13) ^ rot(v[0], 22)) + ((v[0] & v[1]) ^ (v[0] & v[2]) ^ (v[1] & v[2]))) | 0;
        v = [(t1 + t2) | 0, v[0], v[1], v[2], (v[3] + t1) | 0, v[4], v[5], v[6]];
      }
      for (i = 0; i < 8; i++) { h[i] = (h[i] + v[i]) | 0; }
    }
    var out = '';
    for (i = 0; i < 8; i++) { out += ('00000000' + (h[i] >>> 0).toString(16)).slice(-8); }
    return out;
  }
  function esc(s) { return s.replace(/[&<>"']/g, function (c) { return '&#' + c.charCodeAt(0) + ';'; }); }
  function net(s) { return String(s || '').replace(/\s+/g, ' ').replace(/^ | $/g, ''); }
  function code(mail) { return sha256('oa-dmt:' + net(mail).toLowerCase()); }
  function functie(mail) { var c = code(mail); return FUNCTIES.hasOwnProperty(c) ? FUNCTIES[c] : ''; }
  function img(src) {
    return '<img src="' + src + '" alt="OA" ' + (src === LOGO_WEB
      ? 'width="84" style="display:block;width:84px;height:auto;margin:0 4px;border:0;">'
      : 'width="92" height="55" style="display:block;width:92px;height:55px;border:0;">');
  }
  function groet(g) { return net(g) || 'Met vriendelijke groeten,'; }
  function tekst(naam, f, g) {
    f = net(f);
    return '\n' + groet(g) + '\n' + net(naam) + (f ? ' \u2013 ' + f : '') + '\n\n' +
      'Ontwerpatelier Peter Jannes | DMT architecten bv\n\nKoning Boudewijnlaan 5 \u2013 2250 Olen\n+32 14 26 67 39\n' +
      'Meirbrug 1 \u2013 2000 Antwerpen\n+32 3 232 82 26\n\nwww.ontwerpatelier.be';
  }
  function maak(naam, f, src, g) {
    f = net(f);
    return BOVEN.replace('{{groet}}', function () { return esc(groet(g)); }).replace('{{displayName}}', function () { return esc(net(naam)); }) +
      (f ? FUNCTIERIJ.replace('{{jobTitle}}', function () { return esc(f); }) : '') +
      ONDER.replace('{{logo}}', function () { return img(src || 'data:image/png;base64,' + LOGO); });
  }
  // Zet in het stuk waar je typt (boven handtekening of geciteerde mail) elk blok en elke span op Arial 10 pt
  function typregelArial(html) {
    var start = 0, b = /<body[^>]*>/i.exec(html);
    if (b) { start = b.index + b[0].length; }
    var eind = html.search(/<\/body>/i); if (eind < start) { eind = html.length; }
    var grens = eind;
    [/<div[^>]*id\s*=\s*["']?(Signature|appendonsend|divRplyFwdMsg)/i, /<hr\b/i, /<table[^>]*role\s*=\s*["']?presentation/i,
     /<blockquote\b/i].forEach(function (re) {
      var m = re.exec(html.slice(start)); if (m && start + m.index < grens) { grens = start + m.index; }
    });
    var kop = html.slice(0, start), boven = html.slice(start, grens), rest = html.slice(grens);
    var FAM = 'font-family:Arial,Helvetica,sans-serif', GR = 'font-size:10pt';
    var gevonden = false;
    boven = boven.replace(/<(div|p|span)\b([^>]*)>/gi, function (tag, naam, attr) {
      gevonden = true;
      var st = /\sstyle\s*=\s*("([^"]*)"|'([^']*)')/i.exec(attr);
      if (!st) { return '<' + naam + attr + ' style="' + FAM + ';' + GR + ';">'; }
      var oud = st[2] !== undefined ? st[2] : st[3];
      var stijl = oud.replace(/font-family\s*:[^;]*;?/gi, '').replace(/font-size\s*:[^;]*;?/gi, '');
      stijl = FAM + ';' + GR + ';' + stijl;
      return '<' + naam + attr.replace(st[0], ' style="' + stijl.replace(/"/g, "'") + '"') + '>';
    });
    if (!gevonden) { boven = '<div style="' + FAM + ';' + GR + ';"><br></div>' + boven; }
    return kop + boven + rest;
  }
  function testLettertype(mail) { return TEST_LETTERTYPE.hasOwnProperty(code(mail)); }
  function afwijkend(mail) { var c = code(mail); return AFWIJKEND.hasOwnProperty(c) ? AFWIJKEND[c] : {}; }
  return { code: code, functie: functie, afwijkend: afwijkend, testLettertype: testLettertype, typregelArial: typregelArial, maak: maak, tekst: tekst, LOGO: LOGO, LOGO_WEB: LOGO_WEB };
})();

var GEHEUGEN = {};

function plaatsHandtekening(event) {
  function klaar() { event.completed(); }
  function mislukt(e) { if (typeof console !== 'undefined') { console.error(e); } klaar(); }
  try {
    var item = Office.context.mailbox.item, p = Office.context.mailbox.userProfile;
    var a = OADMT.afwijkend(p.emailAddress);
    // Nieuwe mail of antwoord: Outlook geeft een gebeurtenistype mee. Alleen zonder type is het een klik op de knop.
    var nieuweMail = !!(event && typeof event.type === 'string' && event.type.length);

    // Per mail iets onthouden (met reserve in het geheugen)
    var lees = function (sleutel, cb) {
      try {
        if (item.sessionData) {
          item.sessionData.getAsync(sleutel, function (r) { cb(r.status === 'succeeded' ? r.value : GEHEUGEN[sleutel]); });
          return;
        }
      } catch (e) {}
      cb(GEHEUGEN[sleutel]);
    };
    var bewaar = function (sleutel, waarde, cb) {
      GEHEUGEN[sleutel] = waarde;
      try {
        if (item.sessionData) { item.sessionData.setAsync(sleutel, waarde, function () { cb(); }); return; }
      } catch (e) {}
      cb();
    };

    // Experiment: opmaakregel die getypte tekst (Outlook markeert die met elementToProof) in Arial 10 pt toont
    var stijlregel = function () {
      return '';
    };

    var zetHandtekening = function (informeel) {
      var naam = p.displayName, f = OADMT.functie(p.emailAddress), g;
      if (informeel) { naam = a.naam || naam; g = a.groet; if (a.functie === false) { f = ''; } }
      if (TEST_LABEL && OADMT.testLettertype(p.emailAddress) && !g) { g = 'Met vriendelijke groeten, ' + TEST_LABEL; }
      var zet = function (inhoud, soort) {
        item.body.setSignatureAsync(inhoud, { coercionType: soort }, function (r) {
          if (r.status === 'failed') { mislukt(r.error.message); } else { klaar(); }
        });
      };
      zetLettertype(function () { item.body.getTypeAsync(function (t) {
        try {
          // Mail zonder opmaak: handtekening als gewone tekst
          if (t.status !== 'failed' && t.value === 'text') { zet(OADMT.tekst(naam, f, g), 'text'); return; }
          // Logo in de mail zelf; lukt dat niet, dan het logo van de website
          if (!item.addFileAttachmentFromBase64Async) { zet(stijlregel() + OADMT.maak(naam, f, OADMT.LOGO_WEB, g), 'html'); return; }
          var bestand = 'oa-logo-' + new Date().getTime().toString(36) + '.png';
          item.addFileAttachmentFromBase64Async(OADMT.LOGO, bestand, { isInline: true }, function (r) {
            zet(stijlregel() + OADMT.maak(naam, f, r.status === 'failed' ? OADMT.LOGO_WEB : 'cid:' + bestand, g), 'html');
          });
        } catch (e) { mislukt(e); }
      }); });
    };

    // Experiment: vóór logo en handtekening de lege typregel(s) op Arial 10 pt zetten, een keer per mail.
    // Alleen als er nog geen afbeeldingen in de mail staan: die zouden bij het terugzetten breken.
    var zetLettertype = function (verder) {
      if (!OADMT.testLettertype(p.emailAddress)) { verder(); return; }
      lees('oadmtLettertype', function (al) {
        if (al) { verder(); return; }
        bewaar('oadmtLettertype', 'ja', function () {
          try {
            item.body.getAsync('html', function (r) {
              try {
                if (r.status === 'failed' || !r.value || /<img\b/i.test(r.value)) { verder(); return; }
                var nieuw = OADMT.typregelArial(r.value);
                if (!nieuw || nieuw === r.value) { verder(); return; }
                item.body.setAsync(nieuw, { coercionType: 'html' }, function () { verder(); });
              } catch (e) { verder(); }
            });
          } catch (e) { verder(); }
        });
      });
    };

    // Gewone handtekening voor wie geen informele versie heeft
    if (!a.groet) { zetHandtekening(false); return; }
    // Informeel bij een nieuwe mail; de knop wisselt tussen informeel en formeel
    if (nieuweMail) { bewaar('oadmtStijl', 'informeel', function () { zetHandtekening(true); }); return; }
    // Nog niets onthouden voor deze mail? Dan is dit de eerste keer: informeel.
    // Wel iets onthouden? Dan is het een klik op de knop: wisselen.
    lees('oadmtStijl', function (huidig) {
      var nieuw = !huidig ? 'informeel' : (huidig === 'formeel' ? 'informeel' : 'formeel');
      bewaar('oadmtStijl', nieuw, function () { zetHandtekening(nieuw === 'informeel'); });
    });
  } catch (e) { mislukt(e); }
}

if (typeof Office !== 'undefined') {
  if (Office.onReady) { Office.onReady(); }
  Office.actions.associate('plaatsHandtekening', plaatsHandtekening);
}
