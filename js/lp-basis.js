// Stap 0 "Eerst de basis" per gespreksonderwerp (Leren), voor de app in het Duits. Gemaakt met
// tests/indeling/basis/patch-basis-talen.py uit talen/de.txt. Zelfde opbouw als in de Spaanse app:
// LP_BASIS_W = stukje -> betekenis; LP_BASIS = per onderwerp de regels (nummers in RULES) en de zinnen.
var LP_BASIS_W = {
"Hallo!": {
"nl": "hallo",
"en": "hello",
"de": "hallo",
"fr": "salut",
"es": "hola"
},
"Ich": {
"nl": "ik",
"en": "I",
"de": "ik",
"fr": "je",
"es": "yo"
},
"bin": {
"nl": "ben (van sein: wie of wat je bent)",
"en": "am (from sein: who or what you are)",
"de": "ben (van sein: wie of wat je bent)",
"fr": "suis (de sein : qui ou ce que tu es)",
"es": "soy (de sein: quién o qué eres)"
},
"heiße": {
"nl": "heet (van heißen)",
"en": "am called (from heißen)",
"de": "heet (van heißen)",
"fr": "m'appelle (de heißen)",
"es": "me llamo (de heißen)"
},
"Wie": {
"nl": "hoe",
"en": "how",
"de": "hoe",
"fr": "comment",
"es": "cómo"
},
"heißt du?": {
"nl": "heet jij (du = jij, informeel)",
"en": "are you called (du = informal you)",
"de": "heet jij (du = jij, informeel)",
"fr": "tu t'appelles (du = tu)",
"es": "te llamas (du = tú)"
},
"komme": {
"nl": "kom (van kommen)",
"en": "come (from kommen)",
"de": "kom (van kommen)",
"fr": "viens (de kommen)",
"es": "vengo (de kommen)"
},
"aus": {
"nl": "uit",
"en": "from",
"de": "uit",
"fr": "de (origine)",
"es": "de (origen)"
},
"den Niederlanden": {
"nl": "Nederland (na aus: den … -n)",
"en": "the Netherlands (after aus: den … -n)",
"de": "Nederland (na aus: den … -n)",
"fr": "les Pays-Bas (après aus : den … -n)",
"es": "los Países Bajos (después de aus: den … -n)"
},
"Freut mich": {
"nl": "aangenaam (letterlijk: het verheugt mij)",
"en": "nice to meet you (literally: it pleases me)",
"de": "aangenaam (letterlijk: het verheugt mij)",
"fr": "enchanté(e) (littéralement : ça me réjouit)",
"es": "mucho gusto (literalmente: me alegra)"
},
"Eine": {
"nl": "een (bij een vrouwelijk woord: die)",
"en": "a (with a feminine word: die)",
"de": "een (bij een vrouwelijk woord: die)",
"fr": "une (avec un mot féminin : die)",
"es": "una (con una palabra femenina: die)"
},
"eine": {
"nl": "een (bij een vrouwelijk woord)",
"en": "a (with a feminine word)",
"de": "een (bij een vrouwelijk woord)",
"fr": "une (avec un mot féminin)",
"es": "una (con una palabra femenina)"
},
"Fahrkarte,": {
"nl": "kaartje (die Fahrkarte)",
"en": "ticket (die Fahrkarte)",
"de": "kaartje (die Fahrkarte)",
"fr": "billet (die Fahrkarte)",
"es": "billete (die Fahrkarte)"
},
"bitte": {
"nl": "alstublieft, graag",
"en": "please",
"de": "alstublieft, graag",
"fr": "s'il vous plaît",
"es": "por favor"
},
"Hin und zurück": {
"nl": "heen en terug, retour",
"en": "there and back, return",
"de": "heen en terug, retour",
"fr": "aller-retour",
"es": "ida y vuelta"
},
"Wann": {
"nl": "wanneer, hoe laat",
"en": "when, what time",
"de": "wanneer, hoe laat",
"fr": "quand, à quelle heure",
"es": "cuándo, a qué hora"
},
"fährt": {
"nl": "rijdt (van fahren)",
"en": "goes (from fahren)",
"de": "rijdt (van fahren)",
"fr": "roule, part (de fahren)",
"es": "sale, va (de fahren)"
},
"der Zug": {
"nl": "de trein",
"en": "the train",
"de": "de trein",
"fr": "le train",
"es": "el tren"
},
"ab?": {
"nl": "weg: abfahren = vertrekken (ab staat achteraan)",
"en": "off: abfahren = to leave (ab goes at the end)",
"de": "weg: abfahren = vertrekken (ab staat achteraan)",
"fr": "ab : abfahren = partir (ab va à la fin)",
"es": "ab: abfahren = salir (ab va al final)"
},
"Vielen Dank": {
"nl": "heel erg bedankt",
"en": "thank you very much",
"de": "heel erg bedankt",
"fr": "merci beaucoup",
"es": "muchas gracias"
},
"Entschuldigung,": {
"nl": "pardon, sorry",
"en": "excuse me",
"de": "pardon, sorry",
"fr": "pardon, excusez-moi",
"es": "perdone, disculpe"
},
"wo ist": {
"nl": "waar is",
"en": "where is",
"de": "waar is",
"fr": "où est",
"es": "dónde está"
},
"das Museum?": {
"nl": "het museum (das: onzijdig)",
"en": "the museum (das: neuter)",
"de": "het museum (das: onzijdig)",
"fr": "le musée (das : neutre)",
"es": "el museo (das: neutro)"
},
"Immer geradeaus": {
"nl": "steeds rechtdoor",
"en": "straight on",
"de": "steeds rechtdoor",
"fr": "tout droit",
"es": "todo recto"
},
"Nach links": {
"nl": "naar links",
"en": "to the left",
"de": "naar links",
"fr": "à gauche",
"es": "a la izquierda"
},
"oder": {
"nl": "of",
"en": "or",
"de": "of",
"fr": "ou",
"es": "o"
},
"nach rechts": {
"nl": "naar rechts",
"en": "to the right",
"de": "naar rechts",
"fr": "à droite",
"es": "a la derecha"
},
"Ist es weit?": {
"nl": "is het ver? (vraag: werkwoord vooraan)",
"en": "is it far? (question: verb first)",
"de": "is het ver? (vraag: werkwoord vooraan)",
"fr": "c'est loin ? (question : verbe en premier)",
"es": "¿está lejos? (pregunta: verbo primero)"
},
"Zum Hotel,": {
"nl": "naar het hotel (zum = zu dem)",
"en": "to the hotel (zum = zu dem)",
"de": "naar het hotel (zum = zu dem)",
"fr": "à l'hôtel (zum = zu dem)",
"es": "al hotel (zum = zu dem)"
},
"habe": {
"nl": "heb (van haben)",
"en": "have (from haben)",
"de": "heb (van haben)",
"fr": "ai (de haben)",
"es": "tengo (de haben)"
},
"keine Eile": {
"nl": "geen haast (kein bij een zelfstandig naamwoord)",
"en": "no hurry (kein with a noun)",
"de": "geen haast (kein bij een zelfstandig naamwoord)",
"fr": "pas pressé (kein avec un nom)",
"es": "ninguna prisa (kein con un sustantivo)"
},
"Was macht das?": {
"nl": "hoeveel is het? (letterlijk: wat maakt dat?)",
"en": "how much is it? (literally: what does that make?)",
"de": "hoeveel is het? (letterlijk: wat maakt dat?)",
"fr": "c'est combien ? (littéralement : ça fait quoi ?)",
"es": "¿cuánto es? (literalmente: ¿qué hace eso?)"
},
"Danke.": {
"nl": "dank je, dank u",
"en": "thanks",
"de": "dank je, dank u",
"fr": "merci",
"es": "gracias"
},
"Danke": {
"nl": "dank je, dank u",
"en": "thanks",
"de": "dank je, dank u",
"fr": "merci",
"es": "gracias"
},
"Tschüss!": {
"nl": "doei, dag",
"en": "bye",
"de": "doei, dag",
"fr": "salut, au revoir",
"es": "adiós, chao"
},
"Einen": {
"nl": "een (mannelijk, na een werkwoord: einen)",
"en": "a (masculine object: einen)",
"de": "een (mannelijk, na een werkwoord: einen)",
"fr": "un (masculin complément : einen)",
"es": "un (masculino como complemento: einen)"
},
"einen": {
"nl": "een (mannelijk, na een werkwoord: einen)",
"en": "a (masculine object: einen)",
"de": "een (mannelijk, na een werkwoord: einen)",
"fr": "un (masculin complément : einen)",
"es": "un (masculino como complemento: einen)"
},
"Kaffee,": {
"nl": "koffie (der Kaffee)",
"en": "coffee (der Kaffee)",
"de": "koffie (der Kaffee)",
"fr": "café (der Kaffee)",
"es": "café (der Kaffee)"
},
"Mit Milch": {
"nl": "met melk",
"en": "with milk",
"de": "met melk",
"fr": "avec du lait",
"es": "con leche"
},
"Zum Mitnehmen": {
"nl": "om mee te nemen",
"en": "to take away",
"de": "om mee te nemen",
"fr": "à emporter",
"es": "para llevar"
},
"Für hier": {
"nl": "voor hier",
"en": "for here",
"de": "voor hier",
"fr": "sur place",
"es": "para tomar aquí"
},
"Tisch": {
"nl": "tafel (der Tisch)",
"en": "table (der Tisch)",
"de": "tafel (der Tisch)",
"fr": "table (der Tisch)",
"es": "mesa (der Tisch)"
},
"für zwei,": {
"nl": "voor twee",
"en": "for two",
"de": "voor twee",
"fr": "pour deux",
"es": "para dos"
},
"möchte": {
"nl": "wil graag (beleefd)",
"en": "would like (polite)",
"de": "wil graag (beleefd)",
"fr": "voudrais (poli)",
"es": "quisiera (cortés)"
},
"Wasser": {
"nl": "water (das Wasser)",
"en": "water (das Wasser)",
"de": "water (das Wasser)",
"fr": "eau (das Wasser)",
"es": "agua (das Wasser)"
},
"Das ist": {
"nl": "dat is",
"en": "that is",
"de": "dat is",
"fr": "c'est",
"es": "eso es"
},
"lecker!": {
"nl": "lekker",
"en": "tasty",
"de": "lekker",
"fr": "bon, délicieux",
"es": "rico, delicioso"
},
"Die Rechnung,": {
"nl": "de rekening (die Rechnung)",
"en": "the bill (die Rechnung)",
"de": "de rekening (die Rechnung)",
"fr": "l'addition (die Rechnung)",
"es": "la cuenta (die Rechnung)"
},
"Was": {
"nl": "wat",
"en": "what",
"de": "wat",
"fr": "quoi, que",
"es": "qué"
},
"kostet": {
"nl": "kost (van kosten)",
"en": "costs (from kosten)",
"de": "kost (van kosten)",
"fr": "coûte (de kosten)",
"es": "cuesta (de kosten)"
},
"das?": {
"nl": "dat",
"en": "that",
"de": "dat",
"fr": "ça",
"es": "eso"
},
"Mit Karte,": {
"nl": "met de (bank)kaart",
"en": "by card",
"de": "met de (bank)kaart",
"fr": "par carte",
"es": "con tarjeta"
},
"Bar": {
"nl": "contant",
"en": "in cash",
"de": "contant",
"fr": "en espèces",
"es": "en efectivo"
},
"Tüte,": {
"nl": "tasje (die Tüte)",
"en": "bag (die Tüte)",
"de": "tasje (die Tüte)",
"fr": "sac (die Tüte)",
"es": "bolsa (die Tüte)"
},
"Guten Tag": {
"nl": "goedendag",
"en": "good day, hello",
"de": "goedendag",
"fr": "bonjour",
"es": "buenos días"
},
"Reservierung": {
"nl": "reservering (die Reservierung)",
"en": "booking (die Reservierung)",
"de": "reservering (die Reservierung)",
"fr": "réservation (die Reservierung)",
"es": "reserva (die Reservierung)"
},
"Hier ist": {
"nl": "hier is",
"en": "here is",
"de": "hier is",
"fr": "voici",
"es": "aquí está"
},
"mein Pass": {
"nl": "mijn paspoort (der Pass)",
"en": "my passport (der Pass)",
"de": "mijn paspoort (der Pass)",
"fr": "mon passeport (der Pass)",
"es": "mi pasaporte (der Pass)"
},
"Gibt es": {
"nl": "is er, zijn er (letterlijk: geeft het)",
"en": "is there (literally: does it give)",
"de": "is er, zijn er (letterlijk: geeft het)",
"fr": "il y a (littéralement : ça donne)",
"es": "hay (literalmente: da)"
},
"WLAN?": {
"nl": "wifi (das WLAN)",
"en": "wifi (das WLAN)",
"de": "wifi (das WLAN)",
"fr": "wifi (das WLAN)",
"es": "wifi (das WLAN)"
},
"Was fehlt Ihnen?": {
"nl": "wat scheelt u? (Ihnen = u, beleefd)",
"en": "what's wrong with you? (Ihnen = polite you)",
"de": "wat scheelt u? (Ihnen = u, beleefd)",
"fr": "qu'est-ce que vous avez ? (Ihnen = vous)",
"es": "¿qué le pasa? (Ihnen = usted)"
},
"fühle mich": {
"nl": "voel me (van sich fühlen)",
"en": "feel (from sich fühlen)",
"de": "voel me (van sich fühlen)",
"fr": "me sens (de sich fühlen)",
"es": "me siento (de sich fühlen)"
},
"nicht gut": {
"nl": "niet goed",
"en": "not well",
"de": "niet goed",
"fr": "pas bien",
"es": "no bien"
},
"Mir tut": {
"nl": "mij doet (pijn)",
"en": "hurts me",
"de": "mij doet (pijn)",
"fr": "me fait (mal)",
"es": "me duele"
},
"der Kopf": {
"nl": "het hoofd",
"en": "the head",
"de": "het hoofd",
"fr": "la tête",
"es": "la cabeza"
},
"weh": {
"nl": "pijn (wehtun = pijn doen; weh staat achteraan)",
"en": "hurt (wehtun = to hurt; weh goes at the end)",
"de": "pijn (wehtun = pijn doen; weh staat achteraan)",
"fr": "mal (wehtun = faire mal ; weh va à la fin)",
"es": "dolor (wehtun = doler; weh va al final)"
},
"Fieber": {
"nl": "koorts (das Fieber)",
"en": "fever (das Fieber)",
"de": "koorts (das Fieber)",
"fr": "fièvre (das Fieber)",
"es": "fiebre (das Fieber)"
},
"hätte gern": {
"nl": "zou graag hebben (beleefd)",
"en": "would like (polite)",
"de": "zou graag hebben (beleefd)",
"fr": "voudrais (poli)",
"es": "quisiera (cortés)"
},
"Termin": {
"nl": "afspraak (der Termin)",
"en": "appointment (der Termin)",
"de": "afspraak (der Termin)",
"fr": "rendez-vous (der Termin)",
"es": "cita (der Termin)"
},
"Haben Sie": {
"nl": "heeft u (Sie = u, beleefd)",
"en": "do you have (Sie = polite you)",
"de": "heeft u (Sie = u, beleefd)",
"fr": "avez-vous (Sie = vous)",
"es": "tiene usted (Sie = usted)"
},
"am Montag": {
"nl": "op maandag (am = an dem)",
"en": "on Monday (am = an dem)",
"de": "op maandag (am = an dem)",
"fr": "lundi (am = an dem)",
"es": "el lunes (am = an dem)"
},
"Am Montag": {
"nl": "op maandag",
"en": "on Monday",
"de": "op maandag",
"fr": "lundi",
"es": "el lunes"
},
"Zeit?": {
"nl": "tijd (die Zeit)",
"en": "time (die Zeit)",
"de": "tijd (die Zeit)",
"fr": "temps (die Zeit)",
"es": "tiempo (die Zeit)"
},
"kann ich": {
"nl": "kan ik (werkwoord op plek 2)",
"en": "can I (verb in second place)",
"de": "kan ik (werkwoord op plek 2)",
"fr": "je peux (verbe en 2e position)",
"es": "puedo (verbo en 2.º lugar)"
},
"nicht": {
"nl": "niet",
"en": "not",
"de": "niet",
"fr": "pas",
"es": "no"
},
"Am Vormittag": {
"nl": "'s ochtends",
"en": "in the morning",
"de": "'s ochtends",
"fr": "le matin",
"es": "por la mañana"
},
"öffnen Sie?": {
"nl": "gaat u open (öffnen = openen)",
"en": "do you open (öffnen = to open)",
"de": "gaat u open (öffnen = openen)",
"fr": "vous ouvrez (öffnen = ouvrir)",
"es": "abren (öffnen = abrir)"
},
"schließen Sie?": {
"nl": "gaat u dicht (schließen = sluiten)",
"en": "do you close (schließen = to close)",
"de": "gaat u dicht (schließen = sluiten)",
"fr": "vous fermez (schließen = fermer)",
"es": "cierran (schließen = cerrar)"
},
"Heute": {
"nl": "vandaag",
"en": "today",
"de": "vandaag",
"fr": "aujourd'hui",
"es": "hoy"
},
"ist geschlossen": {
"nl": "is gesloten",
"en": "is closed",
"de": "is gesloten",
"fr": "est fermé",
"es": "está cerrado"
},
"Morgen": {
"nl": "morgen",
"en": "tomorrow",
"de": "morgen",
"fr": "demain",
"es": "mañana"
},
"suche": {
"nl": "zoek (van suchen)",
"en": "look for (from suchen)",
"de": "zoek (van suchen)",
"fr": "cherche (de suchen)",
"es": "busco (de suchen)"
},
"ein Zimmer": {
"nl": "een kamer (das Zimmer)",
"en": "a room (das Zimmer)",
"de": "een kamer (das Zimmer)",
"fr": "une chambre (das Zimmer)",
"es": "una habitación (das Zimmer)"
},
"Wie viel": {
"nl": "hoeveel",
"en": "how much",
"de": "hoeveel",
"fr": "combien",
"es": "cuánto"
},
"es": {
"nl": "het",
"en": "it",
"de": "het",
"fr": "ça",
"es": "lo"
},
"im Monat?": {
"nl": "per maand (im = in dem)",
"en": "a month (im = in dem)",
"de": "per maand (im = in dem)",
"fr": "par mois (im = in dem)",
"es": "al mes (im = in dem)"
},
"Kann ich": {
"nl": "kan ik, mag ik (vraag: werkwoord vooraan)",
"en": "can I (question: verb first)",
"de": "kan ik, mag ik (vraag: werkwoord vooraan)",
"fr": "je peux (question : verbe en premier)",
"es": "puedo (pregunta: verbo primero)"
},
"sehen?": {
"nl": "zien (het hele werkwoord staat achteraan)",
"en": "see (the infinitive goes at the end)",
"de": "zien (het hele werkwoord staat achteraan)",
"fr": "voir (l'infinitif va à la fin)",
"es": "ver (el infinitivo va al final)"
},
"gut": {
"nl": "goed",
"en": "good, fine",
"de": "goed",
"fr": "bien",
"es": "bien"
},
"Kommst du": {
"nl": "kom jij (du = jij, informeel)",
"en": "are you coming (du = informal you)",
"de": "kom jij (du = jij, informeel)",
"fr": "tu viens (du = tu)",
"es": "vienes (du = tú)"
},
"am Samstag?": {
"nl": "op zaterdag",
"en": "on Saturday",
"de": "op zaterdag",
"fr": "samedi",
"es": "el sábado"
},
"Ja,": {
"nl": "ja",
"en": "yes",
"de": "ja",
"fr": "oui",
"es": "sí"
},
"sehr gern": {
"nl": "heel graag",
"en": "I'd love to",
"de": "heel graag",
"fr": "avec plaisir",
"es": "con mucho gusto"
},
"Um wie viel Uhr?": {
"nl": "hoe laat? (letterlijk: om hoeveel uur)",
"en": "what time? (literally: at how many o'clock)",
"de": "hoe laat? (letterlijk: om hoeveel uur)",
"fr": "à quelle heure ?",
"es": "¿a qué hora?"
},
"für": {
"nl": "voor",
"en": "for",
"de": "voor",
"fr": "pour",
"es": "por, para"
},
"die Einladung": {
"nl": "de uitnodiging",
"en": "the invitation",
"de": "de uitnodiging",
"fr": "l'invitation",
"es": "la invitación"
},
"im Urlaub": {
"nl": "op vakantie (der Urlaub)",
"en": "on holiday (der Urlaub)",
"de": "op vakantie (der Urlaub)",
"fr": "en vacances (der Urlaub)",
"es": "de vacaciones (der Urlaub)"
},
"Es ist": {
"nl": "het is",
"en": "it is",
"de": "het is",
"fr": "c'est",
"es": "es"
},
"mein erstes Mal": {
"nl": "mijn eerste keer",
"en": "my first time",
"de": "mijn eerste keer",
"fr": "ma première fois",
"es": "mi primera vez"
},
"hier": {
"nl": "hier",
"en": "here",
"de": "hier",
"fr": "ici",
"es": "aquí"
},
"Machst du": {
"nl": "maak jij (machen; du = jij)",
"en": "will you take (machen; du = informal you)",
"de": "maak jij (machen; du = jij)",
"fr": "tu fais (machen ; du = tu)",
"es": "haces (machen; du = tú)"
},
"ein Foto": {
"nl": "een foto (das Foto)",
"en": "a photo (das Foto)",
"de": "een foto (das Foto)",
"fr": "une photo (das Foto)",
"es": "una foto (das Foto)"
},
"von mir?": {
"nl": "van mij",
"en": "of me",
"de": "van mij",
"fr": "de moi",
"es": "de mí"
},
"wunderschön": {
"nl": "prachtig",
"en": "beautiful",
"de": "prachtig",
"fr": "magnifique",
"es": "precioso"
},
"Guten Morgen!": {
"nl": "goedemorgen",
"en": "good morning",
"de": "goedemorgen",
"fr": "bonjour",
"es": "buenos días"
},
"Wie geht's?": {
"nl": "hoe gaat het? (geht's = geht es)",
"en": "how are you? (geht's = geht es)",
"de": "hoe gaat het? (geht's = geht es)",
"fr": "ça va ? (geht's = geht es)",
"es": "¿qué tal? (geht's = geht es)"
},
"warm": {
"nl": "warm",
"en": "hot, warm",
"de": "warm",
"fr": "chaud",
"es": "calor, caliente"
},
"Bis später": {
"nl": "tot straks",
"en": "see you later",
"de": "tot straks",
"fr": "à plus tard",
"es": "hasta luego"
},
"in einem Hotel": {
"nl": "in een hotel (in + einem: derde naamval)",
"en": "in a hotel (in + einem: dative)",
"de": "in een hotel (in + einem: derde naamval)",
"fr": "dans un hôtel (in + einem : datif)",
"es": "en un hotel (in + einem: dativo)"
},
"gearbeitet": {
"nl": "gewerkt (voltooid deelwoord, staat achteraan)",
"en": "worked (past participle, goes at the end)",
"de": "gewerkt (voltooid deelwoord, staat achteraan)",
"fr": "travaillé (participe passé, va à la fin)",
"es": "trabajado (participio, va al final)"
},
"arbeite": {
"nl": "werk (van arbeiten)",
"en": "work (from arbeiten)",
"de": "werk (van arbeiten)",
"fr": "travaille (de arbeiten)",
"es": "trabajo (de arbeiten)"
},
"gern": {
"nl": "graag",
"en": "gladly (I like to)",
"de": "graag",
"fr": "volontiers (j'aime)",
"es": "con gusto (me gusta)"
},
"mit Menschen": {
"nl": "met mensen",
"en": "with people",
"de": "met mensen",
"fr": "avec des gens",
"es": "con gente"
}
};
var LP_BASIS = {
"kennismaken": {
"r": [
4,
7,
2
],
"z": [
[
"Hallo!",
{
"nl": "Hallo!",
"en": "Hello!",
"de": "Hallo!",
"fr": "Salut !",
"es": "¡Hola!"
},
"Hallo!"
],
[
"Ich bin Anna.",
{
"nl": "Ik ben Anna.",
"en": "I'm Anna.",
"de": "Ich bin Anna.",
"fr": "Je suis Anna.",
"es": "Soy Anna."
},
"Ich|bin|Anna."
],
[
"Ich heiße Anna.",
{
"nl": "Ik heet Anna.",
"en": "My name is Anna.",
"de": "Ich heiße Anna.",
"fr": "Je m'appelle Anna.",
"es": "Me llamo Anna."
},
"Ich|heiße|Anna."
],
[
"Wie heißt du?",
{
"nl": "Hoe heet je?",
"en": "What's your name?",
"de": "Wie heißt du?",
"fr": "Comment tu t'appelles ?",
"es": "¿Cómo te llamas?"
},
"Wie|heißt du?"
],
[
"Ich komme aus den Niederlanden.",
{
"nl": "Ik kom uit Nederland.",
"en": "I'm from the Netherlands.",
"de": "Ich komme aus den Niederlanden.",
"fr": "Je viens des Pays-Bas.",
"es": "Soy de los Países Bajos."
},
"Ich|komme|aus|den Niederlanden"
],
[
"Freut mich.",
{
"nl": "Aangenaam.",
"en": "Nice to meet you.",
"de": "Freut mich.",
"fr": "Enchanté(e).",
"es": "Mucho gusto."
},
"Freut mich"
]
]
},
"station": {
"r": [
0,
2,
7
],
"z": [
[
"Eine Fahrkarte, bitte.",
{
"nl": "Een kaartje, alstublieft.",
"en": "A ticket, please.",
"de": "Eine Fahrkarte, bitte.",
"fr": "Un billet, s'il vous plaît.",
"es": "Un billete, por favor."
},
"Eine|Fahrkarte,|bitte"
],
[
"Hin und zurück.",
{
"nl": "Een retour.",
"en": "A return.",
"de": "Hin und zurück.",
"fr": "Un aller-retour.",
"es": "Ida y vuelta."
},
"Hin und zurück"
],
[
"Wann fährt der Zug ab?",
{
"nl": "Hoe laat vertrekt de trein?",
"en": "What time does the train leave?",
"de": "Wann fährt der Zug ab?",
"fr": "À quelle heure part le train ?",
"es": "¿A qué hora sale el tren?"
},
"Wann|fährt|der Zug|ab?"
],
[
"Vielen Dank.",
{
"nl": "Heel erg bedankt.",
"en": "Thank you very much.",
"de": "Vielen Dank.",
"fr": "Merci beaucoup.",
"es": "Muchas gracias."
},
"Vielen Dank"
]
]
},
"weg": {
"r": [
7,
0
],
"z": [
[
"Entschuldigung, wo ist das Museum?",
{
"nl": "Pardon, waar is het museum?",
"en": "Excuse me, where is the museum?",
"de": "Entschuldigung, wo ist das Museum?",
"fr": "Pardon, où est le musée ?",
"es": "Perdone, ¿dónde está el museo?"
},
"Entschuldigung,|wo ist|das Museum?"
],
[
"Immer geradeaus.",
{
"nl": "Steeds rechtdoor.",
"en": "Straight on.",
"de": "Immer geradeaus.",
"fr": "Tout droit.",
"es": "Todo recto."
},
"Immer geradeaus"
],
[
"Nach links oder nach rechts.",
{
"nl": "Naar links of naar rechts.",
"en": "To the left or to the right.",
"de": "Nach links oder nach rechts.",
"fr": "À gauche ou à droite.",
"es": "A la izquierda o a la derecha."
},
"Nach links|oder|nach rechts"
],
[
"Ist es weit?",
{
"nl": "Is het ver?",
"en": "Is it far?",
"de": "Ist es weit?",
"fr": "C'est loin ?",
"es": "¿Está lejos?"
},
"Ist es weit?"
]
]
},
"taxi": {
"r": [
2,
4,
6
],
"z": [
[
"Zum Hotel, bitte.",
{
"nl": "Naar het hotel, alstublieft.",
"en": "To the hotel, please.",
"de": "Zum Hotel, bitte.",
"fr": "À l'hôtel, s'il vous plaît.",
"es": "Al hotel, por favor."
},
"Zum Hotel,|bitte"
],
[
"Ich habe keine Eile.",
{
"nl": "Ik heb geen haast.",
"en": "I'm not in a hurry.",
"de": "Ich habe keine Eile.",
"fr": "Je ne suis pas pressé(e).",
"es": "No tengo prisa."
},
"Ich|habe|keine Eile"
],
[
"Was macht das?",
{
"nl": "Hoeveel is het?",
"en": "How much is it?",
"de": "Was macht das?",
"fr": "C'est combien ?",
"es": "¿Cuánto es?"
},
"Was macht das?"
],
[
"Danke. Tschüss!",
{
"nl": "Dank u. Dag!",
"en": "Thanks. Goodbye!",
"de": "Danke. Tschüss!",
"fr": "Merci. Au revoir !",
"es": "Gracias. ¡Adiós!"
},
"Danke.|Tschüss!"
]
]
},
"cafe": {
"r": [
0,
5
],
"z": [
[
"Einen Kaffee, bitte.",
{
"nl": "Een koffie, alstublieft.",
"en": "A coffee, please.",
"de": "Einen Kaffee, bitte.",
"fr": "Un café, s'il vous plaît.",
"es": "Un café, por favor."
},
"Einen|Kaffee,|bitte"
],
[
"Mit Milch.",
{
"nl": "Met melk.",
"en": "With milk.",
"de": "Mit Milch.",
"fr": "Avec du lait.",
"es": "Con leche."
},
"Mit Milch"
],
[
"Zum Mitnehmen.",
{
"nl": "Om mee te nemen.",
"en": "To take away.",
"de": "Zum Mitnehmen.",
"fr": "À emporter.",
"es": "Para llevar."
},
"Zum Mitnehmen"
],
[
"Für hier.",
{
"nl": "Voor hier.",
"en": "For here.",
"de": "Für hier.",
"fr": "Sur place.",
"es": "Para tomar aquí."
},
"Für hier"
]
]
},
"restaurant": {
"r": [
0,
5,
4
],
"z": [
[
"Einen Tisch für zwei, bitte.",
{
"nl": "Een tafel voor twee, alstublieft.",
"en": "A table for two, please.",
"de": "Einen Tisch für zwei, bitte.",
"fr": "Une table pour deux, s'il vous plaît.",
"es": "Una mesa para dos, por favor."
},
"Einen|Tisch|für zwei,|bitte"
],
[
"Ich möchte Wasser.",
{
"nl": "Ik wil graag water.",
"en": "I'd like water.",
"de": "Ich möchte Wasser.",
"fr": "Je voudrais de l'eau.",
"es": "Quisiera agua."
},
"Ich|möchte|Wasser"
],
[
"Das ist lecker!",
{
"nl": "Dat is lekker!",
"en": "That's tasty!",
"de": "Das ist lecker!",
"fr": "C'est bon !",
"es": "¡Qué rico!"
},
"Das ist|lecker!"
],
[
"Die Rechnung, bitte.",
{
"nl": "De rekening, alstublieft.",
"en": "The bill, please.",
"de": "Die Rechnung, bitte.",
"fr": "L'addition, s'il vous plaît.",
"es": "La cuenta, por favor."
},
"Die Rechnung,|bitte"
]
]
},
"betalen": {
"r": [
0,
7
],
"z": [
[
"Was kostet das?",
{
"nl": "Wat kost dat?",
"en": "How much does that cost?",
"de": "Was kostet das?",
"fr": "Combien ça coûte ?",
"es": "¿Cuánto cuesta?"
},
"Was|kostet|das?"
],
[
"Mit Karte, bitte.",
{
"nl": "Met de kaart, alstublieft.",
"en": "By card, please.",
"de": "Mit Karte, bitte.",
"fr": "Par carte, s'il vous plaît.",
"es": "Con tarjeta, por favor."
},
"Mit Karte,|bitte"
],
[
"Bar.",
{
"nl": "Contant.",
"en": "In cash.",
"de": "Bar.",
"fr": "En espèces.",
"es": "En efectivo."
},
"Bar"
],
[
"Eine Tüte, bitte.",
{
"nl": "Een tasje, alstublieft.",
"en": "A bag, please.",
"de": "Eine Tüte, bitte.",
"fr": "Un sac, s'il vous plaît.",
"es": "Una bolsa, por favor."
},
"Eine|Tüte,|bitte"
]
]
},
"hotel": {
"r": [
4,
0,
7
],
"z": [
[
"Guten Tag.",
{
"nl": "Goedendag.",
"en": "Good afternoon.",
"de": "Guten Tag.",
"fr": "Bonjour.",
"es": "Buenos días."
},
"Guten Tag"
],
[
"Ich habe eine Reservierung.",
{
"nl": "Ik heb een reservering.",
"en": "I have a booking.",
"de": "Ich habe eine Reservierung.",
"fr": "J'ai une réservation.",
"es": "Tengo una reserva."
},
"Ich|habe|eine|Reservierung"
],
[
"Hier ist mein Pass.",
{
"nl": "Hier is mijn paspoort.",
"en": "Here's my passport.",
"de": "Hier ist mein Pass.",
"fr": "Voici mon passeport.",
"es": "Aquí tiene mi pasaporte."
},
"Hier ist|mein Pass"
],
[
"Gibt es WLAN?",
{
"nl": "Is er wifi?",
"en": "Is there wifi?",
"de": "Gibt es WLAN?",
"fr": "Il y a du wifi ?",
"es": "¿Hay wifi?"
},
"Gibt es|WLAN?"
]
]
},
"dokter": {
"r": [
4,
6,
2
],
"z": [
[
"Was fehlt Ihnen?",
{
"nl": "Wat scheelt er?",
"en": "What's wrong?",
"de": "Was fehlt Ihnen?",
"fr": "Qu'est-ce qui ne va pas ?",
"es": "¿Qué le pasa?"
},
"Was fehlt Ihnen?"
],
[
"Ich fühle mich nicht gut.",
{
"nl": "Ik voel me niet goed.",
"en": "I don't feel well.",
"de": "Ich fühle mich nicht gut.",
"fr": "Je ne me sens pas bien.",
"es": "No me encuentro bien."
},
"Ich|fühle mich|nicht gut"
],
[
"Mir tut der Kopf weh.",
{
"nl": "Ik heb hoofdpijn.",
"en": "I have a headache.",
"de": "Mir tut der Kopf weh.",
"fr": "J'ai mal à la tête.",
"es": "Me duele la cabeza."
},
"Mir tut|der Kopf|weh"
],
[
"Ich habe Fieber.",
{
"nl": "Ik heb koorts.",
"en": "I have a fever.",
"de": "Ich habe Fieber.",
"fr": "J'ai de la fièvre.",
"es": "Tengo fiebre."
},
"Ich|habe|Fieber"
]
]
},
"afspraak": {
"r": [
2,
7,
6
],
"z": [
[
"Ich hätte gern einen Termin.",
{
"nl": "Ik wil graag een afspraak.",
"en": "I'd like an appointment.",
"de": "Ich hätte gern einen Termin.",
"fr": "Je voudrais un rendez-vous.",
"es": "Quisiera una cita."
},
"Ich|hätte gern|einen|Termin"
],
[
"Haben Sie am Montag Zeit?",
{
"nl": "Heeft u op maandag tijd?",
"en": "Are you free on Monday?",
"de": "Haben Sie am Montag Zeit?",
"fr": "Vous avez du temps lundi ?",
"es": "¿Tiene tiempo el lunes?"
},
"Haben Sie|am Montag|Zeit?"
],
[
"Am Montag kann ich nicht.",
{
"nl": "Maandag kan ik niet.",
"en": "I can't on Monday.",
"de": "Am Montag kann ich nicht.",
"fr": "Lundi, je ne peux pas.",
"es": "El lunes no puedo."
},
"Am Montag|kann ich|nicht"
],
[
"Am Vormittag.",
{
"nl": "'s Ochtends.",
"en": "In the morning.",
"de": "Am Vormittag.",
"fr": "Le matin.",
"es": "Por la mañana."
},
"Am Vormittag"
]
]
},
"openingstijden": {
"r": [
7,
2
],
"z": [
[
"Wann öffnen Sie?",
{
"nl": "Hoe laat gaat u open?",
"en": "What time do you open?",
"de": "Wann öffnen Sie?",
"fr": "À quelle heure vous ouvrez ?",
"es": "¿A qué hora abren?"
},
"Wann|öffnen Sie?"
],
[
"Wann schließen Sie?",
{
"nl": "Hoe laat gaat u dicht?",
"en": "What time do you close?",
"de": "Wann schließen Sie?",
"fr": "À quelle heure vous fermez ?",
"es": "¿A qué hora cierran?"
},
"Wann|schließen Sie?"
],
[
"Heute ist geschlossen.",
{
"nl": "Vandaag is het gesloten.",
"en": "It's closed today.",
"de": "Heute ist geschlossen.",
"fr": "Aujourd'hui, c'est fermé.",
"es": "Hoy está cerrado."
},
"Heute|ist geschlossen"
],
[
"Morgen.",
{
"nl": "Morgen.",
"en": "Tomorrow.",
"de": "Morgen.",
"fr": "Demain.",
"es": "Mañana."
},
"Morgen"
]
]
},
"wonen": {
"r": [
2,
0,
7
],
"z": [
[
"Ich suche ein Zimmer.",
{
"nl": "Ik zoek een kamer.",
"en": "I'm looking for a room.",
"de": "Ich suche ein Zimmer.",
"fr": "Je cherche une chambre.",
"es": "Busco una habitación."
},
"Ich|suche|ein Zimmer"
],
[
"Wie viel kostet es im Monat?",
{
"nl": "Hoeveel kost het per maand?",
"en": "How much is it a month?",
"de": "Wie viel kostet es im Monat?",
"fr": "Combien ça coûte par mois ?",
"es": "¿Cuánto cuesta al mes?"
},
"Wie viel|kostet|es|im Monat?"
],
[
"Kann ich es sehen?",
{
"nl": "Mag ik het zien?",
"en": "Can I see it?",
"de": "Kann ich es sehen?",
"fr": "Je peux le voir ?",
"es": "¿Puedo verlo?"
},
"Kann ich|es|sehen?"
],
[
"Das ist gut.",
{
"nl": "Dat is goed.",
"en": "That's fine.",
"de": "Das ist gut.",
"fr": "C'est bien.",
"es": "Está bien."
},
"Das ist|gut"
]
]
},
"uitnodiging": {
"r": [
7,
2
],
"z": [
[
"Kommst du am Samstag?",
{
"nl": "Kom je zaterdag?",
"en": "Are you coming on Saturday?",
"de": "Kommst du am Samstag?",
"fr": "Tu viens samedi ?",
"es": "¿Vienes el sábado?"
},
"Kommst du|am Samstag?"
],
[
"Ja, sehr gern.",
{
"nl": "Ja, heel graag.",
"en": "Yes, I'd love to.",
"de": "Ja, sehr gern.",
"fr": "Oui, avec plaisir.",
"es": "Sí, me encantaría."
},
"Ja,|sehr gern"
],
[
"Um wie viel Uhr?",
{
"nl": "Hoe laat?",
"en": "What time?",
"de": "Um wie viel Uhr?",
"fr": "À quelle heure ?",
"es": "¿A qué hora?"
},
"Um wie viel Uhr?"
],
[
"Danke für die Einladung.",
{
"nl": "Bedankt voor de uitnodiging.",
"en": "Thanks for the invitation.",
"de": "Danke für die Einladung.",
"fr": "Merci pour l'invitation.",
"es": "Gracias por la invitación."
},
"Danke|für|die Einladung"
]
]
},
"toerist": {
"r": [
4,
2,
7
],
"z": [
[
"Ich bin im Urlaub.",
{
"nl": "Ik ben op vakantie.",
"en": "I'm on holiday.",
"de": "Ich bin im Urlaub.",
"fr": "Je suis en vacances.",
"es": "Estoy de vacaciones."
},
"Ich|bin|im Urlaub"
],
[
"Es ist mein erstes Mal hier.",
{
"nl": "Het is mijn eerste keer hier.",
"en": "It's my first time here.",
"de": "Es ist mein erstes Mal hier.",
"fr": "C'est ma première fois ici.",
"es": "Es mi primera vez aquí."
},
"Es ist|mein erstes Mal|hier"
],
[
"Machst du ein Foto von mir?",
{
"nl": "Maak je een foto van me?",
"en": "Will you take a photo of me?",
"de": "Machst du ein Foto von mir?",
"fr": "Tu me prends en photo ?",
"es": "¿Me haces una foto?"
},
"Machst du|ein Foto|von mir?"
],
[
"Es ist wunderschön.",
{
"nl": "Het is prachtig.",
"en": "It's beautiful.",
"de": "Es ist wunderschön.",
"fr": "C'est magnifique.",
"es": "Es precioso."
},
"Es ist|wunderschön"
]
]
},
"praatjes": {
"r": [
2,
7
],
"z": [
[
"Guten Morgen!",
{
"nl": "Goedemorgen!",
"en": "Good morning!",
"de": "Guten Morgen!",
"fr": "Bonjour !",
"es": "¡Buenos días!"
},
"Guten Morgen!"
],
[
"Wie geht's?",
{
"nl": "Hoe gaat het?",
"en": "How are you?",
"de": "Wie geht's?",
"fr": "Ça va ?",
"es": "¿Qué tal?"
},
"Wie geht's?"
],
[
"Es ist warm.",
{
"nl": "Het is warm.",
"en": "It's hot.",
"de": "Es ist warm.",
"fr": "Il fait chaud.",
"es": "Hace calor."
},
"Es ist|warm"
],
[
"Bis später.",
{
"nl": "Tot straks.",
"en": "See you later.",
"de": "Bis später.",
"fr": "À plus tard.",
"es": "Hasta luego."
},
"Bis später"
]
]
},
"sollicitatie": {
"r": [
4,
2,
3
],
"z": [
[
"Guten Tag.",
{
"nl": "Goedendag.",
"en": "Good afternoon.",
"de": "Guten Tag.",
"fr": "Bonjour.",
"es": "Buenos días."
},
"Guten Tag"
],
[
"Ich heiße Anna.",
{
"nl": "Ik heet Anna.",
"en": "My name is Anna.",
"de": "Ich heiße Anna.",
"fr": "Je m'appelle Anna.",
"es": "Me llamo Anna."
},
"Ich|heiße|Anna."
],
[
"Ich habe in einem Hotel gearbeitet.",
{
"nl": "Ik heb in een hotel gewerkt.",
"en": "I worked in a hotel.",
"de": "Ich habe in einem Hotel gearbeitet.",
"fr": "J'ai travaillé dans un hôtel.",
"es": "Trabajé en un hotel."
},
"Ich|habe|in einem Hotel|gearbeitet"
],
[
"Ich arbeite gern mit Menschen.",
{
"nl": "Ik werk graag met mensen.",
"en": "I like working with people.",
"de": "Ich arbeite gern mit Menschen.",
"fr": "J'aime travailler avec des gens.",
"es": "Me gusta trabajar con gente."
},
"Ich|arbeite|gern|mit Menschen"
]
]
}
};
