/* OA | DMT - automatische handtekening voor Outlook.
   FUNCTIES: per collega een code (afgeleid van het e-mailadres) en de functie.
   Een nieuwe regel maak je met index.html. Wie hier niet in staat, krijgt een handtekening zonder functie. */
var FUNCTIES = {
  "0821650af7be45039b689735a1f349eab4a37ffcb4c48bb4a706a11edb83a95f": "Office Manager",
  "0f5ccee65e1dadca49c642bb1fcf7d78aa20289be1bdcba144a396f96ee38a5b": "Architect",
  "21f5ec326f26f3871e3d40364b523ddfab8ed70a94b5e1e430890229ff284dec": "Architect",
  "2fb17b237cd17e2272781de921413490b4d2eeefe2e33db57e5f82fb21a5d42b": "Architect",
  "381e9ff248065ddb7e97f122dffae1bc1b83ffda6b4255e2199e5dc42327b4c3": "Projectarchitect",
  "3bcc96eb8d2015ddc6b5b74161fbad6c6f53b5666442d4e266fa58f08dabf843": "Ingenieur-architect/ partner",
  "6670eeefebb52a01b6ba243cf3885960d2968af0bea69f3014f4c3cfe00890bb": "Projectarchitect",
  "66ff78d4fa18c0d42262dffdb03d496f851fd0facb943a0198ffade1bb01dc66": "Architect/ partner",
  "815248f5525509565af5e9eefc3b5590e87b98d8d01d4df1d9b1e405fdf87bc8": "Architect",
  "82557bc29032938be0a827c60cb48ebcab0a5401aedf7e25e7a7cd60fec2f2b8": "Architect",
  "96f769012b7b856c178534cd7a73734cf5f74f41b8d443fec593093d3d29085a": "Architect",
  "983fe1b53df3ac7a16ba163feafa003f8e635427befdf270cd0dd1e6a729aab4": "Architect",
  "a45ee3622a66b9c166f783ca76f4e5020de37fe7bdb887a2f3c7674a6791f7b3": "Projectarchitect",
  "a82241b0d05c027d2a7ccbb9202fabc0318b6932aa4cf8403e0737a0d4afda3f": "Architect",
  "a9f8dbed2e1b60e7cd75ddd4f111b7fc486413558670040ef8671cbe9deebd72": "BIM modeleur/ BIM co\u00f6rdinator",
  "ab2423aabaa6845d5fbe6a461fefe494517ea86680f4b787ee2141aa997f41c4": "Architect",
  "b902a37ab8cb321866d82e3b07b1d18bf206a75d25614ad9d02fa78f5b525349": "Architect",
  "c92807c4956f7a457dfaf369aa0a10d8473196e94d5d820318e5a4d6984caa0c": "Projectarchitect",
  "cb26aa1b84d3f6dc5eb423f12e89013838530275a4ef46ef2d72b656dd64be2f": "Architect/ partner",
  "d290eb4f6817dc67b0ba1b905a48468eb54ce2ba086b69365a6f9746d693f039": "Architect",
  "e1921af2cfe209c9df54cdf4fc61a6c3d578fea9d31ce1878410f807f22a86ed": "Architect/ partner",
  "e86161ec51f4c607f28ea8ff56bc2c221dfea389f7c95ff97c305e7cdfe2678b": "Architect",
  "e8af86f8576ee9ab7755384b27ff8657508377872b34216bb101dc84291239b5": "Projectarchitect",
  "f2ad4c30afc726add89ed40054ba392cc1882b73bf3a100747be6d283b1b4c14": "BIM modelleur/ IT beheerder"
};

var OADMT = (function () {
  var BOVEN = "<table role=\"presentation\" cellpadding=\"0\" cellspacing=\"0\" border=\"0\" style=\"border-collapse:collapse;font-family:Aptos,Calibri,Arial,sans-serif;color:#000000;text-align:left;\"><tr><td height=\"20\" style=\"height:20px;font-size:1px;line-height:20px;\">&nbsp;</td></tr><tr><td style=\"padding:0;font-family:Aptos,Calibri,Arial,sans-serif;font-size:12pt;line-height:19px;color:#000000;\">Met vriendelijke groeten,<br>{{displayName}}</td></tr><tr><td height=\"20\" style=\"height:20px;font-size:1px;line-height:20px;\">&nbsp;</td></tr>";
  var FUNCTIERIJ = "<tr><td style=\"padding:0;font-family:Aptos,Calibri,Arial,sans-serif;font-size:10pt;line-height:17px;color:#000000;\">{{jobTitle}} \u2013 Ontwerpatelier Peter Jannes | DMT architecten</td></tr><tr><td height=\"20\" style=\"height:20px;font-size:1px;line-height:20px;\">&nbsp;</td></tr>";
  var ONDER = "<tr><td style=\"padding:0;\"><table role=\"presentation\" cellpadding=\"0\" cellspacing=\"0\" border=\"0\" style=\"border-collapse:collapse;text-align:left;font-family:Arial,sans-serif;color:#000000;\"><tr><td width=\"90\" valign=\"top\" style=\"width:90px;padding:0 10px 0 7px;border-right:1pt solid #000000;vertical-align:top;\"><a href=\"https://www.ontwerpatelier.be/\" style=\"text-decoration:none;\"><img src=\"https://www.ontwerpatelier.be/dist/images/logo.png?v=2\" alt=\"OA\" width=\"84\" style=\"display:block;width:84px;height:auto;border:0;\"></a></td><td valign=\"top\" style=\"padding:2px 0 0 17px;vertical-align:top;\"><table role=\"presentation\" cellpadding=\"0\" cellspacing=\"0\" border=\"0\" style=\"border-collapse:collapse;text-align:left;font-family:Arial,sans-serif;color:#000000;\"><tr><td style=\"padding:0;font-size:9pt;line-height:15px;font-weight:bold;\">Ontwerpatelier Peter Jannes | DMT architecten bv</td></tr><tr><td height=\"20\" style=\"height:20px;font-size:1px;line-height:20px;\">&nbsp;</td></tr><tr><td style=\"padding:0;font-size:8pt;line-height:17px;\">Koning Boudewijnlaan 5 \u2013 2250 Olen<br>+32 14 26 67 39<br>Meirbrug 1 \u2013 2000 Antwerpen<br>+32 3 232 82 26</td></tr><tr><td height=\"9\" style=\"height:9px;font-size:1px;line-height:9px;\">&nbsp;</td></tr><tr><td style=\"padding:0;font-size:8pt;line-height:14px;\"><a href=\"https://www.ontwerpatelier.be/\" style=\"color:#000000;text-decoration:none;\"><span style=\"color:#000000;text-decoration:none;\">www.ontwerpatelier.be&nbsp;&#8599;</span></a></td></tr></table></td></tr></table></td></tr></table>";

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
  function maak(naam, f) {
    f = net(f);
    return BOVEN.replace('{{displayName}}', function () { return esc(net(naam)); }) +
      (f ? FUNCTIERIJ.replace('{{jobTitle}}', function () { return esc(f); }) : '') + ONDER;
  }
  return { code: code, functie: functie, maak: maak };
})();

function plaatsHandtekening(event) {
  function klaar() { event.completed(); }
  try {
    var p = Office.context.mailbox.userProfile;
    Office.context.mailbox.item.body.setSignatureAsync(
      OADMT.maak(p.displayName, OADMT.functie(p.emailAddress)),
      { coercionType: 'html' },
      function (r) {
        if (r.status === 'failed' && typeof console !== 'undefined') { console.error(r.error.message); }
        klaar();
      });
  } catch (e) {
    if (typeof console !== 'undefined') { console.error(e); }
    klaar();
  }
}

if (typeof Office !== 'undefined') {
  if (Office.onReady) { Office.onReady(); }
  Office.actions.associate('plaatsHandtekening', plaatsHandtekening);
}
