const BASES = [
  {
    id: "essentiels",
    name: "Essentiels du quotidien",
    words: [
      { de: "der Apfel", fr: "la pomme" },
      { de: "das Haus", fr: "la maison" },
      { de: "das Buch", fr: "le livre" },
      { de: "die Katze", fr: "le chat" },
      { de: "der Hund", fr: "le chien" },
      { de: "das Wasser", fr: "l'eau" },
      { de: "die Sonne", fr: "le soleil" },
      { de: "der Tisch", fr: "la table" },
      { de: "das Auto", fr: "la voiture" },
      { de: "die Schule", fr: "l'école" },
      { de: "der Freund", fr: "l'ami" },
      { de: "die Stadt", fr: "la ville" },
      { de: "das Brot", fr: "le pain" },
      { de: "die Milch", fr: "le lait" },
      { de: "der Baum", fr: "l'arbre" },
      { de: "das Fenster", fr: "la fenêtre" },
      { de: "die Tür", fr: "la porte" },
      { de: "der Stuhl", fr: "la chaise" },
      { de: "das Kind", fr: "l'enfant" },
      { de: "die Frau", fr: "la femme" },
      { de: "der Mann", fr: "l'homme" },
      { de: "das Essen", fr: "la nourriture" },
      { de: "die Arbeit", fr: "le travail" },
      { de: "der Regen", fr: "la pluie" },
      { de: "die Nacht", fr: "la nuit" },
      { de: "der Morgen", fr: "le matin" },
      { de: "das Meer", fr: "la mer" },
      { de: "die Blume", fr: "la fleur" },
      { de: "der Vogel", fr: "l'oiseau" },
      { de: "das Pferd", fr: "le cheval" },
      { de: "die Uhr", fr: "l'horloge" },
      { de: "das Geld", fr: "l'argent" },
      { de: "der Weg", fr: "le chemin" },
      { de: "die Frage", fr: "la question" },
      { de: "die Antwort", fr: "la réponse" },
      { de: "das Zimmer", fr: "la chambre" },
      { de: "der Schlüssel", fr: "la clé" },
      { de: "die Brille", fr: "les lunettes" },
      { de: "das Hemd", fr: "la chemise" },
      { de: "der Schuh", fr: "la chaussure" }
    ]
  },
  {
    id: "travail",
    name: "Ma liste de travail",
    words: [
      { de: "das Erdbeben", fr: "le séisme", status: "gelernt" },
      { de: "der Rollstuhl", fr: "le fauteuil roulant", status: "gelernt" },
      { de: "der Aufzug / der Fahrstuhl", fr: "l'ascenseur", status: "gelernt" },
      { de: "der Anzug", fr: "le costume", status: "wiederholen" },
      { de: "die Behinderung", fr: "le handicap", status: "gelernt" },
      { de: "die Zivilgesellschaft", fr: "la société civile", status: "gelernt" },
      { de: "der Beton", fr: "le béton", status: "gelernt" },
      { de: "der Führerschein", fr: "le permis de conduire", status: "wiederholen" },
      { de: "die Krankenkasse", fr: "la caisse d'assurance maladie", status: "wiederholen" },
      { de: "das Krankenhaus", fr: "l'hôpital", status: "wiederholen" },
      { de: "das Vorstellungsgespräch", fr: "l'entretien d'embauche", status: "wiederholen" },
      { de: "die Gehaltsabrechnung", fr: "le bulletin de salaire", status: "wiederholen" },
      { de: "das Rezept", fr: "l'ordonnance", status: "wiederholen" },
      { de: "der bezahlte Urlaub", fr: "les congés payés", status: "wiederholen" },
      { de: "die Miete", fr: "le loyer", status: "gelernt" },
      { de: "die Wohnsitzanmeldung", fr: "l'enregistrement de résidence", status: "gelernt" },
      { de: "die Anmeldebestätigung", fr: "la confirmation d'inscription", status: "gelernt" },
      { de: "die Verwaltung", fr: "l'administration", status: "wiederholen" },
      { de: "der Ausweis", fr: "la pièce d'identité", status: "gelernt" },
      { de: "der Mietvertrag", fr: "le contrat de location", status: "gelernt" },
      { de: "das ausgefüllte Formular", fr: "le formulaire rempli", status: "gelernt" },
      { de: "die Unterschrift", fr: "la signature", status: "gelernt" },
      { de: "der Bürgermeister", fr: "le maire", status: "gelernt" },
      { de: "das Amt / das Bürgeramt", fr: "le bureau administratif", status: "wiederholen" },
      { de: "der Vermieter", fr: "le bailleur", status: "wiederholen" },
      { de: "der Mieter", fr: "le locataire", status: "wiederholen" },
      { de: "die Beziehung", fr: "la relation (couple)", status: "gelernt" },
      { de: "der Vorschlag", fr: "la proposition", status: "neu" },
      { de: "die Lust", fr: "l'envie", status: "neu" },
      { de: "die Bewegung", fr: "le mouvement", status: "neu" },
      { de: "der Zustand", fr: "l'état", status: "neu" },
      { de: "die Vergangenheit", fr: "le passé", status: "neu" },
      { de: "das Ziel", fr: "le but", status: "wiederholen" },
      { de: "die Klausur", fr: "l'examen écrit (université)", status: "neu" },
      { de: "der Unterschied", fr: "la différence", status: "neu" },
      { de: "die Empfehlung", fr: "la recommandation", status: "neu" },
      { de: "die Freude", fr: "la joie", status: "neu" },
      { de: "die Voraussetzung", fr: "la condition préalable", status: "neu" },
      { de: "die Beschäftigung", fr: "l'occupation, l'activité", status: "neu" },
      { de: "die Fähigkeit", fr: "la capacité", status: "neu" },
      { de: "die Beobachtung", fr: "l'observation", status: "neu" },
      { de: "die Fantasie", fr: "l'imagination", status: "neu" },
      { de: "die Weinherstellung", fr: "la vinification", status: "neu" },
      { de: "die Wissensdatenbank", fr: "la base de connaissances", status: "neu" },
      { de: "die Möbel (Pl.)", fr: "les meubles", status: "neu" },
      { de: "der Kurs", fr: "le cours", status: "neu" },
      { de: "der Bekannte / die Bekannten", fr: "la connaissance (personne)", status: "neu" },
      { de: "die Sprachoption", fr: "le mode vocal", status: "neu" },
      { de: "der Satz", fr: "la phrase", status: "neu" },
      { de: "die Sache", fr: "la chose", status: "neu" },
      { de: "die Bibliothek", fr: "la bibliothèque", status: "neu" },
      { de: "die Buchhandlung / der Buchladen", fr: "la librairie", status: "neu" },
      { de: "die Leihfrist", fr: "le délai de prêt", status: "neu" },
      { de: "der Lesesaal", fr: "la salle de lecture", status: "neu" },
      { de: "die Gefühle", fr: "les sentiments", status: "neu" },
      { de: "die Anmerkung", fr: "la remarque", status: "neu" },
      { de: "die Überschrift", fr: "le titre", status: "neu" },
      { de: "der Kern", fr: "le noyau", status: "neu" },
      { de: "die Kernbegriffe", fr: "les concepts clés", status: "neu" },
      { de: "das Verfahren", fr: "le procédé, la méthode", status: "neu" },
      { de: "die Versöhnung", fr: "la réconciliation", status: "neu" },
      { de: "die Partnerin", fr: "la compagne", status: "neu" },
      { de: "der Partner", fr: "le compagnon", status: "neu" },
      { de: "die Endung", fr: "la terminaison", status: "neu" },
      { de: "die Konjugation", fr: "la conjugaison", status: "neu" },
      { de: "das Modalverb", fr: "le verbe modal", status: "neu" },
      { de: "die Zeichnung", fr: "le dessin", status: "wiederholen" },
      { de: "das Blatt (bei Zeichnungen)", fr: "la feuille", status: "neu" },
      { de: "der Strich", fr: "le trait", status: "neu" },
      { de: "die Strichführung", fr: "la conduite du trait", status: "neu" },
      { de: "die Manier", fr: "la manière, le maniérisme", status: "neu" },
      { de: "das Märchen", fr: "le conte de fées", status: "neu" },
      { de: "der Zauberer", fr: "le magicien", status: "neu" },
      { de: "der öffentliche Raum", fr: "l'espace public", status: "neu" },
      { de: "der Entwurf", fr: "le projet, l'esquisse", status: "neu" },
      { de: "die Entschleunigung", fr: "la décélération, le ralentissement", status: "neu" },
      { de: "die Regenwand", fr: "le mur de pluie", status: "neu" },
      { de: "der Tropfen", fr: "la goutte", status: "neu" },
      { de: "die Platte / das Brett", fr: "la planche, la plaque", status: "neu" },
      { de: "die Maserung", fr: "le grain du bois", status: "neu" },
      { de: "der Rahmen", fr: "le cadre", status: "neu" },
      { de: "die Teilnahmslosigkeit", fr: "l'indifférence, l'apathie", status: "neu" },
      { de: "das Wachs", fr: "la cire", status: "neu" },
      { de: "die Vielfalt", fr: "la diversité", status: "wiederholen" },
      { de: "die Gleichheit", fr: "l'égalité", status: "neu" },
      { de: "die Zartheit", fr: "la délicatesse", status: "neu" },
      { de: "die Geschlechter", fr: "les sexes, les genres", status: "neu" },
      { de: "der Kies", fr: "le gravier", status: "neu" },
      { de: "die Bildfläche", fr: "la surface de l'image", status: "neu" },
      { de: "der Bezug / die Bezüge", fr: "le rapport, la référence", status: "neu" },
      { de: "das Eigene", fr: "ce qui est propre", status: "neu" },
      { de: "der Zusammenhang", fr: "le contexte, la cohérence", status: "neu" },
      { de: "die Eigenschaft", fr: "la propriété", status: "neu" },
      { de: "das Ergebnis", fr: "le résultat", status: "neu" },
      { de: "der Betrachtende", fr: "celui qui regarde", status: "neu" },
      { de: "die Verfallbarkeit", fr: "la dégradabilité", status: "neu" },
      { de: "die Verfügbarkeit", fr: "la disponibilité", status: "neu" },
      { de: "die Feinheit", fr: "la subtilité", status: "neu" },
      { de: "die Wahrnehmung", fr: "la perception", status: "neu" },
      { de: "die Schwelle", fr: "le seuil", status: "neu" },
      { de: "die Anlage", fr: "la disposition, l'installation", status: "neu" },
      { de: "die Denkart", fr: "la manière de penser", status: "neu" },
      { de: "die Stufe", fr: "l'étape", status: "neu" },
      { de: "die Mindestanforderung", fr: "l'exigence minimale", status: "neu" },
      { de: "die Gestaltung", fr: "la composition", status: "neu" },
      { de: "die Stringenz", fr: "la rigueur logique", status: "neu" },
      { de: "die Bildbausteine", fr: "les éléments constitutifs de l'image", status: "neu" },
      { de: "die Übergänge", fr: "les transitions", status: "neu" },
      { de: "der Anstrich", fr: "la couche de peinture", status: "neu" },
      { de: "die Erwartung", fr: "l'attente", status: "neu" },
      { de: "die Grundlagen", fr: "les fondements", status: "neu" },
      { de: "die Verarbeitung", fr: "le traitement, la finition", status: "neu" },
      { de: "die Schlichtheit", fr: "la simplicité", status: "neu" },
      { de: "die Bezeichnung", fr: "la désignation", status: "neu" },
      { de: "das Geschoss", fr: "le projectile (ou l'étage)", status: "neu" },
      { de: "die Berechnung", fr: "le calcul", status: "neu" },
      { de: "die Breite", fr: "la largeur", status: "neu" },
      { de: "die Abfolge", fr: "la succession, l'enchaînement", status: "neu" },
      { de: "die Verteilung", fr: "la répartition", status: "neu" },
      { de: "die Auffassung", fr: "la conception, l'interprétation", status: "neu" },
      { de: "der Ansatz", fr: "le point de départ, l'approche", status: "neu" },
      { de: "die Erscheinung", fr: "l'apparition, le phénomène", status: "neu" },
      { de: "die Reihung", fr: "la succession ordonnée", status: "neu" },
      { de: "die Zurücknahme", fr: "le retrait, la retenue", status: "neu" },
      { de: "der Wert", fr: "la valeur", status: "neu" },
      { de: "die Gestik", fr: "la gestuelle", status: "neu" },
      { de: "die Verknappung", fr: "la condensation", status: "neu" },
      { de: "die Regelhaftigkeit", fr: "le caractère régulier", status: "neu" },
      { de: "die Gegenstände", fr: "les objets, le réel", status: "neu" },
      { de: "die Ausdehnung", fr: "l'extension, l'étendue", status: "neu" },
      { de: "die Tiefenwirkung", fr: "l'effet de profondeur", status: "neu" },
      { de: "die Wirkung", fr: "l'effet", status: "neu" },
      { de: "das Feld / die Felder", fr: "le champ, le domaine", status: "neu" },
      { de: "die Spur", fr: "la trace", status: "neu" },
      { de: "die Stimmung", fr: "l'ambiance, l'atmosphère", status: "neu" },
      { de: "das Rätsel", fr: "l'énigme", status: "neu" },
      { de: "untersuchen (+ Akk.)", fr: "étudier, analyser", status: "gelernt" },
      { de: "helfen (+ Dativ)", fr: "aider", status: "gelernt" },
      { de: "sich anmelden", fr: "s'inscrire", status: "gelernt" },
      { de: "ergänzen (+ Akk.)", fr: "compléter", status: "gelernt" },
      { de: "unterschreiben", fr: "signer", status: "gelernt" },
      { de: "sich beschäftigen mit (+ Dativ)", fr: "s'occuper de", status: "neu" },
      { de: "umziehen (zieht um)", fr: "déménager", status: "gelernt" },
      { de: "vorschlagen (+ Dativ)", fr: "proposer", status: "neu" },
      { de: "korrigieren", fr: "corriger", status: "neu" },
      { de: "verbessern", fr: "améliorer", status: "neu" },
      { de: "tragen (trug, getragen)", fr: "porter", status: "neu" },
      { de: "malen", fr: "peindre", status: "neu" },
      { de: "sich Zeit nehmen", fr: "prendre son temps", status: "neu" },
      { de: "erkunden", fr: "explorer", status: "neu" },
      { de: "entstehen (entstand, entstanden)", fr: "naître, émerger", status: "neu" },
      { de: "vorbeischauen", fr: "passer voir", status: "neu" },
      { de: "beibringen (jdm etwas beibringen)", fr: "enseigner qc à qn", status: "neu" },
      { de: "verzaubern (jdn verzaubern)", fr: "ensorceler", status: "wiederholen" },
      { de: "sich erstrecken", fr: "s'étendre", status: "neu" },
      { de: "wechseln", fr: "changer, échanger", status: "wiederholen" },
      { de: "verschieben", fr: "déplacer, reporter", status: "neu" },
      { de: "entführen (jdn entführen)", fr: "enlever, ravir", status: "neu" },
      { de: "abzielen auf (+ Akk.)", fr: "viser à", status: "neu" },
      { de: "erleben", fr: "vivre (une expérience)", status: "neu" },
      { de: "aufheben", fr: "ramasser ; abolir ; garder", status: "neu" },
      { de: "vermögen", fr: "pouvoir (littéraire)", status: "neu" },
      { de: "schätzen / wertschätzen", fr: "apprécier, estimer", status: "neu" },
      { de: "sich verabreden", fr: "convenir d'un rdv", status: "neu" },
      { de: "verschmelzen / verbinden", fr: "fusionner, unir", status: "neu" },
      { de: "warten auf (+ Akk.)", fr: "attendre", status: "neu" },
      { de: "sich erinnern an (+ Akk.)", fr: "se souvenir de", status: "neu" },
      { de: "herausnehmen", fr: "sortir qc", status: "neu" },
      { de: "herauskommen", fr: "sortir", status: "neu" },
      { de: "herausfinden", fr: "découvrir", status: "neu" },
      { de: "ausleihen (+ Dativ)", fr: "emprunter", status: "neu" },
      { de: "besuchen", fr: "visiter", status: "neu" },
      { de: "sich etwas ansehen", fr: "regarder qc", status: "neu" },
      { de: "nachdenken über (+ Akk.)", fr: "réfléchir à", status: "neu" },
      { de: "zeichnen", fr: "dessiner", status: "wiederholen" },
      { de: "einzeichnen", fr: "tracer", status: "wiederholen" },
      { de: "leisten", fr: "accomplir, réaliser", status: "neu" },
      { de: "überprüfen", fr: "vérifier", status: "neu" },
      { de: "setzen", fr: "poser, placer", status: "neu" },
      { de: "entschlüsseln", fr: "décoder", status: "neu" },
      { de: "aufspannen", fr: "tendre, monter (un cadre)", status: "neu" },
      { de: "liefern", fr: "fournir, livrer", status: "neu" },
      { de: "ablesen", fr: "lire, déduire de", status: "neu" },
      { de: "gestalten", fr: "façonner, composer", status: "neu" },
      { de: "nachvollziehen", fr: "saisir en suivant", status: "neu" },
      { de: "kennzeichnen", fr: "caractériser", status: "neu" },
      { de: "beruhen auf (+ Dativ)", fr: "reposer sur", status: "neu" },
      { de: "offenbaren", fr: "révéler", status: "neu" },
      { de: "sondieren", fr: "sonder, explorer", status: "neu" },
      { de: "sich kümmern um (+ Akk.)", fr: "s'occuper de, prendre soin de", status: "neu" },
      { de: "aufweisen (weist auf)", fr: "présenter, comporter", status: "neu" },
      { de: "münden in (+ Akk.)", fr: "aboutir à", status: "neu" },
      { de: "sich befassen mit (+ Dativ)", fr: "traiter de, s'occuper de", status: "neu" },
      { de: "verweisen auf (+ Akk.)", fr: "référer à", status: "neu" },
      { de: "vermeiden", fr: "éviter", status: "neu" },
      { de: "begreifen (begriff, begriffen)", fr: "saisir, comprendre", status: "neu" },
      { de: "erscheinen", fr: "apparaître", status: "neu" },
      { de: "schulen", fr: "entraîner, former", status: "neu" },
      { de: "sich versöhnen", fr: "se réconcilier", status: "neu" },
      { de: "Nein sagen (+ Dativ)", fr: "dire non", status: "neu" },
      { de: "bestimmen durch (+ Akk.)", fr: "définir par", status: "neu" },
      { de: "barrierefrei", fr: "accessible, sans obstacles", status: "gelernt" },
      { de: "psychisch", fr: "psychique, mental", status: "gelernt" },
      { de: "treu", fr: "fidèle", status: "gelernt" },
      { de: "ausgefüllt", fr: "rempli", status: "gelernt" },
      { de: "eigenständig", fr: "indépendant", status: "neu" },
      { de: "umgangssprachlich", fr: "familier", status: "neu" },
      { de: "wiederkehrend", fr: "récurrent", status: "neu" },
      { de: "erworben", fr: "acquis", status: "neu" },
      { de: "unbedingt", fr: "absolument", status: "neu" },
      { de: "ursprünglich", fr: "originel, initial", status: "neu" },
      { de: "geheimnisvoll", fr: "mystérieux", status: "wiederholen" },
      { de: "verzaubert", fr: "enchanté", status: "wiederholen" },
      { de: "rätselhaft", fr: "énigmatique", status: "wiederholen" },
      { de: "erstmalig", fr: "pour la première fois", status: "neu" },
      { de: "beschränkt", fr: "limité", status: "neu" },
      { de: "festgelegt", fr: "fixé, déterminé", status: "neu" },
      { de: "häufig", fr: "fréquent", status: "neu" },
      { de: "bühnenbildhaft", fr: "théâtral, scénographique", status: "neu" },
      { de: "sorglos", fr: "insouciant", status: "neu" },
      { de: "wesentlich", fr: "essentiel", status: "neu" },
      { de: "hergestellt", fr: "fabriqué, produit", status: "neu" },
      { de: "lesbar", fr: "lisible", status: "neu" },
      { de: "kontinentübergreifend", fr: "intercontinental", status: "neu" },
      { de: "aufgeladen", fr: "chargé (de sens)", status: "neu" },
      { de: "unterschiedlich", fr: "différent, varié", status: "wiederholen" },
      { de: "einzeln", fr: "individuel, singulier", status: "neu" },
      { de: "gleichermassen", fr: "égal (de la même manière)", status: "neu" },
      { de: "sichtbar", fr: "visible", status: "neu" },
      { de: "unsichtbar", fr: "invisible", status: "neu" },
      { de: "zart", fr: "délicat", status: "neu" },
      { de: "dezent", fr: "discret, sobre", status: "neu" },
      { de: "zurückhaltend", fr: "retenu", status: "neu" },
      { de: "leicht", fr: "léger", status: "neu" },
      { de: "expressiv", fr: "expressif", status: "neu" },
      { de: "vielfältig", fr: "divers, varié", status: "wiederholen" },
      { de: "akribisch", fr: "méticuleux", status: "neu" },
      { de: "rechtwinklig", fr: "à angle droit", status: "neu" },
      { de: "fein", fr: "fin, subtil", status: "neu" },
      { de: "ausschließlich", fr: "exclusivement (aussi adv.)", status: "neu" },
      { de: "bedingungslos", fr: "sans condition", status: "neu" },
      { de: "anmutend", fr: "d'apparence", status: "neu" },
      { de: "greifend", fr: "saisissant, pénétrant", status: "neu" },
      { de: "schlüssig", fr: "cohérent, concluant", status: "neu" },
      { de: "versilbert", fr: "argenté", status: "neu" },
      { de: "trügerisch", fr: "trompeur", status: "neu" },
      { de: "rein", fr: "pur", status: "neu" },
      { de: "geistig", fr: "intellectuel, spirituel", status: "neu" },
      { de: "streng", fr: "strict, rigoureux", status: "neu" },
      { de: "selbständig", fr: "autonome, indépendant", status: "wiederholen" },
      { de: "ausgeprägt", fr: "marqué, prononcé", status: "neu" },
      { de: "anspruchsvoll", fr: "exigeant", status: "neu" },
      { de: "erstrebenswert", fr: "digne d'être désiré", status: "neu" },
      { de: "schädlich", fr: "nocif", status: "neu" },
      { de: "etwas anderes", fr: "quelque chose de différent", status: "gelernt" },
      { de: "worauf", fr: "sur quoi", status: "neu" },
      { de: "seit (+ Dativ)", fr: "depuis", status: "wiederholen" },
      { de: "dazwischen", fr: "entre les deux", status: "neu" },
      { de: "dergestalt", fr: "de telle sorte", status: "neu" },
      { de: "allerdings", fr: "certes, toutefois", status: "neu" },
      { de: "inwiefern", fr: "dans quelle mesure", status: "neu" },
      { de: "besonders", fr: "surtout", status: "neu" },
      { de: "anhand (+ Gen.)", fr: "à l'aide de", status: "neu" },
      { de: "es heißt / das bedeutet", fr: "cela signifie", status: "neu" },
      { de: "was bedeutet …?", fr: "que signifie …?", status: "gelernt" },
      { de: "Wie sagt man …?", fr: "comment dit-on …?", status: "neu" },
      { de: "sich gegenseitig helfen", fr: "s'entraider", status: "gelernt" },
      { de: "in der Lage sein, zu + Infinitiv", fr: "être en mesure de", status: "wiederholen" },
      { de: "Lust haben, zu + Infinitiv", fr: "avoir envie de", status: "wiederholen" },
      { de: "Angst haben vor + Substantiv", fr: "avoir peur de", status: "wiederholen" },
      { de: "das Ziel ist, zu + Infinitiv", fr: "le but est de", status: "wiederholen" },
      { de: "denk daran, zu + Infinitiv", fr: "pense à + inf.", status: "wiederholen" },
      { de: "das macht mir Angst (Angst machen)", fr: "ça me fait peur", status: "wiederholen" },
      { de: "bestehend aus + Dativ", fr: "constitué de", status: "wiederholen" },
      { de: "ein Rätsel stellen / lösen / raten", fr: "poser / résoudre / deviner une énigme", status: "neu" },
      { de: "du hast recht", fr: "tu as raison", status: "neu" },
      { de: "über Gefühle sprechen", fr: "parler de ses sentiments", status: "neu" },
      { de: "die Wahrnehmung schulen", fr: "entraîner sa perception", status: "neu" },
      { de: "sich vorstellen", fr: "se présenter", status: "gelernt" },
      { de: "melden", fr: "signaler", status: "neu" },
      { de: "entwickeln", fr: "développer", status: "neu" },
      { de: "die Ausführung", fr: "l'exécution", status: "neu" },
      { de: "die Durchführung", fr: "la mise en œuvre", status: "neu" },
      { de: "die Richtung", fr: "la direction", status: "neu" },
      { de: "der Vormieter", fr: "le locataire précédent", status: "wiederholen" },
      { de: "das Thema", fr: "le sujet", status: "neu" },
      { de: "das Fach", fr: "la matière", status: "neu" },
      { de: "das Geheimnis", fr: "le secret", status: "neu" },
      { de: "die Geheimhaltung", fr: "la confidentialité", status: "neu" },
      { de: "das Licht", fr: "la lumière", status: "neu" },
      { de: "expressionistisch", fr: "expressionniste", status: "neu" },
      { de: "der Buchstabe", fr: "la lettre", status: "neu" },
      { de: "die Schrift", fr: "l'écriture", status: "neu" },
      { de: "anschließen", fr: "brancher", status: "wiederholen" },
      { de: "anschließend", fr: "ensuite", status: "wiederholen" },
      { de: "sondern", fr: "mais plutôt", status: "neu" },
      { de: "du bist richtig", fr: "c'est correct", status: "neu" },
      { de: "sie", fr: "elle", status: "neu" },
      { de: "die Gelegenheit", fr: "l'occasion", status: "neu" },
      { de: "der Konsum", fr: "la consommation", status: "neu" },
      { de: "die Konzeption", fr: "la conception", status: "neu" },
      { de: "aufstehen", fr: "se lever", status: "neu" },
      { de: "stillen", fr: "apaiser, allaiter", status: "neu" }
    ]
  }
];

const QUESTIONS_PER_TEST = 10;
const CHOICES_PER_QUESTION = 4;

let selectedBase = null;
let quiz = [];
let currentIndex = 0;
let score = 0;
let mistakes = [];
let locked = false;

const $ = (id) => document.getElementById(id);

function shuffle(array) {
  const copy = array.slice();
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function initPriorityOption() {
  const label = document.createElement("label");
  const cb = document.createElement("input");
  cb.type = "checkbox";
  cb.id = "opt-priority";
  label.appendChild(cb);
  label.appendChild(document.createTextNode(" Prioriser les mots à revoir"));
  $("base-select").after(label);
}

function initBaseSelect() {
  const select = $("base-select");
  BASES.forEach((base) => {
    const option = document.createElement("option");
    option.value = base.id;
    option.textContent = `${base.name} (${base.words.length} mots)`;
    select.appendChild(option);
  });
  select.addEventListener("change", () => {
    selectedBase = BASES.find((b) => b.id === select.value);
    updateWordCount();
  });
  initPriorityOption();
  selectedBase = BASES[0];
  updateWordCount();
}

function updateWordCount() {
  $("word-count-info").textContent = `Base actuelle : ${selectedBase.words.length} mots.`;
  const hasStatus = selectedBase.words.some((w) => w.status);
  $("opt-priority").parentNode.style.display = hasStatus ? "block" : "none";
  $("opt-priority").checked = false;
}

function pickWords(words) {
  const prioritize = $("opt-priority").checked;
  if (!prioritize) return shuffle(words).slice(0, QUESTIONS_PER_TEST);
  const prio = shuffle(words.filter((w) => w.status === "wiederholen"));
  const rest = shuffle(words.filter((w) => w.status !== "wiederholen"));
  return shuffle([...prio, ...rest]).slice(0, QUESTIONS_PER_TEST);
}

function buildQuiz() {
  const words = pickWords(selectedBase.words);
  quiz = words.map((word) => {
    const distractors = shuffle(
      selectedBase.words.filter((v) => v.fr !== word.fr)
    ).slice(0, CHOICES_PER_QUESTION - 1);
    return {
      word,
      options: shuffle([word, ...distractors])
    };
  });
}

function showScreen(name) {
  ["screen-start", "screen-quiz", "screen-result"].forEach((id) => {
    $(id).classList.toggle("hidden", id !== name);
  });
}

function startTest() {
  buildQuiz();
  currentIndex = 0;
  score = 0;
  mistakes = [];
  showScreen("screen-quiz");
  showQuestion();
}

function showQuestion() {
  locked = false;
  const item = quiz[currentIndex];
  $("progress").textContent = `Question ${currentIndex + 1} / ${quiz.length}`;
  $("score-live").textContent = `Score : ${score}`;
  $("question-word").textContent = item.word.de;
  $("feedback").textContent = "";
  $("feedback").className = "";
  $("btn-next").classList.add("hidden");

  const container = $("answers");
  container.innerHTML = "";
  item.options.forEach((option) => {
    const btn = document.createElement("button");
    btn.textContent = option.fr;
    btn.dataset.fr = option.fr;
    btn.addEventListener("click", () => answer(btn, option));
    container.appendChild(btn);
  });
}

function answer(btn, option) {
  if (locked) return;
  locked = true;

  const item = quiz[currentIndex];
  const buttons = Array.from($("answers").children);
  buttons.forEach((b) => (b.disabled = true));

  const correct = option.fr === item.word.fr;
  if (correct) {
    score++;
    btn.classList.add("correct");
    $("feedback").textContent = "Correct !";
    $("feedback").className = "good";
  } else {
    btn.classList.add("wrong");
    mistakes.push(item.word);
    const rightBtn = buttons.find((b) => b.dataset.fr === item.word.fr);
    rightBtn.classList.add("correct");
    $("feedback").textContent = `Faux — la bonne réponse était « ${item.word.fr} ».`;
    $("feedback").className = "bad";
  }

  $("score-live").textContent = `Score : ${score}`;

  if (currentIndex < quiz.length - 1) {
    $("btn-next").textContent = "Question suivante →";
    $("btn-next").classList.remove("hidden");
  } else {
    $("btn-next").textContent = "Voir le résultat →";
    $("btn-next").classList.remove("hidden");
  }
}

function next() {
  if (currentIndex < quiz.length - 1) {
    currentIndex++;
    showQuestion();
  } else {
    showResult();
  }
}

function showResult() {
  showScreen("screen-result");
  const pct = Math.round((score / quiz.length) * 100);
  $("final-score").textContent = `${score} / ${quiz.length} (${pct} %)`;

  let comment;
  if (pct === 100) comment = "Parfait !";
  else if (pct >= 70) comment = "Très bien !";
  else if (pct >= 40) comment = "Pas mal, continue.";
  else comment = "Il faut réviser un peu.";

  $("final-comment").textContent = comment;

  const reviewList = $("review-list");
  const reviewTitle = $("review-title");
  reviewList.innerHTML = "";
  if (mistakes.length === 0) {
    reviewTitle.classList.add("hidden");
  } else {
    reviewTitle.classList.remove("hidden");
    mistakes.forEach((word) => {
      const li = document.createElement("li");
      li.textContent = `${word.de} — ${word.fr}`;
      reviewList.appendChild(li);
    });
  }
}

$("btn-start").addEventListener("click", startTest);
$("btn-restart").addEventListener("click", startTest);
$("btn-next").addEventListener("click", next);

initBaseSelect();
