// Doeltaal van deze app. DOEL (uit doel.js) is de taal die je leert: "de", "fr", "en" of "nl".
// De app-talen zijn de vier andere talen (dus mét Spaans, zonder de doeltaal zelf).
// De inhoud is oorspronkelijk voor Spaans geschreven: overal waar "Spaans" als te leren taal genoemd wordt,
// zet taalNaam() de naam van de doeltaal neer.
var DOELTAAL = (function () {
  var T = (typeof DOEL !== "undefined") ? DOEL : "es";
  var ALL = ["nl", "en", "de", "fr", "es"];
  var CFG = {
    es: { app: "SpeechPartner.Spanish", bcp: "es-ES", whisper: "spanish", def: "nl" },
    de: { app: "Speech Partner.German", bcp: "de-DE", whisper: "german", def: "nl" },
    fr: { app: "Speech Partner.French", bcp: "fr-FR", whisper: "french", def: "nl" },
    en: { app: "Speech Partner.English", bcp: "en-GB", whisper: "english", def: "nl" },
    nl: { app: "Speech Partner.Dutch", bcp: "nl-NL", whisper: "dutch", def: "en" }
  };
  // Naam van elke taal, in elke taal
  var NAMES = {
    nl: { es: "Spaans", de: "Duits", fr: "Frans", en: "Engels", nl: "Nederlands" },
    en: { es: "Spanish", de: "German", fr: "French", en: "English", nl: "Dutch" },
    de: { es: "Spanisch", de: "Deutsch", fr: "Französisch", en: "Englisch", nl: "Niederländisch" },
    fr: { es: "espagnol", de: "allemand", fr: "français", en: "anglais", nl: "néerlandais" },
    es: { es: "español", de: "alemán", fr: "francés", en: "inglés", nl: "neerlandés" }
  };
  // Zet in een tekst (geschreven in taal tl) de naam van het Spaans om in de naam van de doeltaal
  function taalNaam(tl, s) {
    if (typeof s !== "string" || s.indexOf("\u27e6") < 0) return naamOm(tl, s);
    // ⟦…⟧ = naam die echt Spaans bedoelt (bijvoorbeeld in een vergelijking): niet omzetten, haakjes weghalen
    var keep = [];
    var t = s.replace(/\u27e6([^\u27e7]*)\u27e7/g, function (_, x) { keep.push(x); return "\u0001" + (keep.length - 1) + "\u0001"; });
    return naamOm(tl, t).replace(/\u0001(\d+)\u0001/g, function (_, i) { return keep[+i]; });
  }
  function naamOm(tl, s) {
    if (T === "es" || typeof s !== "string" || !s) return s;
    s = s.replace(/Partner\.Spanish/g, CFG[T].app.replace("Speech ", ""));
    var n = NAMES[tl][T];
    if (tl === "nl") return s.replace(/Spaans/g, n);
    if (tl === "en") return s.replace(/Spanish/g, n);
    if (tl === "de") return s.replace(/Spanisch/g, n).replace(/spanisch/g, n.charAt(0).toLowerCase() + n.slice(1));
    if (tl === "es") return s.replace(/español/g, n);
    if (tl === "fr") {
      var vow = /^[aeiouhéè]/.test(n);
      return s.replace(/l'espagnol/g, vow ? "l'" + n : "le " + n).replace(/d'espagnol/g, vow ? "d'" + n : "de " + n)
        .replace(/espagnoles/g, n + "es").replace(/espagnole/g, n + "e")
        .replace(/espagnols/g, /s$/.test(n) ? n : n + "s").replace(/espagnol/g, n);
    }
    return s;
  }
  // Teksten die in de apps voor andere talen anders luiden (sleutel: de oorspronkelijke Nederlandse tekst): [nl, en, de, fr]
  var OVERRIDE = {
    "Mijn geslacht: man (Estoy cansado) of vrouw (Estoy cansada). Zo krijgen zinnen over jezelf de juiste Spaanse vorm, bij het vertalen en in de vaste zinnen.":
      ["Mijn geslacht: man of vrouw. Zo krijgen zinnen over jezelf de juiste vorm, bij het vertalen en in de vaste zinnen.", "My gender: male or female. This gives sentences about yourself the right form, in translations and in the ready-made sentences.", "Mein Geschlecht: männlich oder weiblich. So bekommen Sätze über dich die richtige Form, beim Übersetzen und in den fertigen Sätzen.", "Mon genre : masculin ou féminin. Ainsi, les phrases sur toi ont la bonne forme, dans les traductions et dans les phrases toutes faites."],
    "Taal: via het logo of het tandwiel (Nederlands, Engels, Duits, Frans).":
      ["Taal: via het logo of het tandwiel.", "Language: via the logo or the gear icon.", "Sprache: über das Logo oder das Zahnrad.", "Langue : via le logo ou la roue crantée."],
    "Na het opnemen vergelijkt de app de klanken met het voorbeeld. Je ziet per woord ✓ of ✗, welke klank afweek (bijvoorbeeld een enkele r waar een getrilde rr hoort) en een tip.":
      ["Na het opnemen vergelijkt de app wat hij verstond met het voorbeeld.", "After recording, the app compares what it understood with the example.", "Nach der Aufnahme vergleicht die App das Verstandene mit dem Beispiel.", "Après l'enregistrement, l'application compare ce qu'elle a compris avec l'exemple."],
    "Na het opnemen zie je per woord en per klank wat afweek van het voorbeeld, met een tip.":
      ["Na het opnemen krijgt elk woord een kleur: groen is goed, oranje is bijna, rood is nog niet.", "After recording, every word gets a colour: green is good, orange is almost, red is not yet.", "Nach der Aufnahme bekommt jedes Wort eine Farbe: Grün ist gut, Orange ist fast, Rot ist noch nicht.", "Après l'enregistrement, chaque mot prend une couleur : vert, c'est bien, orange, c'est presque, rouge, ce n'est pas encore ça."],
    "Een gratis hulpmiddel om Spaans te spreken, ook als je de taal nog niet goed kent. Je vindt er kant-en-klare zinnen, uitleg over de grammatica en een gesprekstrainer. De app werkt op je telefoon, zonder account en zonder server.":
      ["Een gratis hulpmiddel om Spaans te spreken, ook als je de taal nog niet goed kent. Je vindt er kant-en-klare zinnen en een gesprekstrainer. De app werkt op je telefoon, zonder account en zonder server.",
       "A free tool to speak Spanish, even if you don't know the language well yet. It has ready-made sentences and a conversation trainer. The app runs on your phone, without an account and without a server.",
       "Ein kostenloses Hilfsmittel, um Spanisch zu sprechen, auch wenn du die Sprache noch nicht gut kennst. Es gibt fertige Sätze und einen Gesprächstrainer. Die App läuft auf deinem Telefon, ohne Konto und ohne Server.",
       "Un outil gratuit pour parler espagnol, même si tu ne le maîtrises pas encore. Il contient des phrases toutes prêtes et un entraîneur de conversation. L'application fonctionne sur ton téléphone, sans compte et sans serveur."],
    "Oefenen met kaarten, een quiz en grammatica.":
      ["Oefenen met kaarten en een quiz.", "Practise with flashcards and a quiz.", "Üben mit Karteikarten und einem Quiz.", "S'entraîner avec des cartes et un quiz."],
    "Nog geen gesprek. Tik op de microfoon en zeg bijvoorbeeld ¿Qué tal?": null
  };
  // Uitlegregels en onderdelen die vervallen (over Zin bouwen, Regels en grammatica)
  var DROP = [];
  var ui = ALL.filter(function (l) { return l !== T; });
  if (T === "es") ui = ["nl", "en", "de", "fr"];
  function vervalt(o) { return T !== "es" && o && DROP.indexOf(o.k) >= 0; }
  return { code: T, cfg: CFG[T], ui: ui, all: ALL, names: NAMES, taalNaam: taalNaam, flip: {}, override: T === "es" ? {} : OVERRIDE, vervalt: vervalt };
})();
