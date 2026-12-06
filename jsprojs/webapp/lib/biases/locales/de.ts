import type { LocaleCards } from './types';

export const de: LocaleCards = {
  'confirmation-bias': {
    name: 'Bestätigungsfehler',
    definition: 'Informationen bevorzugen, die zu dem passen, was wir ohnehin glauben.',
    scenario:
      'Miriam ist sicher, dass ihr neuer Kollege sie nicht mag. Sie erinnert sich genau an den Morgen, an dem er nicht gegrüßt hat, und an das Meeting, in dem er ihr ins Wort gefallen ist, aber nicht an die drei Male, als er ihr geholfen hat.',
    options: ['Ankereffekt', 'Bestätigungsfehler', 'Versunkene-Kosten-Falle'],
    explanation:
      'Miriam bemerkt und behält, was zu ihrer Überzeugung passt, und lässt den Rest entgleiten. So wirkt die Überzeugung besser belegt, als sie ist.',
    counterMove: 'Frag dich: Was würde ich sehen, wenn ich falschläge, und habe ich danach gesucht?',
  },
  anchoring: {
    name: 'Ankereffekt',
    definition: 'Sich zu stark auf die erste Zahl oder Information stützen, die wir sehen.',
    scenario:
      'Ein Gebrauchtwagen ist für 18.000 Euro inseriert. Nach zähem Verhandeln zahlt Jonas 15.500 Euro und hält das für ein tolles Geschäft, obwohl vergleichbare Autos für etwa 14.000 Euro verkauft werden.',
    options: ['Halo-Effekt', 'Spielerfehlschluss', 'Ankereffekt'],
    explanation:
      'Der Angebotspreis hat einen Bezugspunkt gesetzt. Jonas hat das Geschäft an den 18.000 Euro gemessen statt an dem, was das Auto wirklich wert ist.',
    counterMove: 'Bevor du die Zahl von jemand anderem siehst, schreib deine eigene Schätzung auf.',
  },
  'availability-heuristic': {
    name: 'Verfügbarkeitsheuristik',
    definition: 'Einschätzen, wie wahrscheinlich etwas ist, danach, wie leicht uns Beispiele einfallen.',
    scenario:
      'Nach einer Woche voller Nachrichten über einen Flugzeugabsturz beschließt Katrin, 900 km mit dem Auto zu fahren, statt zu fliegen. Sie hält das für die sicherere Wahl.',
    options: ['Verfügbarkeitsheuristik', 'Status-quo-Verzerrung', 'Fluch des Wissens'],
    explanation:
      'Anschauliche, frische Berichte machen Abstürze leicht vorstellbar, deshalb wirken sie häufig. Pro Kilometer ist Autofahren weit riskanter als Fliegen.',
    counterMove: 'Frag dich: Was sagen die tatsächlichen Zahlen, nicht die einprägsamen Beispiele?',
  },
  'framing-effect': {
    name: 'Framing-Effekt',
    definition: 'Auf dieselbe Information unterschiedlich reagieren, je nachdem, wie sie dargestellt wird.',
    scenario:
      'Eine Ärztin beschreibt zwei Patienten dieselbe Operation. Der eine hört: „90 % der Patienten überleben.“ Der andere hört: „10 % der Patienten sterben.“ Der erste ist viel eher bereit, sich operieren zu lassen.',
    options: ['Optimismus-Verzerrung', 'Framing-Effekt', 'Ankereffekt'],
    explanation:
      'Beide Sätze beschreiben genau dieselben Chancen. Die Formulierung als Gewinn oder Verlust hat die Entscheidung verändert, nicht die Fakten.',
    counterMove: 'Formuliere die Wahl andersherum und prüfe, ob sich deine Antwort ändert.',
  },
  'sunk-cost-fallacy': {
    name: 'Versunkene-Kosten-Falle',
    definition: 'Weitermachen, weil wir schon so viel in etwas gesteckt haben.',
    scenario:
      'Sophie sitzt seit einer Stunde in einem Film, der ihr nicht gefällt. Sie bleibt bis zum Schluss, weil sie die Kinokarte ja schon bezahlt hat.',
    options: ['Spielerfehlschluss', 'Status-quo-Verzerrung', 'Versunkene-Kosten-Falle'],
    explanation:
      'Das Geld für die Karte ist weg, ob sie bleibt oder geht. Nur über die nächste Stunde kann sie noch entscheiden.',
    counterMove: 'Frag dich: Wenn ich noch nichts investiert hätte, würde ich mich jetzt dafür entscheiden?',
  },
  'survivorship-bias': {
    name: 'Survivorship Bias',
    definition: 'Schlüsse nur aus den Fällen ziehen, die es geschafft haben.',
    scenario:
      'Ein Magazin porträtiert zehn Studienabbrecher, die Milliardäre wurden, und folgert, dass ein Abbruch des Studiums ein kluger Weg zum Erfolg ist.',
    options: ['Survivorship Bias', 'Halo-Effekt', 'Falscher Konsensus-Effekt'],
    explanation:
      'Die vielen Studienabbrecher, die keine Milliardäre wurden, stehen nicht im Magazin. Die Auswahl zeigt also nur die Gewinner.',
    counterMove: 'Frag dich: Wer hat dasselbe versucht und ist gescheitert, und warum sehe ich diese Leute nicht?',
  },
  'confirmation-bias-review': {
    name: 'Bestätigungsfehler',
    definition: 'Informationen bevorzugen, die zu dem passen, was wir ohnehin glauben.',
    scenario:
      'Tobias glaubt, dass ihm seine neue Ernährung mehr Energie gibt. Er bemerkt jeden Tag, an dem er sich großartig fühlt, und vergisst die müden Tage. So scheint die Ernährung zu wirken.',
    options: ['Versunkene-Kosten-Falle', 'Survivorship Bias', 'Bestätigungsfehler'],
    explanation:
      'Gezählt wurden nur die Tage, die zur Überzeugung passen. Deshalb sieht die Ernährung besser aus, als die Belege hergeben.',
    counterMove: 'Frag dich: Was würde ich sehen, wenn ich falschläge, und habe ich danach gesucht?',
  },
  'fundamental-attribution-error': {
    name: 'Fundamentaler Attributionsfehler',
    definition: 'Das Verhalten anderer mit ihrem Charakter erklären und ihre Lage übersehen.',
    scenario:
      'Eine Kassiererin ist kurz angebunden zu Felix. Felix beschließt, dass sie einfach ein unfreundlicher Mensch ist, ohne daran zu denken, dass sie vielleicht gerade am Ende einer Zwölfstundenschicht steht.',
    options: ['Fluch des Wissens', 'Fundamentaler Attributionsfehler', 'Bestätigungsfehler'],
    explanation:
      'Felix hat vorschnell darüber geurteilt, wer die Kassiererin ist. Die Situation erklärt viel Verhalten, und bei anderen Menschen gewichten wir sie zu gering.',
    counterMove: 'Frag dich: In welcher Lage würde ein vernünftiger Mensch so handeln?',
  },
  'status-quo-bias': {
    name: 'Status-quo-Verzerrung',
    definition: 'Lieber alles so lassen, wie es ist, auch wenn eine Änderung besser wäre.',
    scenario:
      'Eine Firma stellt ihre betriebliche Altersvorsorge um: Neue Mitarbeitende sind automatisch dabei, wenn sie nicht widersprechen. Die Teilnahme steigt stark, obwohl die Angebote genau dieselben sind wie vorher.',
    options: ['Status-quo-Verzerrung', 'Optimismus-Verzerrung', 'Verzerrungsblindheit'],
    explanation:
      'Viele Menschen bleiben bei dem, was voreingestellt ist. Eine neue Voreinstellung hat das Verhalten verändert, ohne an den Möglichkeiten etwas zu ändern.',
    counterMove: 'Frag dich: Wäre die andere Option voreingestellt, würde ich zu dieser wechseln?',
  },
  'halo-effect': {
    name: 'Halo-Effekt',
    definition: 'Einen guten Eindruck auf unser Urteil über ganz andere Eigenschaften abfärben lassen.',
    scenario:
      'Eine Bewerberin tritt selbstbewusst und gut gekleidet auf. Der Interviewer bewertet ihre Ehrlichkeit und ihr Fachwissen höher, obwohl das Gespräch beides gar nicht geprüft hat.',
    options: ['Ankereffekt', 'Falscher Konsensus-Effekt', 'Halo-Effekt'],
    explanation:
      'Eine positive Eigenschaft ist auf die Bewertung von Eigenschaften übergeschwappt, über die der Interviewer nichts wusste.',
    counterMove: 'Bewerte jede Eigenschaft einzeln und nur anhand der Belege für genau diese Eigenschaft.',
  },
  'false-consensus': {
    name: 'Falscher Konsensus-Effekt',
    definition: 'Überschätzen, wie viele Menschen unsere Meinungen und Gewohnheiten teilen.',
    scenario:
      'Anja liebt Pizza Hawaii und ist überrascht, dass die meisten Kolleginnen und Kollegen sie nicht mögen. Anja war davon ausgegangen, dass fast alle das so sehen.',
    options: ['Falscher Konsensus-Effekt', 'Survivorship Bias', 'Framing-Effekt'],
    explanation:
      'Die eigene Sicht fühlt sich normal an, also halten wir sie für verbreitet. Anja hat eine persönliche Vorliebe auf die Gruppe übertragen.',
    counterMove: 'Frag dich: Wie würde ich tatsächlich herausfinden, was andere denken?',
  },
  'gamblers-fallacy': {
    name: 'Spielerfehlschluss',
    definition: 'Glauben, dass vergangene Zufallsereignisse die Chancen künftiger verändern.',
    scenario:
      'Beim Roulette fällt die Kugel sechsmal hintereinander auf Rot. Jana setzt viel auf Schwarz, sicher, dass Schwarz jetzt „dran“ ist.',
    options: ['Versunkene-Kosten-Falle', 'Spielerfehlschluss', 'Verfügbarkeitsheuristik'],
    explanation:
      'Jede Runde ist unabhängig. Das Rad hat kein Gedächtnis, also ist die Chance auf Schwarz dieselbe wie bei jeder anderen Runde.',
    counterMove: 'Frag dich: Hat dieser Vorgang irgendein Gedächtnis für frühere Ergebnisse?',
  },
  'curse-of-knowledge': {
    name: 'Fluch des Wissens',
    definition: 'Vergessen, wie es ist, etwas nicht zu wissen, das wir gut kennen.',
    scenario:
      'Eine Expertin schreibt die Einrichtungsanleitung für eine neue App und lässt die Schritte weg, die ihr selbstverständlich vorkommen. Die meisten Anfänger bleiben bei Schritt zwei hängen.',
    options: ['Fluch des Wissens', 'Fundamentaler Attributionsfehler', 'Halo-Effekt'],
    explanation:
      'Wenn wir etwas einmal wissen, können wir uns kaum noch vorstellen, es nicht zu wissen. Deshalb lassen wir weg, was Anfänger brauchen.',
    counterMove: 'Lass es jemand Neues ausprobieren, oder erkläre es so, als hätte die Person es noch nie gesehen.',
  },
  'anchoring-review': {
    name: 'Ankereffekt',
    definition: 'Sich zu stark auf die erste Zahl oder Information stützen, die wir sehen.',
    scenario:
      'Ein Spendenformular schlägt 100, 250 oder 500 Euro vor. Hannah, die 50 Euro geben wollte, spendet 100 Euro.',
    options: ['Ankereffekt', 'Halo-Effekt', 'Fluch des Wissens'],
    explanation:
      'Die vorgeschlagenen Beträge haben einen Bezugspunkt gesetzt, der die Spende nach oben gezogen hat.',
    counterMove: 'Bevor du die Zahl von jemand anderem siehst, schreib deine eigene Schätzung auf.',
  },
  'automation-bias': {
    name: 'Automation Bias',
    definition: 'Automatischen Systemen mehr trauen als dem eigenen Urteil und dem, was wir vor Augen haben.',
    scenario:
      'Eine Navi-App schickt einen Autofahrer in eine Straße mit dem Schild „Straße gesperrt“. Der Fahrer folgt der App und bleibt stecken.',
    options: ['Status-quo-Verzerrung', 'Automation Bias', 'Ankereffekt'],
    explanation:
      'Der Fahrer hat die App über einen klaren Hinweis gestellt. Dasselbe kann mit KI-Werkzeugen passieren, auch mit diesem hier.',
    counterMove: 'Sieh die Ausgabe eines Werkzeugs als Vorschlag und prüfe sie an dem, was du selbst sehen kannst.',
  },
  'bias-blind-spot': {
    name: 'Verzerrungsblindheit',
    definition: 'Denkfehler bei anderen leichter erkennen als bei uns selbst.',
    scenario:
      'Nachdem Nele über kognitive Verzerrungen gelesen hat, kommt sie zu dem Schluss, dass die meisten Menschen ziemlich voreingenommen sind. Ihr eigenes Urteil hält sie aber für besser als der Durchschnitt.',
    options: ['Verzerrungsblindheit', 'Optimismus-Verzerrung', 'Falscher Konsensus-Effekt'],
    explanation:
      'Wer über Denkfehler liest, erkennt sie danach meist besser bei anderen, nicht bei sich selbst.',
    counterMove: 'Geh davon aus, dass du ungefähr so voreingenommen bist wie alle anderen, und such nach dem Wo.',
  },
  'planning-fallacy': {
    name: 'Planungsfehlschluss',
    definition: 'Unterschätzen, wie lange unsere eigenen Aufgaben dauern, auch wenn wir schon oft zu spät waren.',
    scenario:
      'Stefan will einen Bericht an einem Abend fertig schreiben. Die letzten vier Berichte haben jeweils etwa drei Abende gedauert, aber Stefan ist sicher, dass es diesmal anders wird.',
    options: ['Planungsfehlschluss', 'Versunkene-Kosten-Falle', 'Verzerrungsblindheit'],
    explanation:
      'Stefan hat vom besten Fall für diese Aufgabe aus geplant statt davon, wie lange ähnliche Aufgaben tatsächlich gedauert haben.',
    counterMove: 'Geh davon aus, wie lange ähnliche Aufgaben wirklich gedauert haben, und passe dann an.',
  },
  'base-rate-neglect': {
    name: 'Basisratenfehler',
    definition: 'Außer Acht lassen, wie häufig etwas insgesamt ist, wenn wir einen Einzelfall beurteilen.',
    scenario:
      'Paul ist ruhig, liebt Bücher und hält seinen Schreibtisch ordentlich. Auf die Frage, ob Paul eher Bibliothekar oder Verkäufer ist, sagen die meisten Bibliothekar, obwohl es um ein Vielfaches mehr Verkäufer als Bibliothekare gibt.',
    options: ['Halo-Effekt', 'Basisratenfehler', 'Ankereffekt'],
    explanation:
      'Die Beschreibung passt zum Klischee des Bibliothekars, aber es gibt so viel mehr Verkäufer, dass ein ruhiger, belesener Verkäufer trotzdem wahrscheinlicher ist.',
    counterMove: 'Frag dich: Wie häufig ist jede Möglichkeit, bevor ich mir die Details ansehe?',
  },
  'hindsight-bias': {
    name: 'Rückschaufehler',
    definition: 'Nachdem etwas passiert ist, glauben, wir hätten es kommen sehen.',
    scenario:
      'Nachdem ihre Mannschaft das Finale verloren hat, erzählt Lena ihren Freunden, sie habe immer gewusst, dass die Abwehr zu schwach ist. Vor dem Spiel hatte sie einen klaren Sieg vorhergesagt.',
    options: ['Bestätigungsfehler', 'Planungsfehlschluss', 'Rückschaufehler'],
    explanation:
      'Wenn wir den Ausgang kennen, verändert das unsere Erinnerung an das, was wir erwartet haben. Das Ergebnis wirkt dann, als wäre es schon immer absehbar gewesen.',
    counterMove: 'Schreib Vorhersagen auf, bevor du den Ausgang kennst, und vergleiche dann.',
  },
  'authority-bias': {
    name: 'Autoritätsheuristik',
    definition: 'Einer Aussage mehr Gewicht geben, weil eine bestimmte Person sie macht, auch außerhalb ihres Fachs.',
    scenario:
      'Ein berühmter Herzchirurg empfiehlt in einer Werbung eine neue Haushaltsbuch-App. Viele Zuschauer laden sie herunter, weil sie seinem Urteil in Geldfragen vertrauen.',
    options: ['Autoritätsheuristik', 'Status-quo-Verzerrung', 'Planungsfehlschluss'],
    explanation:
      'Fachwissen in einem Gebiet überträgt sich nicht auf ein anderes, aber das Ansehen des Chirurgen lässt den Rat glaubwürdig wirken.',
    counterMove: 'Frag dich: Ist diese Person Fachmann oder Fachfrau für genau diese Frage?',
  },
  'sunk-cost-fallacy-review': {
    name: 'Versunkene-Kosten-Falle',
    definition: 'Weitermachen, weil wir schon so viel in etwas gesteckt haben.',
    scenario:
      'Eine Firma hat zwei Jahre in eine Software gesteckt, die immer noch nicht funktioniert. Die Geschäftsführung bewilligt ein weiteres Jahr Budget, weil „wir schon zu viel investiert haben, um jetzt aufzuhören“.',
    options: ['Status-quo-Verzerrung', 'Versunkene-Kosten-Falle', 'Rückschaufehler'],
    explanation:
      'Die zwei Jahre sind so oder so verbraucht. Die einzige Frage ist, ob das nächste Jahr Budget es wert ist.',
    counterMove: 'Frag dich: Wenn ich noch nichts investiert hätte, würde ich mich jetzt dafür entscheiden?',
  },
  'belief-bias': {
    name: 'Belief-Bias',
    definition: 'Die Logik eines Arguments danach beurteilen, ob uns sein Schluss gefällt.',
    scenario:
      'Nimm dieses Argument: „Alle Blumen brauchen Wasser. Rosen brauchen Wasser. Also sind Rosen Blumen.“ Viele Menschen halten es für logisch einwandfrei, weil der Schluss stimmt.',
    options: ['Spielerfehlschluss', 'Bestätigungsfehler', 'Belief-Bias'],
    explanation:
      'Dass etwas Wasser braucht, macht es noch nicht zur Blume. Die Begründung ist also fehlerhaft, auch wenn der Schluss zufällig stimmt. Ein glaubwürdiger Schluss hat ein schlechtes Argument verdeckt.',
    counterMove: 'Setz einen Schluss ein, den du ablehnst, und prüfe, ob die Logik dann noch in Ordnung wirkt.',
  },
  'self-serving-bias': {
    name: 'Selbstwertdienliche Verzerrung',
    definition: 'Erfolge uns selbst zuschreiben und Misserfolge den Umständen.',
    scenario:
      'Als Daniels Präsentation gut läuft, schreibt er das seiner Vorbereitung zu. Als die nächste danebengeht, gibt er dem Beamer und einem schwierigen Publikum die Schuld.',
    options: ['Selbstwertdienliche Verzerrung', 'Fundamentaler Attributionsfehler', 'Rückschaufehler'],
    explanation:
      'Erfolge auf uns und Misserfolge auf äußere Umstände zu schieben, schützt unser Selbstbild, macht es aber schwer, aus Fehlern zu lernen.',
    counterMove: 'Frag dich: Welcher Teil dieses Ergebnisses lag bei mir, egal wie es ausgegangen ist?',
  },
  'zero-risk-bias': {
    name: 'Null-Risiko-Bias',
    definition: 'Lieber ein kleines Risiko ganz beseitigen, als ein großes Risiko stärker zu verringern.',
    scenario:
      'Eine Stadt kann entweder einen seltenen Schadstoff aus einem Brunnen entfernen, was die erwarteten Erkrankungen von 5 auf 0 senkt, oder einen häufigen Schadstoff im ganzen Stadtgebiet verringern, was die Erkrankungen von 50 auf 25 senkt. Viele Einwohner bevorzugen den ersten Plan.',
    options: ['Framing-Effekt', 'Null-Risiko-Bias', 'Status-quo-Verzerrung'],
    explanation:
      'Der zweite Plan verhindert 25 Erkrankungen statt 5, aber ein Risiko ganz auf null zu bringen, fühlt sich sicherer an.',
    counterMove: 'Vergleiche, wie viel Schaden insgesamt verhindert wird, nicht ob ein Risiko auf null sinkt.',
  },
  'forer-effect': {
    name: 'Barnum-Effekt',
    definition: 'Vage, allgemeine Beschreibungen für besonders treffend über uns selbst halten.',
    scenario:
      'Ein Online-Quiz sagt Mia: „Du hast viel ungenutztes Potenzial, und manchmal zweifelst du, ob du die richtige Entscheidung getroffen hast.“ Sie staunt, wie gut es sie kennt.',
    options: ['Bestätigungsfehler', 'Verzerrungsblindheit', 'Barnum-Effekt'],
    explanation:
      'Solche Aussagen passen auf fast alle Menschen. Sie fühlen sich persönlich an, ohne etwas Bestimmtes zu sagen.',
    counterMove: 'Frag dich: Würde diese Beschreibung auf die meisten Menschen passen, die ich kenne?',
  },
  'outcome-bias': {
    name: 'Ergebnisverzerrung',
    definition: 'Eine Entscheidung danach beurteilen, wie sie ausgegangen ist, statt danach, was man damals wusste.',
    scenario:
      'Johanna steckt auf den Tipp eines Freundes ihr gesamtes Erspartes in eine einzige riskante Aktie, und die verdreifacht sich. Ihre Freunde loben die Entscheidung als klug.',
    options: ['Ergebnisverzerrung', 'Survivorship Bias', 'Spielerfehlschluss'],
    explanation:
      'Das Ergebnis war gut, aber die Entscheidung war ein Glücksspiel, mit denselben Informationen in beiden Fällen. Auf schlechte Entscheidungen können gute Ergebnisse folgen, und umgekehrt.',
    counterMove: 'Frag dich: Würde das noch wie eine gute Entscheidung aussehen, wenn es schiefgegangen wäre?',
  },
  'illusory-truth-effect': {
    name: 'Wahrheitseffekt',
    definition: 'Eine Behauptung eher glauben, nachdem wir sie wiederholt gehört haben.',
    scenario:
      'Kai hat die Behauptung „Wir nutzen nur 10 % unseres Gehirns“ in mehreren Videos gesehen. Kai kennt keine Quelle dafür, aber inzwischen erscheint sie ganz offensichtlich richtig.',
    options: ['Verfügbarkeitsheuristik', 'Wahrheitseffekt', 'Autoritätsheuristik'],
    explanation:
      'Wiederholung macht eine Aussage vertraut, und Vertrautheit fühlt sich wie Wahrheit an. Die 10-%-Behauptung ist ein Mythos.',
    counterMove: 'Frag dich: Weiß ich, warum das stimmt, oder habe ich es nur oft gehört?',
  },
  'availability-heuristic-review': {
    name: 'Verfügbarkeitsheuristik',
    definition: 'Einschätzen, wie wahrscheinlich etwas ist, danach, wie leicht uns Beispiele einfallen.',
    scenario:
      'Nachdem Ines von einem Einbruch bei den Nachbarn gehört hat, schätzt sie Einbrüche in ihrer Gegend als viel häufiger ein, als die Polizeistatistik zeigt.',
    options: ['Ankereffekt', 'Ergebnisverzerrung', 'Verfügbarkeitsheuristik'],
    explanation:
      'Eine einzige anschauliche, frische Geschichte hat Einbrüche leicht vorstellbar gemacht, deshalb wirkten sie häufiger, als sie sind.',
    counterMove: 'Frag dich: Was sagen die tatsächlichen Zahlen, nicht die einprägsamen Beispiele?',
  },
  'bandwagon-effect': {
    name: 'Mitläufereffekt',
    definition: 'Eine Wahl oder Überzeugung übernehmen, weil viele andere es getan haben.',
    scenario:
      'Zwei Restaurants liegen nebeneinander. Vor dem einen steht eine lange Schlange, das andere ist leer. Nadine stellt sich in die Schlange, ohne die Speisekarte oder Bewertungen anzusehen.',
    options: ['Status-quo-Verzerrung', 'Halo-Effekt', 'Mitläufereffekt'],
    explanation:
      'Eine Menschenmenge kann ein nützliches Signal sein, aber sie kann auch nur bedeuten, dass andere ebenfalls der Menge gefolgt sind. Nadine hat sonst nichts geprüft.',
    counterMove: 'Frag dich: Was weiß ich darüber, außer wie viele Leute es gewählt haben?',
  },
  'spotlight-effect': {
    name: 'Spotlight-Effekt',
    definition: 'Überschätzen, wie sehr andere unser Aussehen und unsere Missgeschicke bemerken.',
    scenario:
      'Leon verschüttet vor einem Meeting Kaffee auf sein Hemd und ist die ganze Stunde überzeugt, dass alle auf den Fleck starren. Hinterher erinnert sich niemand daran.',
    options: ['Spotlight-Effekt', 'Fluch des Wissens', 'Negativitätseffekt'],
    explanation:
      'Wir stehen im Mittelpunkt unserer eigenen Aufmerksamkeit und nehmen an, dass wir auch im Mittelpunkt der Aufmerksamkeit anderer stehen. Studien zeigen, dass Menschen ungefähr doppelt so stark überschätzen, wie sehr sie auffallen.',
    counterMove: 'Frag dich: Wie sehr ist es mir aufgefallen, als das zuletzt jemand anderem passiert ist?',
  },
  'ikea-effect': {
    name: 'IKEA-Effekt',
    definition: 'Dinge höher schätzen, weil wir sie selbst gemacht haben.',
    scenario:
      'Nach zwei Stunden Aufbau eines leicht wackeligen Bücherregals schätzt Anna es mehr als ein stabileres aus dem Laden und würde es nicht für das verkaufen, was sie bezahlt hat.',
    options: ['Versunkene-Kosten-Falle', 'IKEA-Effekt', 'Status-quo-Verzerrung'],
    explanation:
      'Wenn wir etwas erfolgreich selbst bauen, steigt sein Wert für uns, über das hinaus, was es jemand anderem wert wäre.',
    counterMove: 'Frag dich: Würde ich das genauso schätzen, wenn jemand anderes es gemacht hätte?',
  },
  'conjunction-fallacy': {
    name: 'Konjunktionsfehler',
    definition: 'Eine bestimmte Kombination von Ereignissen für wahrscheinlicher halten als einen ihrer Teile.',
    scenario:
      'Was ist im nächsten Jahr wahrscheinlicher: „ein schweres Erdbeben in Italien“ oder „ein schweres Erdbeben in Italien, das eine Überschwemmung auslöst“? Viele Menschen wählen das zweite.',
    options: ['Verfügbarkeitsheuristik', 'Ankereffekt', 'Konjunktionsfehler'],
    explanation:
      'Jedes Erdbeben, das eine Überschwemmung auslöst, ist auch ein Erdbeben. Das zweite kann also nie wahrscheinlicher sein. Zusätzliche Details machen eine Geschichte anschaulicher, nicht wahrscheinlicher.',
    counterMove: 'Frag dich: Macht dieses zusätzliche Detail es wahrscheinlicher oder nur überzeugender?',
  },
  'negativity-bias': {
    name: 'Negativitätseffekt',
    definition: 'Schlechten Erfahrungen und Informationen mehr Gewicht geben als ebenso guten.',
    scenario:
      'Carla bekommt zu ihrem Vortrag zehn freundliche Kommentare und einen kritischen. Am Abend kann sie nur noch an die Kritik denken.',
    options: ['Negativitätseffekt', 'Spotlight-Effekt', 'Bestätigungsfehler'],
    explanation:
      'Negative Informationen ziehen mehr Aufmerksamkeit auf sich und wiegen schwerer. So kann eine Kritik zehn Komplimente aufwiegen.',
    counterMove: 'Frag dich: Wenn ich Gutes und Schlechtes gleich gewichte, wie sieht das Gesamtbild aus?',
  },
  'naive-realism': {
    name: 'Naiver Realismus',
    definition: 'Annehmen, dass wir die Welt sehen, wie sie wirklich ist, und wer anderer Meinung ist, schlecht informiert oder voreingenommen sein muss.',
    scenario:
      'Zwei Freunde sehen eine knappe Schiedsrichterentscheidung. Jeder ist sicher, dass seine Sicht einfach offensichtlich ist und der andere es nur anders sieht, weil er zur anderen Mannschaft hält.',
    options: ['Falscher Konsensus-Effekt', 'Naiver Realismus', 'Selbstwertdienliche Verzerrung'],
    explanation:
      'Jeder behandelt die eigene Sicht als schlichte Wirklichkeit und erklärt die des anderen weg. Unsere eigene Perspektive bemerken wir selten als Perspektive.',
    counterMove: 'Frag dich: Was müsste ein vernünftiger Mensch glauben, um es andersherum zu sehen?',
  },
  'framing-effect-review': {
    name: 'Framing-Effekt',
    definition: 'Auf dieselbe Information unterschiedlich reagieren, je nachdem, wie sie dargestellt wird.',
    scenario:
      'Kundinnen und Kunden greifen lieber zu Rinderhack mit der Aufschrift „75 % mager“ als zu demselben Hack mit der Aufschrift „25 % Fett“.',
    options: ['Framing-Effekt', 'Halo-Effekt', 'Ankereffekt'],
    explanation:
      'Beide Aufschriften beschreiben dasselbe Fleisch. Es nach dem Guten statt nach dem Schlechten zu beschreiben, hat die Wahl verändert.',
    counterMove: 'Formuliere die Wahl andersherum und prüfe, ob sich deine Antwort ändert.',
  },
  'clustering-illusion': {
    name: 'Clustering-Illusion',
    definition: 'In zufälligen Serien bedeutungsvolle Muster sehen.',
    scenario:
      'Emmas Playlist läuft im Zufallsmodus und spielt drei Lieder derselben Künstlerin hintereinander. Sie beschließt, dass der Zufallsmodus nicht wirklich zufällig ist.',
    options: ['Spielerfehlschluss', 'Bestätigungsfehler', 'Clustering-Illusion'],
    explanation:
      'Zufallsfolgen erzeugen häufiger Serien, als wir erwarten. Ein echter Zufallsmodus wirkt oft weniger zufällig als einer, der Wiederholungen absichtlich vermeidet.',
    counterMove: 'Frag dich: Wie oft würde das rein zufällig passieren?',
  },
  reactance: {
    name: 'Reaktanz',
    definition: 'Uns gegen eine Aufforderung sträuben, weil sie sich wie eine Bedrohung unserer Freiheit anfühlt.',
    scenario:
      'Ein Schild sagt: „Ab hier absolut keine Handys.“ Ben, der sein Handy gar nicht benutzen wollte, verspürt plötzlich den starken Drang, draufzuschauen.',
    options: ['Reaktanz', 'Status-quo-Verzerrung', 'Mitläufereffekt'],
    explanation:
      'Wenn man uns sagt, dass wir etwas nicht dürfen, kann es reizvoller werden, als Weg, uns die Freiheit der Wahl zurückzuholen.',
    counterMove: 'Frag dich: Will ich das wirklich, oder mag ich nur kein Nein?',
  },
  'third-person-effect': {
    name: 'Third-Person-Effekt',
    definition: 'Glauben, dass Medienbotschaften andere stärker beeinflussen als uns selbst.',
    scenario:
      'Nach einer Welle schicker Werbung für einen neuen Energydrink sagt Tom, seine Freunde würden von der Werbung manipuliert, aber auf ihn habe sie keine Wirkung.',
    options: ['Halo-Effekt', 'Third-Person-Effekt', 'Reaktanz'],
    explanation:
      'Wir halten andere meist für leichter beeinflussbar als uns selbst. Dadurch sind wir gegenüber denselben Botschaften weniger auf der Hut.',
    counterMove: 'Frag dich: Wenn diese Werbung bei anderen wirkt, warum sollte sie bei mir nicht wirken?',
  },
  'false-memory': {
    name: 'Falsche Erinnerung',
    definition: 'Sich sicher an Ereignisse erinnern, die nie passiert sind oder anders passiert sind.',
    scenario:
      'Jahre später wissen zwei Geschwister beide noch lebhaft, dass sie es waren, die den entlaufenen Familienhund gefunden haben. Nur eines von beiden kann recht haben.',
    options: ['Rückschaufehler', 'Selbstwertdienliche Verzerrung', 'Falsche Erinnerung'],
    explanation:
      'Erinnerungen werden bei jedem Abrufen neu zusammengesetzt. Deshalb kann auch eine lebhafte, sichere Erinnerung falsch sein.',
    counterMove: 'Frag dich: Gibt es eine Aufzeichnung, mit der sich diese Erinnerung überprüfen lässt?',
  },
  suggestibility: {
    name: 'Suggestibilität',
    definition: 'Suggestivfragen oder spätere Informationen verändern lassen, woran wir uns erinnern.',
    scenario:
      'Nach einem Video von einem Autounfall erinnern sich Menschen, die gefragt werden „Wie schnell fuhren die Autos, als sie ineinanderkrachten?“, an höhere Geschwindigkeiten, und manche erinnern sich an Glasscherben, die es nie gab.',
    options: ['Suggestibilität', 'Fluch des Wissens', 'Status-quo-Verzerrung'],
    explanation:
      'Das Wort „ineinanderkrachten“ hat die Erinnerung selbst verändert, nicht nur die Antwort. Was wir später hören, kann still umschreiben, was wir gesehen zu haben glauben.',
    counterMove: 'Frag dich: Könnte die Art, wie ich gefragt wurde, meine Erinnerung geprägt haben?',
  },
  'in-group-favoritism': {
    name: 'Eigengruppenfavorisierung',
    definition: 'Menschen aus unserer eigenen Gruppe bevorzugen, selbst wenn die Gruppen willkürlich sind.',
    scenario:
      'Freiwillige werden per Münzwurf in zwei Teams aufgeteilt. Sollen sie eine Prämie verteilen, geben die meisten ihrem eigenen Team mehr, obwohl sie niemanden aus beiden Teams je getroffen haben.',
    options: ['Mitläufereffekt', 'Eigengruppenfavorisierung', 'Falscher Konsensus-Effekt'],
    explanation:
      'Ein per Münzwurf zugeteiltes Team hat gereicht, damit Menschen „uns“ gegenüber „denen“ bevorzugen.',
    counterMove: 'Frag dich: Würde ich genauso entscheiden, wenn diese Person im anderen Team wäre?',
  },
  'survivorship-bias-review': {
    name: 'Survivorship Bias',
    definition: 'Schlüsse nur aus den Fällen ziehen, die es geschafft haben.',
    scenario:
      'Ein Altbau-Fan sagt, vor hundert Jahren habe man besser gebaut, und zeigt auf die soliden alten Häuser, die in der Stadt noch stehen.',
    options: ['Rückschaufehler', 'Survivorship Bias', 'Halo-Effekt'],
    explanation:
      'Die schlecht gebauten Häuser aus dieser Zeit sind größtenteils abgerissen. Übrig und sichtbar sind nur die besten.',
    counterMove: 'Frag dich: Wer hat dasselbe versucht und ist gescheitert, und warum sehe ich diese Leute nicht?',
  },
  'loss-aversion': {
    name: 'Verlustaversion',
    definition: 'Einen Verlust stärker empfinden als einen gleich großen Gewinn.',
    scenario:
      'Ben wird ein Münzwurf angeboten: Bei Kopf gewinnt er 120 Euro, bei Zahl verliert er 100 Euro. Die Chancen sprechen für ihn, aber er lehnt ab, weil ein Verlust von 100 Euro zu sehr wehtun würde.',
    options: ['Framing-Effekt', 'Verlustaversion', 'Status-quo-Verzerrung'],
    explanation:
      'Ein Verlust von 100 Euro fühlt sich für Ben größer an als ein Gewinn von 120 Euro. Deshalb lehnt er eine Wette ab, die zu seinen Gunsten steht.',
    counterMove: 'Frag dich: Wenn ich solche Wetten viele Male eingehe, liege ich dann am Ende vorn?',
  },
  'endowment-effect': {
    name: 'Besitztumseffekt',
    definition: 'Etwas mehr wert finden, nur weil es uns gehört.',
    scenario:
      'Rosa hat eine Konzertkarte geschenkt bekommen. Sie würde nie mehr als 40 Euro für so eine Karte zahlen, lehnt aber ein Angebot von 90 Euro für ihre ab.',
    options: ['Versunkene-Kosten-Falle', 'Ankereffekt', 'Besitztumseffekt'],
    explanation:
      'Der Besitz hat die Karte in Rosas Augen wertvoller gemacht. Verkaufen fühlt sich wie ein Verlust an, deshalb verlangt sie viel mehr, als sie selbst zahlen würde.',
    counterMove: 'Frag dich: Wenn mir das nicht gehören würde, wie viel würde ich dafür zahlen?',
  },
  'decoy-effect': {
    name: 'Decoy-Effekt',
    definition: 'Die Wahl zwischen zwei Optionen ändern, wenn eine klar schlechtere dritte Option dazukommt.',
    scenario:
      'Ein Kino verkauft kleines Popcorn für 3 Euro und großes für 7 Euro. Kaum jemand kauft das große. Dann kommt ein mittleres für 6,50 Euro dazu, und das große verkauft sich plötzlich viel besser, obwohl fast niemand das mittlere nimmt.',
    options: ['Decoy-Effekt', 'Ankereffekt', 'Mitläufereffekt'],
    explanation:
      'Das mittlere Popcorn ist nur dazu da, das große wie ein Schnäppchen aussehen zu lassen. Es hat verändert, welche der beiden ursprünglichen Optionen die Leute wählen.',
    counterMove: 'Streich die Option, die du nie wählen würdest, und entscheide dann zwischen den übrigen.',
  },
  'mere-exposure-effect': {
    name: 'Mere-Exposure-Effekt',
    definition: 'Etwas mehr mögen, nur weil wir es oft gesehen oder gehört haben.',
    scenario:
      'Murat fand einen neuen Song im Radio langweilig. Nachdem er ihn einen Monat lang in Läden und in der Werbung gehört hat, ertappt er sich beim Mitsummen und sagt jetzt, dass er ihn mag.',
    options: ['Wahrheitseffekt', 'Mere-Exposure-Effekt', 'Mitläufereffekt'],
    explanation:
      'Am Song hat sich nichts geändert. Allein das wiederholte Hören hat ihn vertraut gemacht, und Vertrautes fühlt sich gut an.',
    counterMove: 'Frag dich: Mag ich das wirklich, oder habe ich es nur oft gesehen?',
  },
  'peak-end-rule': {
    name: 'Peak-End-Regel',
    definition: 'Ein Erlebnis vor allem nach seinem intensivsten Moment und seinem Ende beurteilen.',
    scenario:
      'Eine Familie verbringt eine meist verregnete, langweilige Woche an der Ostsee. Am letzten Abend sehen sie einen traumhaften Sonnenuntergang. Zu Hause nennen alle es einen tollen Urlaub.',
    options: ['Rückschaufehler', 'Negativitätseffekt', 'Peak-End-Regel'],
    explanation:
      'Die Erinnerung hat dem schönsten Moment und dem Ende besonders viel Gewicht gegeben. Die vielen öden Tage zählten kaum.',
    counterMove: 'Frag dich: Wie hat es sich Tag für Tag angefühlt, nicht nur am Höhepunkt und am Ende?',
  },
  'overconfidence-effect': {
    name: 'Overconfidence-Effekt',
    definition: 'Uns unserer Urteile sicherer sein, als unsere Trefferquote es rechtfertigt.',
    scenario:
      'In einem Quiz markiert Tanja jede Antwort, bei der sie sich „zu 99 % sicher“ ist. Danach stellt sie fest, dass etwa jede fünfte dieser Antworten falsch war.',
    options: ['Overconfidence-Effekt', 'Fluch des Wissens', 'Verzerrungsblindheit'],
    explanation:
      'Wäre Tanjas Einschätzung gut kalibriert, wären etwa 99 von 100 dieser Antworten richtig. Ihre Sicherheit lag weit über ihrer Trefferquote.',
    counterMove: 'Halte deine Vorhersagen fest und prüfe, wie oft „sicher“ tatsächlich gestimmt hat.',
  },
  'halo-effect-review': {
    name: 'Halo-Effekt',
    definition: 'Einen guten Eindruck auf unser Urteil über ganz andere Eigenschaften abfärben lassen.',
    scenario:
      'Ein Restaurant hat eine schöne Einrichtung und freundliches Personal. Die Gäste bewerten das Essen als hervorragend, obwohl ein Blindtest später zeigt, dass es nur durchschnittlich ist.',
    options: ['Autoritätsheuristik', 'Halo-Effekt', 'Mitläufereffekt'],
    explanation:
      'Der angenehme Raum und der gute Service haben auf das Essen abgefärbt. Die Gäste haben es beurteilt, als hätte es dieselben Vorzüge.',
    counterMove: 'Bewerte jede Eigenschaft einzeln und nur anhand der Belege für genau diese Eigenschaft.',
  },
  'illusion-of-control': {
    name: 'Kontrollillusion',
    definition: 'Glauben, wir könnten Ergebnisse beeinflussen, die in Wahrheit vom Zufall abhängen.',
    scenario:
      'Beim Würfeln wirft Leon fest, wenn er eine hohe Zahl braucht, und sanft, wenn er eine niedrige braucht. Er ist sicher, dass das hilft.',
    options: ['Spielerfehlschluss', 'Clustering-Illusion', 'Kontrollillusion'],
    explanation:
      'Wie Leon wirft, hat keinen Einfluss auf einen fairen Würfel. Wer selbst aktiv mitmacht, hält Zufall leicht für Können.',
    counterMove: 'Frag dich: Wäre das Ergebnis anders, wenn jemand anderes das für mich täte?',
  },
  'regression-fallacy': {
    name: 'Regressionsfehlschluss',
    definition: 'Einer Ursache eine Veränderung zuschreiben, die nur eine Rückkehr zum Normalen war.',
    scenario:
      'Ein Trainer brüllt seine Mannschaft nach dem schlechtesten Spiel der Saison an. Im nächsten Spiel läuft es besser, und der Trainer folgert, dass Anbrüllen wirkt.',
    options: ['Regressionsfehlschluss', 'Ergebnisverzerrung', 'Selbstwertdienliche Verzerrung'],
    explanation:
      'Auf ein ungewöhnlich schlechtes Spiel folgt meist ein normaleres, mit oder ohne Brüllen. Die Verbesserung wäre wahrscheinlich sowieso gekommen.',
    counterMove: 'Frag dich: War der Ausgangspunkt ungewöhnlich, und hätte es sich sowieso wieder eingependelt?',
  },
  'scope-insensitivity': {
    name: 'Umfangsunempfindlichkeit',
    definition: 'Nicht daran anpassen, wie sehr uns etwas kümmert, wie groß das Problem ist.',
    scenario:
      'Eine Gruppe wird gefragt, wie viel sie spenden würde, um 2.000 Vögel nach einer Ölpest zu retten. Eine andere wird nach 200.000 Vögeln gefragt. Beide Gruppen bieten etwa denselben Betrag.',
    options: ['Basisratenfehler', 'Umfangsunempfindlichkeit', 'Ankereffekt'],
    explanation:
      'Hundertmal so viele Vögel haben kaum verändert, was die Leute geben würden. Das Gefühl reagiert auf ein Bild, nicht auf die Zahl.',
    counterMove: 'Frag dich: Wenn die Zahl zehnmal größer oder kleiner wäre, müsste sich meine Antwort dann ändern?',
  },
  'present-bias': {
    name: 'Gegenwartspräferenz',
    definition: 'Belohnungen im Jetzt zu viel Gewicht geben gegenüber größeren Belohnungen später.',
    scenario:
      'Im Januar sagt Nina, dass sie ab März sparen wird. Als der März kommt, gibt sie das Geld lieber jetzt aus und plant, ab Juni zu sparen.',
    options: ['Planungsfehlschluss', 'Status-quo-Verzerrung', 'Gegenwartspräferenz'],
    explanation:
      'Aus der Ferne wirkt der spätere Nutzen lohnend. Sobald die Kosten heute anfallen, gewinnt wieder die Gegenwart.',
    counterMove: 'Entscheide im Voraus und mach es automatisch, damit das „Jetzt“ nicht mitreden kann.',
  },
  'omission-bias': {
    name: 'Unterlassungseffekt',
    definition: 'Schaden durch Handeln für schlimmer halten als gleich großen Schaden durch Nichtstun.',
    scenario:
      'Eine Mutter lässt eine Impfung aus, die ein winziges Risiko für Nebenwirkungen hat, obwohl ohne Impfung das Risiko der Krankheit selbst viel größer ist.',
    options: ['Unterlassungseffekt', 'Null-Risiko-Bias', 'Negativitätseffekt'],
    explanation:
      'Schaden durch Handeln fühlt sich wie eigene Schuld an, Schaden durch Nichtstun wie Pech. Deshalb wurde das größere Risiko des Nichtstuns in Kauf genommen.',
    counterMove: 'Vergleiche die Folgen von Handeln und Nichthandeln, als wären beides Entscheidungen.',
  },
  'ambiguity-aversion': {
    name: 'Ambiguitätsaversion',
    definition: 'Bekannte Risiken unbekannten vorziehen, auch wenn das Unbekannte besser sein könnte.',
    scenario:
      'Glas A enthält 50 rote und 50 blaue Murmeln. Glas B enthält 100 Murmeln in unbekannter Mischung. Sollen sie auf Rot wetten, wählen die meisten Glas A, und sollen sie auf Blau wetten, wählen sie ebenfalls Glas A.',
    options: ['Verlustaversion', 'Status-quo-Verzerrung', 'Ambiguitätsaversion'],
    explanation:
      'Dass jemand bei beiden Wetten Glas A wählt, lässt sich mit keiner Annahme über die Mischung erklären. Die Leute meiden einfach Chancen, die sie nicht sehen können.',
    counterMove: 'Frag dich: Meide ich das, weil es schlechter ist, oder nur, weil ich weniger darüber weiß?',
  },
  'gamblers-fallacy-review': {
    name: 'Spielerfehlschluss',
    definition: 'Glauben, dass vergangene Zufallsereignisse die Chancen künftiger verändern.',
    scenario:
      'Ein Paar hat drei Töchter. Beim vierten Kind erzählen sie Freunden, dass es „diesmal bestimmt ein Junge“ wird.',
    options: ['Spielerfehlschluss', 'Clustering-Illusion', 'Rückschaufehler'],
    explanation:
      'Jede Geburt ist ungefähr 50 zu 50, egal was vorher war. Die älteren Kinder machen einen Jungen nicht „fällig“.',
    counterMove: 'Frag dich: Hat dieser Vorgang irgendein Gedächtnis für frühere Ergebnisse?',
  },
  'certainty-effect': {
    name: 'Sicherheitseffekt',
    definition: 'Etwas Sicheres überbewerten im Vergleich zu etwas, das nur sehr wahrscheinlich ist.',
    scenario:
      'Menschen zahlen viel mehr, um ein Risiko von 1 % auf 0 % zu senken als von 4 % auf 3 %, obwohl das Risiko in beiden Fällen um gleich viel sinkt.',
    options: ['Framing-Effekt', 'Sicherheitseffekt', 'Basisratenfehler'],
    explanation:
      'Das letzte bisschen Risiko loszuwerden, fühlt sich besonders an. Derselbe Rückgang um einen Prozentpunkt an anderer Stelle scheint kaum Geld wert.',
    counterMove: 'Vergleiche die Größe jeder Veränderung, nicht ob sie bei null oder hundert endet.',
  },
  'mental-accounting': {
    name: 'Mentale Buchführung',
    definition: 'Geld unterschiedlich behandeln, je nachdem, woher es kommt oder wofür wir es vorgesehen haben.',
    scenario:
      'Kai hat Schulden auf seiner Kreditkarte, für die er 20 % Zinsen zahlt. Als er 500 Euro Steuererstattung bekommt, gibt er sie für ein Wochenende weg aus, weil es sich wie „Bonusgeld“ anfühlt.',
    options: ['Gegenwartspräferenz', 'Versunkene-Kosten-Falle', 'Mentale Buchführung'],
    explanation:
      'Ein Euro ist ein Euro. Kai hat die Erstattung unter „Spaß“ verbucht, statt damit teure Schulden abzuzahlen.',
    counterMove: 'Frag dich: Würde ich es genauso ausgeben, wenn es von meinem normalen Gehalt käme?',
  },
  'projection-bias': {
    name: 'Projektionsverzerrung',
    definition: 'Annehmen, dass unsere künftigen Vorlieben und Bedürfnisse dem entsprechen, wie wir uns gerade fühlen.',
    scenario:
      'Anna geht mit leerem Magen einkaufen und füllt ihren Wagen mit Snacks. Das meiste liegt Wochen später noch im Schrank.',
    options: ['Projektionsverzerrung', 'Gegenwartspräferenz', 'Planungsfehlschluss'],
    explanation:
      'Anna hat für die hungrige Person eingekauft, die sie im Laden war, nicht für die Person, die zu Hause essen würde.',
    counterMove: 'Frag dich: Will ich das auch noch, wenn ich nicht müde, hungrig oder aufgeregt bin?',
  },
  'hot-cold-empathy-gap': {
    name: 'Heiß-Kalt-Empathielücke',
    definition: 'Unterschätzen, wie stark starke Gefühle unser Verhalten verändern.',
    scenario:
      'Ruhig und satt nach dem Mittagessen verspricht Robert, dass er auf der Party heute Abend das Dessertbuffet nicht anrühren wird. Um 21 Uhr isst er sein drittes Stück Kuchen.',
    options: ['Restraint Bias', 'Heiß-Kalt-Empathielücke', 'Optimismus-Verzerrung'],
    explanation:
      'In ruhigem Zustand konnte sich Robert nicht vorstellen, wie stark das Verlangen sein würde. Er hat für die falsche Version von sich selbst geplant.',
    counterMove: 'Plane dafür, wie du dich im Moment selbst fühlen wirst, nicht dafür, wie du dich beim Planen fühlst.',
  },
  'affect-heuristic': {
    name: 'Affektheuristik',
    definition: 'Unser Gefühl gegenüber etwas bestimmen lassen, wie wir seine Risiken und seinen Nutzen beurteilen.',
    scenario:
      'Mia liebt ihre Café-Kette um die Ecke und mag einen neuen Energydrink nicht. Nach der Gesundheit gefragt, hält sie den Kaffee für risikoarm und nützlich und den Drink für das Gegenteil, obwohl beide ähnlich viel Koffein enthalten.',
    options: ['Halo-Effekt', 'Bestätigungsfehler', 'Affektheuristik'],
    explanation:
      'Ein gutes Gefühl ließ die Risiken klein und den Nutzen groß erscheinen; ein schlechtes Gefühl bewirkte das Gegenteil. Die Fakten haben nicht entschieden.',
    counterMove: 'Beurteile Risiken und Nutzen getrennt, jeweils mit ihren eigenen Belegen.',
  },
  'representativeness-heuristic': {
    name: 'Repräsentativitätsheuristik',
    definition: 'Die Wahrscheinlichkeit danach beurteilen, wie sehr etwas einem typischen Fall ähnelt.',
    scenario:
      'Sophie ist still und liebt Gedichte. Auf die Frage, ob sie eher Bibliothekarin oder Verkäuferin ist, sagen die meisten Bibliothekarin, obwohl es um ein Vielfaches mehr Verkäuferinnen gibt.',
    options: ['Repräsentativitätsheuristik', 'Halo-Effekt', 'Barnum-Effekt'],
    explanation:
      'Sophie passt zum Bild einer Bibliothekarin, deshalb fühlt sich diese Antwort richtig an. Wie häufig jeder Beruf ist, wurde kaum bedacht.',
    counterMove: 'Frag dich: Wie wahrscheinlich war jede Möglichkeit, bevor ich die Beschreibung kannte?',
  },
  'planning-fallacy-review': {
    name: 'Planungsfehlschluss',
    definition: 'Unterschätzen, wie lange unsere eigenen Aufgaben dauern, auch wenn wir schon oft zu spät waren.',
    scenario:
      'Jedes Jahr will Elias seine Steuererklärung an einem Abend erledigen. Jedes Jahr kostet sie ihn fast ein ganzes Wochenende. Auch dieses Jahr plant er wieder einen Abend ein.',
    options: ['Planungsfehlschluss', 'Overconfidence-Effekt', 'Gegenwartspräferenz'],
    explanation:
      'Elias plant vom besten Fall für die diesjährige Aufgabe aus und übergeht, wie lange es bei ihm tatsächlich immer gedauert hat.',
    counterMove: 'Geh davon aus, wie lange ähnliche Aufgaben wirklich gedauert haben, und passe dann an.',
  },
  'law-of-small-numbers': {
    name: 'Gesetz der kleinen Zahlen',
    definition: 'Aus zu wenigen Beispielen feste Schlüsse ziehen.',
    scenario:
      'Ein neues Restaurant bekommt in der ersten Woche drei Fünf-Sterne-Bewertungen. Niklas erzählt allen, dass es das beste Restaurant der Stadt ist.',
    options: ['Mitläufereffekt', 'Gesetz der kleinen Zahlen', 'Halo-Effekt'],
    explanation:
      'Drei Bewertungen können leicht von Freunden stammen oder Glück sein. Kleine Stichproben schwanken stark und sagen wenig über die lange Sicht.',
    counterMove: 'Frag dich: Auf wie vielen Fällen beruht das, und könnte Zufall es erklären?',
  },
  'illusory-correlation': {
    name: 'Illusorische Korrelation',
    definition: 'Einen Zusammenhang zwischen zwei Dingen sehen, die in Wahrheit nichts miteinander zu tun haben.',
    scenario:
      'Die Pflegekräfte einer Station sind sicher, dass bei Vollmond mehr Babys geboren werden. Die Daten des Krankenhauses zeigen keinen Unterschied.',
    options: ['Verfügbarkeitsheuristik', 'Spielerfehlschluss', 'Illusorische Korrelation'],
    explanation:
      'Hektische Nächte bei Vollmond bleiben im Gedächtnis, hektische Nächte ohne Vollmond werden vergessen. So scheint es eine Verbindung zu geben, wo keine ist.',
    counterMove: 'Zähl alle vier Fälle: mit und ohne Ursache, mit und ohne Wirkung.',
  },
  'belief-perseverance': {
    name: 'Perseveranzeffekt',
    definition: 'An einer Überzeugung festhalten, auch nachdem die Belege dafür widerlegt wurden.',
    scenario:
      'Studierenden wird gesagt, dass sie bei einer Aufgabe sehr gut abgeschnitten haben. Später erfahren sie, dass die Ergebnisse erfunden waren. Trotzdem glauben sie weiter, dass sie darin besonders gut sind.',
    options: ['Perseveranzeffekt', 'Selbstwertdienliche Verzerrung', 'Ankereffekt'],
    explanation:
      'Die Studierenden hatten sich Gründe rund um die falsche Rückmeldung zurechtgelegt. Als der Beleg wegfiel, blieb die Überzeugung stehen.',
    counterMove: 'Frag dich: Würde ich das glauben, wenn ich diesen Beleg nie gesehen hätte?',
  },
  'effort-justification': {
    name: 'Aufwandsrechtfertigung',
    definition: 'Etwas mehr wert finden, weil es uns viel Mühe oder Leid gekostet hat.',
    scenario:
      'Vereinsmitglieder, die ein hartes, peinliches Aufnahmeritual hinter sich haben, finden ein langweiliges Vereinstreffen interessanter als Mitglieder, die ohne Ritual beigetreten sind.',
    options: ['Versunkene-Kosten-Falle', 'Aufwandsrechtfertigung', 'IKEA-Effekt'],
    explanation:
      'Nach einem hohen Preis für die Aufnahme ist es unangenehm zuzugeben, dass der Verein langweilig ist. Deshalb schätzen die Mitglieder ihn höher.',
    counterMove: 'Frag dich: Würde ich das genauso bewerten, wenn es leicht zu bekommen gewesen wäre?',
  },
  'choice-supportive-bias': {
    name: 'Choice-Supportive Bias',
    definition: 'Unsere früheren Entscheidungen besser in Erinnerung haben, als sie waren.',
    scenario:
      'Ein Jahr nachdem Lina zwischen zwei Jobangeboten gewählt hat, erinnert sie sich, dass ihr Job das bessere Gehalt hatte und der andere einen langen Arbeitsweg. Beides stimmt nicht.',
    options: ['Rückschaufehler', 'Selbstwertdienliche Verzerrung', 'Choice-Supportive Bias'],
    explanation:
      'Linas Gedächtnis hat ihrer Wahl gute Eigenschaften zugeschrieben und die abgelehnte Option mit schlechten beladen.',
    counterMove: 'Schreib bei der Entscheidung die Vor- und Nachteile auf und lies sie später noch einmal.',
  },
  'rosy-retrospection': {
    name: 'Rosige Rückschau',
    definition: 'Vergangene Ereignisse angenehmer in Erinnerung haben, als sie sich damals angefühlt haben.',
    scenario:
      'Während einer Radtour berichten die Teilnehmer von Regen, schmerzenden Beinen und Streit. Wochen später beschreiben sie die Tour als wunderbar und können sich kaum an die schlechten Seiten erinnern.',
    options: ['Rosige Rückschau', 'Peak-End-Regel', 'Falsche Erinnerung'],
    explanation:
      'Die alltäglichen Unannehmlichkeiten sind schneller aus der Erinnerung verschwunden als die schönen Momente. Deshalb sieht die Tour im Rückblick besser aus.',
    counterMove: 'Schau dir Notizen oder Nachrichten von damals an, nicht nur deine Erinnerung.',
  },
  'hindsight-bias-review': {
    name: 'Rückschaufehler',
    definition: 'Nachdem etwas passiert ist, glauben, wir hätten es kommen sehen.',
    scenario:
      'Vor einem großen Spiel sagt Zoe, dass es in beide Richtungen ausgehen kann. Nachdem der Außenseiter gewinnt, erzählt sie Freunden, sie habe immer gewusst, dass er es schafft.',
    options: ['Choice-Supportive Bias', 'Ergebnisverzerrung', 'Rückschaufehler'],
    explanation:
      'Das Ergebnis zu kennen, ließ es offensichtlich wirken, und Zoe hat ihre Erinnerung daran umgeschrieben, wie unsicher sie gewesen war.',
    counterMove: 'Schreib Vorhersagen auf, bevor du den Ausgang kennst, und vergleiche dann.',
  },
  'illusion-of-explanatory-depth': {
    name: 'Illusion der Erklärungstiefe',
    definition: 'Glauben, wir verstünden genauer, wie etwas funktioniert, als wir es tun.',
    scenario:
      'Gefragt, wie gut er einen Reißverschluss versteht, sagt Finn 6 von 7. Als er Schritt für Schritt erklären soll, wie er funktioniert, kommt er ins Stocken und senkt seine Bewertung auf 2.',
    options: ['Overconfidence-Effekt', 'Fluch des Wissens', 'Illusion der Erklärungstiefe'],
    explanation:
      'Mit einem Reißverschluss vertraut zu sein, fühlte sich wie Verständnis an. Der Versuch, ihn zu erklären, zeigte, wie dünn dieses Wissen war.',
    counterMove: 'Versuch, es Schritt für Schritt laut oder auf Papier zu erklären, bevor du dein Verständnis bewertest.',
  },
  'illusion-of-transparency': {
    name: 'Transparenzillusion',
    definition: 'Überschätzen, wie deutlich andere unsere Gedanken und Gefühle sehen können.',
    scenario:
      'Vor einer Rede zittern Ivys Hände und ihr Herz rast. Danach ist sie sicher, dass das Publikum gesehen hat, wie nervös sie war. Die meisten haben nichts bemerkt.',
    options: ['Transparenzillusion', 'Negativitätseffekt', 'Falscher Konsensus-Effekt'],
    explanation:
      'Ivy hat ihre Nervosität so stark gespürt, dass sie annahm, man könne sie sehen. Innere Zustände dringen viel weniger nach außen, als wir denken.',
    counterMove: 'Frag dich: Was konnten andere tatsächlich sehen, im Unterschied zu dem, was ich gefühlt habe?',
  },
  'actor-observer-bias': {
    name: 'Akteur-Beobachter-Verzerrung',
    definition: 'Unsere eigenen Fehler mit der Situation erklären, die Fehler anderer aber mit ihrem Charakter.',
    scenario:
      'Wenn Oliver zu spät kommt, liegt es am Verkehr. Wenn seine Kollegin zu spät kommt, hält Oliver sie einfach für unorganisiert.',
    options: ['Selbstwertdienliche Verzerrung', 'Akteur-Beobachter-Verzerrung', 'Halo-Effekt'],
    explanation:
      'Oliver sieht die Umstände hinter seiner eigenen Verspätung, bei ihr aber nur die Person. Dieselbe Handlung bekommt zwei verschiedene Erklärungen.',
    counterMove: 'Frag dich: Welche Ausrede hätte ich, wenn ich genau dasselbe getan hätte?',
  },
  'just-world-hypothesis': {
    name: 'Glaube an eine gerechte Welt',
    definition: 'Annehmen, dass Menschen im Allgemeinen bekommen, was sie verdienen.',
    scenario:
      'Als Paul hört, dass einer Nachbarin das Fahrrad gestohlen wurde, denkt er zuerst, dass sie wohl unvorsichtig war, obwohl sie es ordentlich abgeschlossen hatte.',
    options: ['Fundamentaler Attributionsfehler', 'Rückschaufehler', 'Glaube an eine gerechte Welt'],
    explanation:
      'Der Glaube, dass schlimme Dinge nur Unvorsichtigen passieren, lässt die Welt sicherer wirken. Deshalb hat Paul nach einem Fehler gesucht, den es nicht gab.',
    counterMove: 'Frag dich: Hätte das auch jemandem passieren können, der alles richtig gemacht hat?',
  },
  'out-group-homogeneity': {
    name: 'Fremdgruppenhomogenität',
    definition: 'Mitglieder anderer Gruppen für ähnlicher halten als Mitglieder der eigenen.',
    scenario:
      'Studierende einer Hochschule beschreiben ihre Kommilitonen als sehr unterschiedlich, die Studierenden der rivalisierenden Hochschule aber als „alle vom selben Typ“.',
    options: ['Fremdgruppenhomogenität', 'Falscher Konsensus-Effekt', 'Mitläufereffekt'],
    explanation:
      'In der eigenen Gruppe kennen wir viele Menschen und sehen ihre Unterschiede. Bei Außenstehenden sehen wir eher das Etikett als die Einzelnen.',
    counterMove: 'Frag dich: Wie viele Menschen aus dieser Gruppe kenne ich wirklich gut?',
  },
  'reactive-devaluation': {
    name: 'Reaktive Abwertung',
    definition: 'Einen Vorschlag geringer schätzen, weil er von der Gegenseite kommt.',
    scenario:
      'Zwei Nachbarn streiten über einen gemeinsamen Zaun. Als der eine vorschlägt, die Kosten zu teilen, lehnt der andere das als Trick ab, obwohl er genau das die ganze Zeit wollte.',
    options: ['Reaktanz', 'Belief-Bias', 'Reaktive Abwertung'],
    explanation:
      'Das Angebot selbst war fair. Weil es von der anderen Partei kam, wirkte es verdächtig und weniger wert.',
    counterMove: 'Frag dich: Wie würde ich dieses Angebot bewerten, wenn es von jemandem auf meiner Seite käme?',
  },
  'base-rate-neglect-review': {
    name: 'Basisratenfehler',
    definition: 'Außer Acht lassen, wie häufig etwas insgesamt ist, wenn wir einen Einzelfall beurteilen.',
    scenario:
      'Ein Test für eine seltene Krankheit ist zu 95 % genau. Hugo wird positiv getestet und ist sicher, dass er sie hat, obwohl nur 1 von 1.000 Menschen sie hat. Die meisten positiven Ergebnisse sind also Fehlalarme.',
    options: ['Basisratenfehler', 'Verfügbarkeitsheuristik', 'Repräsentativitätsheuristik'],
    explanation:
      'Wenn eine Krankheit sehr selten ist, liefert selbst ein guter Test viel mehr falsch positive als richtig positive Ergebnisse. Hugo hat nur auf den Test geschaut, nicht darauf, wie selten die Krankheit ist.',
    counterMove: 'Frag dich: Wie häufig ist jede Möglichkeit, bevor ich mir die Details ansehe?',
  },
  'hostile-attribution-bias': {
    name: 'Feindseliger Attributionsfehler',
    definition: 'Unklaren Handlungen anderer eine feindselige Absicht unterstellen.',
    scenario:
      'Jemand rempelt Tim in einem vollen Flur an und verschüttet seinen Kaffee. Tim ist sicher, dass es Absicht war, obwohl der Flur gedrängt voll ist.',
    options: ['Negativitätseffekt', 'Feindseliger Attributionsfehler', 'Spotlight-Effekt'],
    explanation:
      'In einem Gedränge ist ein Versehen die wahrscheinlichste Erklärung. Tim hat die Lücke mit böser Absicht gefüllt.',
    counterMove: 'Frag dich: Was ist die harmloseste Erklärung, und wie wahrscheinlich ist sie?',
  },
  'not-invented-here-bias': {
    name: 'Not-invented-here-Syndrom',
    definition: 'Ideen oder Werkzeuge ablehnen, weil sie von außerhalb der eigenen Gruppe kommen.',
    scenario:
      'Ein Softwareteam baut sechs Monate lang ein eigenes Login-System, obwohl es schon ein gut getestetes kostenloses gibt, denn „wir kennen unseren Code besser“.',
    options: ['IKEA-Effekt', 'Status-quo-Verzerrung', 'Not-invented-here-Syndrom'],
    explanation:
      'Die externe Lösung war gut genug und billiger. Dass sie von außen kam, hat das Team misstrauisch gemacht.',
    counterMove: 'Prüfe Ideen von außen mit denselben Tests, die du für deine eigenen verwenden würdest.',
  },
  'ostrich-effect': {
    name: 'Vogel-Strauß-Effekt',
    definition: 'Informationen meiden, von denen wir schlechte Nachrichten befürchten.',
    scenario:
      'Wenn die Börse fällt, schaut Lucy wochenlang nicht in ihr Depot. Wenn sie steigt, schaut sie jeden Tag nach.',
    options: ['Vogel-Strauß-Effekt', 'Verlustaversion', 'Bestätigungsfehler'],
    explanation:
      'Lucy schaut weg, wenn die Nachricht wehtun könnte. Wegschauen ändert die Zahlen nicht, nur ihre Möglichkeit, darauf zu reagieren.',
    counterMove: 'Leg einen festen Termin zum Nachschauen fest, egal was du zu finden erwartest.',
  },
  'information-bias': {
    name: 'Informationsverzerrung',
    definition: 'Mehr Informationen suchen, auch wenn sie die Entscheidung nicht ändern können.',
    scenario:
      'Jana hat zwei Laptops mit identischer Ausstattung und identischem Preis in die engere Wahl genommen. Sie liest eine weitere Woche lang Testberichte, obwohl sie schon gesagt hat, dass kein Bericht sie umstimmen würde.',
    options: ['Status-quo-Verzerrung', 'Informationsverzerrung', 'Planungsfehlschluss'],
    explanation:
      'Mehr Informationen helfen nur, wenn sie die Wahl ändern könnten. Hier konnten sie das nicht, also hat die zusätzliche Suche nur Zeit gekostet.',
    counterMove: 'Frag dich: Was könnte ich erfahren, das mich anders entscheiden ließe?',
  },
  'restraint-bias': {
    name: 'Restraint Bias',
    definition: 'Überschätzen, wie gut wir Versuchungen widerstehen können.',
    scenario:
      'Überzeugt von seiner Willenskraft legt Marco eine große Tüte Chips auf seinen Schreibtisch, „um zu beweisen, dass er sie nicht isst“. Am Freitag ist die Tüte leer.',
    options: ['Overconfidence-Effekt', 'Gegenwartspräferenz', 'Restraint Bias'],
    explanation:
      'Marco hat seiner Selbstbeherrschung vertraut und sich direkt neben die Versuchung gesetzt. Wer sich seiner Selbstbeherrschung am sichersten ist, setzt sich oft der größten Versuchung aus.',
    counterMove: 'Mach Versuchungen schwer erreichbar, statt dich auf Willenskraft zu verlassen.',
  },
  'hard-easy-effect': {
    name: 'Schwer-leicht-Effekt',
    definition: 'Bei schweren Fragen zu sicher sein und bei leichten zu unsicher.',
    scenario:
      'In einem Quiz fühlt sich Amir bei leichten Fragen unsicher, die er richtig beantwortet, ist sich aber bei den schwersten Fragen ziemlich sicher, die er meistens falsch beantwortet.',
    options: ['Schwer-leicht-Effekt', 'Overconfidence-Effekt', 'Verzerrungsblindheit'],
    explanation:
      'Amirs Sicherheit hat sich nicht nach der Schwierigkeit gerichtet. Sie war zu niedrig, wo er stark war, und zu hoch, wo er schwach war.',
    counterMove: 'Senke bei schweren Fragen deine Sicherheit; bei leichten darfst du ihr etwas mehr trauen.',
  },
  'loss-aversion-review': {
    name: 'Verlustaversion',
    definition: 'Einen Verlust stärker empfinden als einen gleich großen Gewinn.',
    scenario:
      'Ein Laden sagt Kunden, dass sie bei Barzahlung eine Kartengebühr von 2 Euro sparen. Ein anderer Laden nennt denselben Preisunterschied einen Barzahlungsrabatt von 2 Euro. Im ersten Laden zahlen deutlich mehr Leute bar.',
    options: ['Decoy-Effekt', 'Verlustaversion', 'Ankereffekt'],
    explanation:
      'Eine Gebühr fühlt sich an, als würde man 2 Euro verlieren, ein Rabatt, als würde man 2 Euro gewinnen. Der drohende Verlust hat mehr Leute dazu gebracht, anders zu bezahlen.',
    counterMove: 'Frag dich: Wenn ich solche Wetten viele Male eingehe, liege ich dann am Ende vorn?',
  },
  'better-than-average-effect': {
    name: 'Besser-als-der-Durchschnitt-Effekt',
    definition: 'Uns bei den meisten positiven Eigenschaften über dem Durchschnitt einschätzen.',
    scenario:
      'In einer Umfrage halten sich die meisten Autofahrer für sicherer und geschickter als den durchschnittlichen Fahrer.',
    options: ['Besser-als-der-Durchschnitt-Effekt', 'Selbstwertdienliche Verzerrung', 'Falscher Konsensus-Effekt'],
    explanation:
      'Die meisten Menschen können nicht über dem Durchschnitt liegen. Wir kennen unsere eigenen guten Absichten und beurteilen andere nach ihren schlechtesten Momenten.',
    counterMove: 'Frag dich: Welche Belege würde ein neutraler Beobachter nutzen, um mich einzuordnen?',
  },
  'egocentric-bias': {
    name: 'Egozentrische Verzerrung',
    definition: 'Unseren eigenen Anteil an einer gemeinsamen Leistung überschätzen.',
    scenario:
      'In einer WG wird jeder gefragt, welchen Anteil der Hausarbeit er erledigt. Zusammen ergeben die Antworten 150 %.',
    options: ['Spotlight-Effekt', 'Egozentrische Verzerrung', 'Besser-als-der-Durchschnitt-Effekt'],
    explanation:
      'Jeder erinnert sich genau an die eigene Arbeit, sieht aber nur einen Teil dessen, was die anderen tun. Deshalb beanspruchen alle zu viel.',
    counterMove: 'Frag dich: Was haben die anderen getan, das ich vielleicht nicht gesehen habe?',
  },
  'social-desirability-bias': {
    name: 'Soziale Erwünschtheit',
    definition: 'Fragen so beantworten, dass wir vor anderen gut dastehen.',
    scenario:
      'In einer persönlichen Befragung sagen die meisten, dass sie dreimal pro Woche Sport machen. Die Fitness-Tracker derselben Leute zeigen etwa die Hälfte davon.',
    options: ['Transparenzillusion', 'Mitläufereffekt', 'Soziale Erwünschtheit'],
    explanation:
      'Die Leute haben die Antwort gegeben, die gut klingt, nicht die wahre. Das verzerrt Umfragen zu jedem Thema mit einer „richtigen“ Antwort.',
    counterMove: 'Frag dich: Würde ich genauso antworten, wenn es niemand je sehen könnte?',
  },
  'observer-expectancy-effect': {
    name: 'Versuchsleitereffekt',
    definition: 'Die Erwartungen der Person, die etwas misst, prägen das Ergebnis.',
    scenario:
      'Studierende, die Ratten in einem Labyrinth stoppen, erfahren, dass manche Ratten „klug“ und andere „dumm“ sind. Die Ratten sind gleich, aber die „klugen“ erzielen bessere Zeiten.',
    options: ['Versuchsleitereffekt', 'Bestätigungsfehler', 'Autoritätsheuristik'],
    explanation:
      'Die Erwartungen der Studierenden haben verändert, wie sie mit den Ratten umgingen und die Zeit nahmen. Die Etiketten haben die Daten geformt.',
    counterMove: 'Miss nach Möglichkeit, ohne zu wissen, welche Gruppe welche ist.',
  },
  'compromise-effect': {
    name: 'Kompromisseffekt',
    definition: 'Die mittlere Option wählen, weil sie wie ein sicherer Kompromiss wirkt.',
    scenario:
      'Ein Laden verkauft eine einfache Kamera für 150 Euro und eine mittlere für 300 Euro. Als ein Profimodell für 600 Euro dazukommt, verkauft sich die Kamera für 300 Euro deutlich besser.',
    options: ['Ankereffekt', 'Kompromisseffekt', 'Mitläufereffekt'],
    explanation:
      'Das neue Spitzenmodell hat die Kamera für 300 Euro zur mittleren Wahl gemacht. Mittlere Optionen wirken vernünftig, deshalb haben mehr Leute sie gewählt.',
    counterMove: 'Frag dich: Welche Option würde ich wählen, wenn nur diese zwei im Angebot wären?',
  },
  'contrast-effect': {
    name: 'Kontrasteffekt',
    definition: 'Etwas im Vergleich zu dem beurteilen, was wir gerade gesehen haben, statt für sich allein.',
    scenario:
      'Eine Maklerin zeigt einem Paar zuerst eine heruntergekommene, überteuerte Wohnung. Die nächste Wohnung, die nur durchschnittlich ist, wirkt auf die beiden plötzlich großartig.',
    options: ['Halo-Effekt', 'Framing-Effekt', 'Kontrasteffekt'],
    explanation:
      'Die schlechte erste Wohnung hat den Vergleich gesetzt. Daneben sah eine gewöhnliche Wohnung besser aus, als sie wirklich war.',
    counterMove: 'Frag dich: Wie würde ich das bewerten, wenn ich es als Erstes gesehen hätte?',
  },
  'fundamental-attribution-error-review': {
    name: 'Fundamentaler Attributionsfehler',
    definition: 'Das Verhalten anderer mit ihrem Charakter erklären und ihre Lage übersehen.',
    scenario:
      'Leute lesen einen Aufsatz und erfahren, dass dem Verfasser die Position vorgegeben wurde und er keine Wahl hatte. Trotzdem nehmen sie an, dass der Aufsatz seine echte Meinung zeigt.',
    options: ['Fundamentaler Attributionsfehler', 'Bestätigungsfehler', 'Autoritätsheuristik'],
    explanation:
      'Obwohl die Leser wussten, dass die Position vorgegeben war, haben sie sie dem Verfasser zugeschrieben statt der Aufgabe.',
    counterMove: 'Frag dich: In welcher Lage würde ein vernünftiger Mensch so handeln?',
  },
  'distinction-bias': {
    name: 'Unterscheidungsverzerrung',
    definition: 'Kleine Unterschiede überbewerten, wenn wir Optionen direkt nebeneinander vergleichen.',
    scenario:
      'Im Laden zahlt Hanna 300 Euro mehr für einen Fernseher mit einem etwas schärferen Bild. Zu Hause, wo er allein läuft, sieht sie keinen Unterschied.',
    options: ['Kontrasteffekt', 'Decoy-Effekt', 'Unterscheidungsverzerrung'],
    explanation:
      'Nebeneinander wirkte ein winziger Unterschied wichtig. Im Alltag macht niemand diesen Vergleich.',
    counterMove: 'Frag dich: Würde mir dieser Unterschied auffallen, wenn ich nur eins davon hätte?',
  },
  'unit-bias': {
    name: 'Unit Bias',
    definition: 'Eine Portion für die richtige Menge halten, egal wie groß sie ist.',
    scenario:
      'Auf einer Party nehmen die Gäste jedes Mal, wenn sie an der Schüssel vorbeigehen, einen Löffel Nüsse. Als der Löffel gegen einen größeren getauscht wird, essen sie viel mehr.',
    options: ['Unit Bias', 'Mere-Exposure-Effekt', 'Ankereffekt'],
    explanation:
      'Ein Löffel fühlte sich wie eine normale Portion an, egal wie viel hineinpasste. Die Größe der Einheit hat bestimmt, wie viel die Leute aßen.',
    counterMove: 'Entscheide zuerst, wie viel du willst, und portioniere es dann ab.',
  },
  'focusing-illusion': {
    name: 'Fokussierungsillusion',
    definition: 'Überschätzen, wie sehr ein einzelner Faktor das Glück beeinflusst, solange wir an ihn denken.',
    scenario:
      'Auf die Frage, ob Menschen in sonnigen Gegenden glücklicher sind, sagen die meisten Ja. Umfragen zeigen, dass Menschen in sonnigen und in verregneten Regionen etwa gleich zufrieden mit ihrem Leben sind.',
    options: ['Verfügbarkeitsheuristik', 'Fokussierungsillusion', 'Halo-Effekt'],
    explanation:
      'Über das Wetter nachzudenken, ließ es wichtig erscheinen. Im Alltag denken die Leute meist an andere Dinge.',
    counterMove: 'Frag dich: Wie viel werde ich an einem ganz normalen Tag tatsächlich daran denken?',
  },
  'impact-bias': {
    name: 'Impact Bias',
    definition: 'Überschätzen, wie stark und wie lange unsere künftigen Gefühle sein werden.',
    scenario:
      'Vor dem Ergebnis sagt Jan voraus, dass ein Durchfallen bei der Fahrprüfung ihm den ganzen Monat verderben würde. Er fällt durch, fühlt sich ein, zwei Tage schlecht und ist am Wochenende wieder gut drauf.',
    options: ['Negativitätseffekt', 'Planungsfehlschluss', 'Impact Bias'],
    explanation:
      'Menschen gewöhnen sich schneller an Dinge, als sie erwarten. Jan hat ein langes, tiefes Tief vorhergesagt, das nie kam.',
    counterMove: 'Frag dich: Wie habe ich mich eine Woche nach einem ähnlichen Rückschlag gefühlt?',
  },
  'identifiable-victim-effect': {
    name: 'Effekt des identifizierbaren Opfers',
    definition: 'Einer einzelnen Person mit Namen eher helfen als vielen ohne Namen.',
    scenario:
      'Ein Spendenaufruf zeigt das Foto eines einzelnen hungernden Kindes namens Rokia. Ein anderer nennt Statistiken über Millionen hungernder Kinder. Für den ersten wird viel mehr gespendet.',
    options: ['Effekt des identifizierbaren Opfers', 'Umfangsunempfindlichkeit', 'Framing-Effekt'],
    explanation:
      'Ein Gesicht und ein Name wecken Gefühle, die Zahlen nicht wecken, selbst wenn die Zahlen viel größere Not beschreiben.',
    counterMove: 'Frag dich: Wie vielen Menschen hilft das, und wie schneidet es im Vergleich zu anderen Möglichkeiten ab?',
  },
  'money-illusion': {
    name: 'Geldillusion',
    definition: 'In Geldbeträgen denken statt darin, was man sich mit dem Geld kaufen kann.',
    scenario:
      'Tom bekommt 2 % mehr Gehalt in einem Jahr, in dem die Preise um 4 % steigen. Er fühlt sich reicher, obwohl er sich von seinem Gehalt jetzt weniger kaufen kann.',
    options: ['Mentale Buchführung', 'Geldillusion', 'Ankereffekt'],
    explanation:
      'Die Zahl auf Toms Gehaltsabrechnung ist gestiegen, ihre Kaufkraft aber gesunken. Er hat die Zahl beurteilt, nicht den Wert.',
    counterMove: 'Frag dich: Kann ich mir nach den Preissteigerungen mehr oder weniger leisten als vorher?',
  },
  'status-quo-bias-review': {
    name: 'Status-quo-Verzerrung',
    definition: 'Lieber alles so lassen, wie es ist, auch wenn eine Änderung besser wäre.',
    scenario:
      'Ella hat seit sechs Jahren denselben Handyvertrag. Ein günstigerer Tarif mit mehr Datenvolumen wäre in zwei Minuten abgeschlossen, aber sie kommt nie dazu.',
    options: ['Versunkene-Kosten-Falle', 'Verlustaversion', 'Status-quo-Verzerrung'],
    explanation:
      'Alles beim Alten zu lassen, fühlt sich wie gar keine Entscheidung an. Deshalb verliert die bessere Option immer wieder einfach durch Nichtstun.',
    counterMove: 'Frag dich: Wäre die andere Option voreingestellt, würde ich zu dieser wechseln?',
  },
  'less-is-more-effect': {
    name: 'Weniger-ist-mehr-Effekt',
    definition: 'Eine kleinere Menge höher bewerten als eine größere, die sie enthält, wenn beide einzeln beurteilt werden.',
    scenario:
      'Eine Gruppe soll den Preis für ein Set aus 24 unbeschädigten Tellern und Schüsseln schätzen. Eine andere schätzt dieselben 24 Teile plus 16 weitere, von denen einige kaputt sind. Das zweite, größere Set bekommt einen niedrigeren Preis.',
    options: ['Kontrasteffekt', 'Weniger-ist-mehr-Effekt', 'Decoy-Effekt'],
    explanation:
      'Die kaputten Teile haben die durchschnittliche Qualität gesenkt, und die Leute haben nach dem Durchschnitt geurteilt, nicht nach der Gesamtmenge.',
    counterMove: 'Frag dich: Nimmt mir das Hinzufügen tatsächlich etwas von dem weg, was ich bekomme?',
  },
  'pluralistic-ignorance': {
    name: 'Pluralistische Ignoranz',
    definition: 'Insgeheim mit einer Norm nicht einverstanden sein und fälschlich glauben, alle anderen akzeptierten sie.',
    scenario:
      'Ein Dozent fragt, ob es noch Fragen gibt. Niemand meldet sich, obwohl die meisten Studierenden verwirrt sind. Jeder nimmt an, dass die anderen es verstanden haben.',
    options: ['Mitläufereffekt', 'Spotlight-Effekt', 'Pluralistische Ignoranz'],
    explanation:
      'Alle haben das Schweigen der anderen als Verständnis gedeutet und deshalb ihre eigene Verwirrung ebenfalls versteckt.',
    counterMove: 'Frag dich: Ist das Schweigen der anderen wirklich Zustimmung, oder warten sie genau wie ich?',
  },
  'bystander-effect': {
    name: 'Bystander-Effekt',
    definition: 'Seltener helfen, wenn andere Menschen dabei sind.',
    scenario:
      'Einem Mann fallen auf einem vollen Bahnsteig seine Einkäufe herunter. Dutzende gehen vorbei. In einer ruhigen Straße bleibt der erste Passant stehen und hilft.',
    options: ['Bystander-Effekt', 'Pluralistische Ignoranz', 'Fundamentaler Attributionsfehler'],
    explanation:
      'In einer Menge fühlt sich jeder weniger verantwortlich und nimmt an, dass jemand anderes einspringt.',
    counterMove: 'Handle so, als wärst du allein dort, und hilf selbst oder bitte eine bestimmte Person um Hilfe.',
  },
  groupthink: {
    name: 'Gruppendenken',
    definition: 'Eine eng verbundene Gruppe drängt auf Einigkeit und blendet Zweifel aus.',
    scenario:
      'Ein Planungsausschuss ist begeistert von seiner neuen Festival-Idee. Zwei Mitglieder haben Zweifel am Budget, schweigen aber, um die Stimmung nicht zu verderben. Das Festival macht Verlust.',
    options: ['Mitläufereffekt', 'Gruppendenken', 'Planungsfehlschluss'],
    explanation:
      'Der Wunsch, geschlossen aufzutreten, hat genau die Zweifel zum Schweigen gebracht, die die Gruppe am dringendsten hätte hören müssen.',
    counterMove: 'Bitte jemanden, gegen den Plan zu argumentieren, und lade vor der Entscheidung ausdrücklich zu Zweifeln ein.',
  },
  'shared-information-bias': {
    name: 'Bias geteilter Informationen',
    definition: 'Gruppen verbringen ihre Zeit mit dem, was ohnehin alle wissen.',
    scenario:
      'Ein Auswahlgremium bespricht die Fakten, die alle Mitglieder im Lebenslauf gelesen haben. Jedes Mitglied kennt ein besonderes Detail über die Bewerberin, aber diese Details werden kaum erwähnt.',
    options: ['Bestätigungsfehler', 'Gruppendenken', 'Bias geteilter Informationen'],
    explanation:
      'Gemeinsam bekannte Fakten sind leicht anzusprechen und werden wiederholt. Die Fakten, die nur einer kennt und die am meisten beitragen würden, bleiben ungesagt.',
    counterMove: 'Frag jede Person: Was weißt du, das wir anderen vielleicht nicht wissen?',
  },
  'illusion-of-validity': {
    name: 'Validitätsillusion',
    definition: 'Unseren Vorhersagen vertrauen, weil die Belege stimmig wirken, auch wenn sie schlecht vorhersagen.',
    scenario:
      'Nach einem kurzen, freundlichen Gespräch sind sich die Interviewer sicher, welche Bewerber erfolgreich sein werden. Ihre Bewertungen sagen die spätere Arbeitsleistung kaum besser voraus als der Zufall.',
    options: ['Validitätsillusion', 'Overconfidence-Effekt', 'Halo-Effekt'],
    explanation:
      'Ein stimmiger Eindruck fühlte sich wie eine verlässliche Prognose an. Wie sicher wir uns fühlen, sagt wenig darüber, wie genau wir liegen.',
    counterMove: 'Prüfe, wie gut diese Art von Urteil Ergebnisse in der Vergangenheit vorhergesagt hat.',
  },
  'bandwagon-effect-review': {
    name: 'Mitläufereffekt',
    definition: 'Eine Wahl oder Überzeugung übernehmen, weil viele andere es getan haben.',
    scenario:
      'Zwei Imbissstände sehen gleich aus, aber vor einem steht eine lange Schlange. Lisa stellt sich in die lange Schlange, weil sie sicher ist, dass das Essen dort besser sein muss.',
    options: ['Pluralistische Ignoranz', 'Mitläufereffekt', 'Halo-Effekt'],
    explanation:
      'Die Schlange kann einfach am Mittagsandrang oder an einem langsamen Koch liegen. Lisa hat die Menge als Beweis für Qualität genommen.',
    counterMove: 'Frag dich: Was weiß ich darüber, außer wie viele Leute es gewählt haben?',
  },
  'texas-sharpshooter-fallacy': {
    name: 'Texas-Scharfschützen-Fehlschluss',
    definition: 'Im Nachhinein ein Muster herauspicken und es für bedeutsam halten.',
    scenario:
      'In einer Stadt fällt auf, dass fünf Menschen aus einer Straße im selben Jahr krank geworden sind. Die Anwohner geben dem nahen Funkmast die Schuld, ohne zu prüfen, wie oft solche Häufungen in allen Straßen zufällig vorkommen.',
    options: ['Texas-Scharfschützen-Fehlschluss', 'Rückschaufehler', 'Autoritätsheuristik'],
    explanation:
      'Bei Tausenden von Straßen gibt es in einigen zufällig Häufungen. Wer die Zielscheibe erst nachträglich um eine Häufung malt, lässt Zufall wie eine Ursache aussehen.',
    counterMove: 'Frag dich: Habe ich dieses Muster vorhergesagt, bevor ich hingeschaut habe, oder erst danach gefunden?',
  },
  'frequency-illusion': {
    name: 'Frequenzillusion',
    definition: 'Etwas überall bemerken, kurz nachdem wir zum ersten Mal davon erfahren haben.',
    scenario:
      'In der Woche, nachdem Sarah ein gelbes Auto gekauft hat, entdeckt sie auf jeder Straße gelbe Autos und kommt zu dem Schluss, dass sie plötzlich beliebt geworden sind.',
    options: ['Mitläufereffekt', 'Frequenzillusion', 'Illusorische Korrelation'],
    explanation:
      'Die Zahl der gelben Autos hat sich nicht verändert. Sarahs Aufmerksamkeit schon, deshalb bemerkt sie jetzt Autos, die sie früher übersehen hat.',
    counterMove: 'Frag dich: Ist das jetzt wirklich häufiger, oder bemerke ich es nur öfter?',
  },
  'inattentional-blindness': {
    name: 'Unaufmerksamkeitsblindheit',
    definition: 'Etwas Offensichtliches nicht sehen, weil unsere Aufmerksamkeit woanders ist.',
    scenario:
      'Zuschauer sollen in einem Basketballvideo die Pässe zählen. Die Hälfte bemerkt nicht, dass eine Person im Gorillakostüm mitten durch das Spiel läuft.',
    options: ['Unaufmerksamkeitsblindheit', 'Falsche Erinnerung', 'Fluch des Wissens'],
    explanation:
      'Wer sich stark auf eine Aufgabe konzentriert, hat kaum Aufmerksamkeit für anderes übrig, selbst für etwas Großes und Seltsames.',
    counterMove: 'Wenn viel auf dem Spiel steht, halte kurz inne und such nach dem, worauf du nicht geachtet hast.',
  },
  'end-of-history-illusion': {
    name: 'Illusion vom Ende der Geschichte',
    definition: 'Glauben, dass wir uns in der Vergangenheit stark verändert haben, uns in Zukunft aber kaum noch verändern werden.',
    scenario:
      'Gefragt, wie sehr sich ihr Geschmack in den letzten zehn Jahren verändert hat, sagen Menschen „sehr“. Gefragt, wie sehr er sich in den nächsten zehn Jahren ändern wird, sagen sie „kaum“, und zwar in jedem Alter.',
    options: ['Status-quo-Verzerrung', 'Rückschaufehler', 'Illusion vom Ende der Geschichte'],
    explanation:
      'Veränderung ist im Rückblick leicht zu sehen, aber nach vorn schwer vorzustellen. Deshalb halten Menschen ihr heutiges Ich für die endgültige Version.',
    counterMove: 'Frag dich: Wie anders war ich vor zehn Jahren, und warum sollten die nächsten zehn anders verlaufen?',
  },
  'telescoping-effect': {
    name: 'Teleskopeffekt',
    definition: 'Falsch einschätzen, wann vergangene Ereignisse passiert sind, und alte Ereignisse oft zu nah an die Gegenwart rücken.',
    scenario:
      'Gefragt, wann sie zuletzt beim Zahnarzt war, sagt Mia „vor etwa sechs Monaten“. Laut ihren Unterlagen ist es über ein Jahr her.',
    options: ['Falsche Erinnerung', 'Teleskopeffekt', 'Rosige Rückschau'],
    explanation:
      'Lebhafte Erinnerungen fühlen sich frisch an. Deshalb hat Mia den Besuch viel näher an heute gerückt, als er war.',
    counterMove: 'Schau in einen Kalender, eine Quittung oder eine Akte, statt dem Gefühl für das Wann zu vertrauen.',
  },
  'primacy-effect': {
    name: 'Primacy-Effekt',
    definition: 'Informationen, die zuerst kommen, besonderes Gewicht geben.',
    scenario:
      'Eine Gruppe hört, ein Mann sei „intelligent, fleißig, impulsiv, kritisch, stur, neidisch“. Eine andere hört dieselben Wörter in umgekehrter Reihenfolge. Die erste Gruppe mag ihn viel mehr.',
    options: ['Ankereffekt', 'Halo-Effekt', 'Primacy-Effekt'],
    explanation:
      'Dieselben sechs Eigenschaften haben einen anderen Eindruck hinterlassen, je nachdem, welche zuerst kam. Die frühen Informationen haben den Rest gefärbt.',
    counterMove: 'Frag dich: Würde ich das genauso sehen, wenn ich es in umgekehrter Reihenfolge gehört hätte?',
  },
  'endowment-effect-review': {
    name: 'Besitztumseffekt',
    definition: 'Etwas mehr wert finden, nur weil es uns gehört.',
    scenario:
      'Die Hälfte einer Klasse bekommt einen Becher geschenkt. Die Besitzer wollen ihn nicht unter etwa 7 Euro verkaufen, während die anderen für denselben Becher nicht mehr als etwa 3 Euro zahlen wollen.',
    options: ['Ankereffekt', 'Besitztumseffekt', 'Verlustaversion'],
    explanation:
      'Ein paar Minuten Besitz haben den Wert des Bechers für die Besitzer mehr als verdoppelt. Ihn herzugeben, fühlte sich wie ein Verlust an.',
    counterMove: 'Frag dich: Wenn mir das nicht gehören würde, wie viel würde ich dafür zahlen?',
  },
  'salience-bias': {
    name: 'Salienzverzerrung',
    definition: 'Auf das achten, was heraussticht, und übersehen, was weniger auffällt, aber wichtiger ist.',
    scenario:
      'Bei der Wahl eines Fitnessstudios vergleicht Raj die schicken Fotos von Pool und Sauna. Das Kleingedruckte, nach dem eine Kündigung 300 Euro Gebühr kostet, übersieht er.',
    options: ['Salienzverzerrung', 'Halo-Effekt', 'Framing-Effekt'],
    explanation:
      'Die auffälligen Extras haben Rajs ganze Aufmerksamkeit bekommen. Die weniger sichtbaren Kosten waren wichtiger, wurden aber kaum wahrgenommen.',
    counterMove: 'Schreib zuerst auf, was dir am wichtigsten ist, und prüfe dann jeden Punkt, nicht nur die auffälligen.',
  },
  'naive-diversification': {
    name: 'Naive Diversifikation',
    definition: 'Entscheidungen gleichmäßig auf alle Optionen verteilen, nur weil sie angeboten werden.',
    scenario:
      'Ein Altersvorsorgeplan bietet vier Aktienfonds und einen Anleihenfonds an. Viele Beschäftigte teilen ihr Geld gleichmäßig auf alle fünf auf und haben so ungewollt 80 % in Aktien.',
    options: ['Status-quo-Verzerrung', 'Naive Diversifikation', 'Decoy-Effekt'],
    explanation:
      'Gleichmäßig aufzuteilen, fühlt sich ausgewogen an, aber das Ergebnis hängt davon ab, welche Optionen zufällig auf der Liste stehen.',
    counterMove: 'Leg zuerst fest, welche Mischung du willst, und wähle dann die passenden Optionen.',
  },
  'zero-sum-bias': {
    name: 'Nullsummendenken',
    definition: 'Annehmen, dass der Gewinn des einen der Verlust des anderen sein muss, obwohl beide gewinnen könnten.',
    scenario:
      'Ein Lehrer kündigt an, dass alle, die über 80 % der Punkte erreichen, eine Eins bekommen. Trotzdem wollen manche Schüler ihre Notizen nicht teilen, weil sie fürchten, dass Hilfe für andere ihre eigene Note verschlechtert.',
    options: ['Nullsummendenken', 'Eigengruppenfavorisierung', 'Reaktive Abwertung'],
    explanation:
      'Die Noten werden nicht relativ zur Klasse vergeben, also kostet es nichts, anderen zu helfen. Die Schüler haben es trotzdem als Wettkampf behandelt.',
    counterMove: 'Frag dich: Nimmt mir der Erfolg von jemand anderem hier tatsächlich etwas weg?',
  },
  'probability-neglect': {
    name: 'Wahrscheinlichkeitsvernachlässigung',
    definition: 'Darauf reagieren, wie schlimm ein Ergebnis wäre, und dabei übergehen, wie wahrscheinlich es ist.',
    scenario:
      'Als Ines hört, dass ein Medikament mit einer Wahrscheinlichkeit von eins zu einer Million eine schwere Nebenwirkung hat, lehnt sie es ab. Als die Wahrscheinlichkeit mit eins zu zehntausend angegeben wird, reagiert sie genauso.',
    options: ['Null-Risiko-Bias', 'Negativitätseffekt', 'Wahrscheinlichkeitsvernachlässigung'],
    explanation:
      'Die Wahrscheinlichkeit hat sich verhundertfacht, aber Ines’ Reaktion nicht. Nur das Bild des Schadens hat gezählt.',
    counterMove: 'Frag dich: Wie wahrscheinlich ist das, und ändert sich meine Reaktion, wenn sich die Wahrscheinlichkeit ändert?',
  },
  'wishful-thinking': {
    name: 'Wunschdenken',
    definition: 'Etwas für wahr oder wahrscheinlich halten, weil wir es so wollen.',
    scenario:
      'Fans eines Fußballvereins geben ihrer Mannschaft eine viel höhere Siegchance als neutrale Fachleute, obwohl alle dieselben Informationen haben.',
    options: ['Overconfidence-Effekt', 'Wunschdenken', 'Eigengruppenfavorisierung'],
    explanation:
      'Der Wunsch, dass die Mannschaft gewinnt, hat die Prognosen der Fans verschoben, ganz ohne neue Belege.',
    counterMove: 'Frag dich: Welche Chancen würde ich geben, wenn mir der Ausgang egal wäre?',
  },
  'false-uniqueness-effect': {
    name: 'Falscher Einzigartigkeitseffekt',
    definition: 'Unterschätzen, wie viele Menschen unsere guten Eigenschaften oder Gewohnheiten teilen.',
    scenario:
      'Ruth trennt ihren Müll sorgfältig und spendet Blut. Sie glaubt, dass das nur wenige ihrer Nachbarn tun, obwohl Umfragen zeigen, dass es die meisten tun.',
    options: ['Falscher Konsensus-Effekt', 'Besser-als-der-Durchschnitt-Effekt', 'Falscher Einzigartigkeitseffekt'],
    explanation:
      'Ruth hält ihre guten Gewohnheiten für selten, dadurch fühlen sie sich besonders an. Tatsächlich sind sie weit verbreitet.',
    counterMove: 'Frag dich: Wie würde ich tatsächlich herausfinden, wie viele Menschen das tun?',
  },
  'overconfidence-effect-review': {
    name: 'Overconfidence-Effekt',
    definition: 'Uns unserer Urteile sicherer sein, als unsere Trefferquote es rechtfertigt.',
    scenario:
      'Gebeten, eine Spanne anzugeben, die die Länge des Nils mit 90 % Sicherheit enthält, nennen die meisten eine so enge Spanne, dass die wahre Länge in etwa der Hälfte der Fälle außerhalb liegt.',
    options: ['Overconfidence-Effekt', 'Ankereffekt', 'Validitätsillusion'],
    explanation:
      'Eine 90-%-Spanne sollte nur 1 von 10 Malen danebenliegen. Spannen, die in der Hälfte der Fälle danebenliegen, zeigen eine Sicherheit, die weit über das Wissen hinausgeht.',
    counterMove: 'Halte deine Vorhersagen fest und prüfe, wie oft „sicher“ tatsächlich gestimmt hat.',
  },
  'illusion-of-asymmetric-insight': {
    name: 'Illusion asymmetrischer Einsicht',
    definition: 'Glauben, dass wir andere besser verstehen als sie uns.',
    scenario:
      'Dennis sagt, ein paar Sätze einer neuen Kollegin hätten ihm genau verraten, wie sie ist. Er besteht aber darauf, dass niemand ihn nach so einem kurzen Gespräch beurteilen könnte.',
    options: ['Naiver Realismus', 'Illusion asymmetrischer Einsicht', 'Spotlight-Effekt'],
    explanation:
      'Dennis vertraut kleinen Hinweisen über andere, glaubt aber, dass seine eigene Tiefe verborgen bleibt. Beide sind gleich schwer zu durchschauen.',
    counterMove: 'Frag dich: Wenn sie mich nach so wenig beurteilen würden, fände ich das fair?',
  },
  'overjustification-effect': {
    name: 'Korrumpierungseffekt',
    definition: 'Die Freude an einer Tätigkeit verlieren, nachdem wir dafür belohnt wurden.',
    scenario:
      'Kindern, die gern malen, wird für jedes Bild ein Preis versprochen. Als es keine Preise mehr gibt, malen sie viel weniger als Kinder, die nie belohnt wurden.',
    options: ['Reaktanz', 'Korrumpierungseffekt', 'Versunkene-Kosten-Falle'],
    explanation:
      'Der Preis hat das Malen von Spiel zu Arbeit gemacht. Als die Belohnung endete, endete auch der Grund zu malen.',
    counterMove: 'Frag dich: Würde ich das auch tun, wenn mich niemand dafür bezahlt oder lobt?',
  },
  'change-blindness': {
    name: 'Veränderungsblindheit',
    definition: 'Große Veränderungen nicht bemerken, wenn sie während einer kurzen Unterbrechung passieren.',
    scenario:
      'Ein Fremder fragt nach dem Weg. Während zwei Arbeiter eine Tür zwischen den beiden hindurchtragen, wird der Fremde gegen eine andere Person ausgetauscht. Die Hälfte der Befragten merkt es nicht.',
    options: ['Unaufmerksamkeitsblindheit', 'Falsche Erinnerung', 'Veränderungsblindheit'],
    explanation:
      'Wir behalten weniger Details im Kopf, als wir glauben. Eine kurze Unterbrechung hat gereicht, um einen kompletten Austausch zu verbergen.',
    counterMove: 'Vergleiche direkt vorher und nachher, statt darauf zu vertrauen, dass es dir auffallen würde.',
  },
  'choice-blindness': {
    name: 'Wahlblindheit',
    definition: 'Nicht bemerken, wenn das Gewählte vertauscht wird, und die Vertauschung dann sogar verteidigen.',
    scenario:
      'Menschen wählen von zwei Fotos das attraktivere aus. Mit einem Taschenspielertrick bekommen sie das andere Foto und werden gefragt, warum sie es gewählt haben. Die meisten begründen ihre „Wahl“, ohne etwas zu merken.',
    options: ['Wahlblindheit', 'Choice-Supportive Bias', 'Veränderungsblindheit'],
    explanation:
      'Die Leute haben ausführliche Gründe für eine Wahl genannt, die sie nie getroffen haben. Unsere Gründe entstehen oft erst im Nachhinein.',
    counterMove: 'Schreib deine Wahl und deine Gründe gleich auf und vergleiche später.',
  },
  'post-hoc-fallacy': {
    name: 'Post-hoc-Fehlschluss',
    definition: 'Annehmen, dass etwas, nur weil es nach etwas anderem kam, von diesem verursacht wurde.',
    scenario:
      'Kims Erkältung ist zwei Tage, nachdem sie ein pflanzliches Mittel genommen hat, vorbei. Sie erzählt Freunden, dass das Mittel sie geheilt hat.',
    options: ['Illusorische Korrelation', 'Regressionsfehlschluss', 'Post-hoc-Fehlschluss'],
    explanation:
      'Erkältungen gehen von selbst in etwa einer Woche vorbei. Das Mittel kam zuerst, aber das heißt nicht, dass es etwas bewirkt hat.',
    counterMove: 'Frag dich: Wäre das auch ohne das passiert, dem ich es zuschreibe?',
  },
  'liking-gap': {
    name: 'Sympathielücke',
    definition: 'Unterschätzen, wie sehr uns Menschen mögen, die wir gerade kennengelernt haben.',
    scenario:
      'Nach einem Gespräch mit einer Fremden auf einer Konferenz glaubt Nora, die andere habe sie langweilig gefunden. Die Fremde fand das Gespräch eines der besten des Tages.',
    options: ['Sympathielücke', 'Spotlight-Effekt', 'Negativitätseffekt'],
    explanation:
      'Nora hat sich auf ihre eigenen unbeholfenen Momente konzentriert. Die andere Person hat sich vor allem an ein angenehmes Gespräch erinnert.',
    counterMove: 'Frag dich: Beurteile ich das Gespräch danach, wie es lief, oder danach, wie nervös ich war?',
  },
  'representativeness-heuristic-review': {
    name: 'Repräsentativitätsheuristik',
    definition: 'Die Wahrscheinlichkeit danach beurteilen, wie sehr etwas einem typischen Fall ähnelt.',
    scenario:
      'Gefragt, welcher Lottotipp eher gewinnt, 1-2-3-4-5-6 oder 8-15-23-31-37-42, wählen die meisten den zweiten, obwohl beide gleich wahrscheinlich sind.',
    options: ['Repräsentativitätsheuristik', 'Spielerfehlschluss', 'Clustering-Illusion'],
    explanation:
      'Die zweite Reihe sieht so aus, wie Zufallszahlen „aussehen sollten“. Jede einzelne Zahlenreihe hat genau dieselbe Chance.',
    counterMove: 'Frag dich: Wie wahrscheinlich war jede Möglichkeit, bevor ich die Beschreibung kannte?',
  },
  'exponential-growth-bias': {
    name: 'Exponentielle Wachstumsverzerrung',
    definition: 'Unterschätzen, wie schnell etwas wächst, wenn es um einen Prozentsatz wächst.',
    scenario:
      'Gefragt, wie viel aus 1.000 Euro in 30 Jahren bei 10 % pro Jahr wird, schätzen die meisten etwa 4.000 Euro. Die richtige Antwort liegt bei über 17.000 Euro.',
    options: ['Ankereffekt', 'Exponentielle Wachstumsverzerrung', 'Planungsfehlschluss'],
    explanation:
      'Im Kopf addieren die Leute jedes Jahr denselben Betrag. Zinseszinsen multiplizieren, deshalb beschleunigt sich das Wachstum mit der Zeit.',
    counterMove: 'Nimm für alles mit Zinseszins einen Rechner und prüfe die Verdopplungszeit.',
  },
  'denominator-neglect': {
    name: 'Nennervernachlässigung',
    definition: 'Auf die Zahl der Treffer achten und die Gesamtzahl übersehen, aus der sie stammen.',
    scenario:
      'Um zu gewinnen, muss man eine rote Bohne ziehen. Schale A enthält 1 rote von 10. Schale B enthält 8 rote von 100. Viele wählen Schale B, weil dort mehr rote Bohnen sind, obwohl die Chancen schlechter sind.',
    options: ['Nennervernachlässigung', 'Basisratenfehler', 'Wahrscheinlichkeitsvernachlässigung'],
    explanation:
      'Acht rote Bohnen fühlen sich nach mehr Chancen an, aber von 100 sind das 8 %, weniger als die 10 % in Schale A.',
    counterMove: 'Rechne jede Anzahl in einen Prozentsatz um, bevor du vergleichst.',
  },
  'scarcity-effect': {
    name: 'Knappheitseffekt',
    definition: 'Etwas mehr wert finden, weil es selten scheint oder bald weg sein könnte.',
    scenario:
      'Menschen finden dieselben Kekse leckerer, wenn sie aus einem Glas mit zwei Keksen stammen, als aus einem Glas mit zehn.',
    options: ['Mitläufereffekt', 'Decoy-Effekt', 'Knappheitseffekt'],
    explanation:
      'Die Kekse waren identisch. Weil sie knapp wirkten, erschienen sie begehrenswerter.',
    counterMove: 'Frag dich: Würde ich das genauso wollen, wenn es reichlich davon gäbe?',
  },
  'disposition-effect': {
    name: 'Dispositionseffekt',
    definition: 'Gewinner zu früh verkaufen und Verlierer zu lange halten.',
    scenario:
      'Ali verkauft eine Aktie, sobald sie 10 % im Plus ist, um „den Gewinn zu sichern“. Eine andere, die 30 % im Minus ist, behält er und wartet, dass sie „zurückkommt“, obwohl er sie heute nicht kaufen würde.',
    options: ['Versunkene-Kosten-Falle', 'Dispositionseffekt', 'Besitztumseffekt'],
    explanation:
      'Mit Verlust zu verkaufen, fühlt sich an wie das Eingeständnis eines Fehlers, deshalb hält Ali fest. Der Preis, den er bezahlt hat, sollte nicht bestimmen, was er als Nächstes tut.',
    counterMove: 'Frag dich: Wenn ich das nicht besäße, würde ich es zum heutigen Preis kaufen?',
  },
  'fading-affect-bias': {
    name: 'Fading-Affect-Bias',
    definition: 'Schlechte Gefühle zu Erinnerungen verblassen schneller als gute.',
    scenario:
      'Jahre nach ihrem Umzug in eine neue Stadt erinnert sich Clara deutlich an die Aufregung der ersten Wochen, aber die Einsamkeit, die sie damals spürte, hat ihren Stachel größtenteils verloren.',
    options: ['Rosige Rückschau', 'Rückschaufehler', 'Fading-Affect-Bias'],
    explanation:
      'Das Gefühl, das an schlechten Erinnerungen hängt, nutzt sich schneller ab als das Gefühl, das an guten hängt.',
    counterMove: 'Frag dich: Wie hat es sich damals wirklich angefühlt, laut meinen Notizen oder laut anderen?',
  },
  'next-in-line-effect': {
    name: 'Next-in-Line-Effekt',
    definition: 'Vergessen, was direkt vor unserem eigenen Redebeitrag gesagt wurde.',
    scenario:
      'In einem Meeting stellen sich alle der Reihe nach vor. Danach kann sich Jonas an die meisten Namen erinnern, nur nicht an die Person, die direkt vor ihm gesprochen hat.',
    options: ['Next-in-Line-Effekt', 'Spotlight-Effekt', 'Unaufmerksamkeitsblindheit'],
    explanation:
      'Jonas war damit beschäftigt, sich zurechtzulegen, was er sagen würde. Deshalb hat er die Person direkt vor ihm kaum wahrgenommen.',
    counterMove: 'Leg dir deine Worte früh zurecht und hör dann der Person vor dir ganz zu.',
  },
  'outcome-bias-review': {
    name: 'Ergebnisverzerrung',
    definition: 'Eine Entscheidung danach beurteilen, wie sie ausgegangen ist, statt danach, was man damals wusste.',
    scenario:
      'Zwei Leute fahren nach ein paar Drinks mit dem Auto nach Hause. Der eine kommt sicher an, der andere fährt gegen ein geparktes Auto. Freunde nennen nur die Entscheidung des zweiten leichtsinnig.',
    options: ['Rückschaufehler', 'Ergebnisverzerrung', 'Fundamentaler Attributionsfehler'],
    explanation:
      'Beide haben dieselbe Entscheidung mit demselben Risiko getroffen. Das Glück hat bestimmt, welcher Ausgang folgte.',
    counterMove: 'Frag dich: Würde das noch wie eine gute Entscheidung aussehen, wenn es schiefgegangen wäre?',
  },
  'time-saving-bias': {
    name: 'Zeitersparnis-Verzerrung',
    definition: 'Falsch einschätzen, wie viel Zeit wir sparen, wenn wir schneller fahren.',
    scenario:
      'Pia hat noch 10 km vor sich. Sie glaubt, dass sie auf der Autobahn mit 130 statt 110 km/h genauso viel Zeit spart wie in der Stadt mit 50 statt 30 km/h. In der Stadt würde sie 8 Minuten sparen, auf der Autobahn weniger als eine.',
    options: ['Exponentielle Wachstumsverzerrung', 'Planungsfehlschluss', 'Zeitersparnis-Verzerrung'],
    explanation:
      'Wer von einer niedrigen Geschwindigkeit aus schneller wird, spart viel mehr Zeit als bei derselben Steigerung von einer hohen Geschwindigkeit aus. Die Intuition hält beides für gleich.',
    counterMove: 'Rechne die tatsächlich gesparten Minuten aus, bevor du das Risiko eingehst.',
  },
  'denomination-effect': {
    name: 'Stückelungseffekt',
    definition: 'Geld leichter ausgeben, wenn es in kleinen Beträgen vorliegt, als in einem großen Schein.',
    scenario:
      'Studierende, die fünf 1-Euro-Münzen bekommen, geben am Automaten mehr aus als Studierende, die einen einzelnen 5-Euro-Schein bekommen.',
    options: ['Stückelungseffekt', 'Mentale Buchführung', 'Unit Bias'],
    explanation:
      'Einen großen Schein anzubrechen, fühlt sich wie ein größerer Schritt an. Kleingeld rinnt leichter durch die Finger, obwohl der Wert derselbe ist.',
    counterMove: 'Frag dich: Würde ich das ausgeben, wenn ich es mit einem großen Schein bezahlen müsste?',
  },
  'intentionality-bias': {
    name: 'Intentionalitätsverzerrung',
    definition: 'Annehmen, dass Handlungen Absicht waren, obwohl es Versehen gewesen sein könnten.',
    scenario:
      'Beim Satz „Sie hat die Vase zerbrochen“ nehmen Menschen, die schnell antworten müssen, eher an, dass es absichtlich war. Mit mehr Zeit sagen die meisten, dass es wahrscheinlich ein Versehen war.',
    options: ['Feindseliger Attributionsfehler', 'Intentionalitätsverzerrung', 'Fundamentaler Attributionsfehler'],
    explanation:
      'Unser schnelles Urteil über Handlungen geht zuerst von Absicht aus. Erst ein zweiter Gedanke zieht ein Versehen in Betracht.',
    counterMove: 'Bevor du urteilst, frag dich: War das eindeutig gewollt, oder könnte es ein Versehen sein?',
  },
  'recency-bias': {
    name: 'Recency-Effekt',
    definition: 'Den jüngsten Ereignissen zu viel Gewicht geben.',
    scenario:
      'Im Jahresgespräch bewertet eine Chefin Lena schlecht, weil sie letzten Monat eine Frist verpasst hat, und übersieht elf Monate starker Arbeit.',
    options: ['Negativitätseffekt', 'Peak-End-Regel', 'Recency-Effekt'],
    explanation:
      'Das letzte Ereignis war am leichtesten abrufbar und hat den Rest des Jahres verdrängt.',
    counterMove: 'Mach dir über den ganzen Zeitraum Notizen und geh am Ende alle durch, nicht nur die neuesten.',
  },
  cryptomnesia: {
    name: 'Kryptomnesie',
    definition: 'Eine vergessene Erinnerung für eine neue, eigene Idee halten.',
    scenario:
      'Bei einem Brainstorming schlägt Felix stolz einen Slogan vor. Eine Kollegin weist darauf hin, dass sie genau diesen Slogan im Meeting letzten Monat vorgeschlagen hat, bei dem Felix dabei war.',
    options: ['Kryptomnesie', 'Egozentrische Verzerrung', 'Falsche Erinnerung'],
    explanation:
      'Felix hat sich an die Idee erinnert, aber nicht daran, woher sie kam. Deshalb fühlte sie sich wie seine eigene an.',
    counterMove: 'Frag dich: Könnte ich das schon einmal irgendwo gehört oder gelesen haben?',
  },
  'source-confusion': {
    name: 'Quellenverwechslung',
    definition: 'Uns an eine Tatsache erinnern, aber falsch, woher wir sie haben.',
    scenario:
      'Gina ist sicher, dass sie einen Gesundheitstipp in einer medizinischen Fachzeitschrift gelesen hat. In Wahrheit hat sie ihn in einem Social-Media-Beitrag gesehen, dem sie jetzt mehr vertraut, weil sie ihn für Forschung hält.',
    options: ['Wahrheitseffekt', 'Quellenverwechslung', 'Autoritätsheuristik'],
    explanation:
      'Die Behauptung ist im Gedächtnis geblieben, während ihre Quelle gegen eine vertrauenswürdigere ausgetauscht wurde.',
    counterMove: 'Bevor du eine Tatsache weitererzählst, finde heraus, woher sie wirklich stammt.',
  },
  'present-bias-review': {
    name: 'Gegenwartspräferenz',
    definition: 'Belohnungen im Jetzt zu viel Gewicht geben gegenüber größeren Belohnungen später.',
    scenario:
      'Vor die Wahl gestellt zwischen 100 Euro heute oder 110 Euro in einer Woche, nehmen die meisten die 100 Euro sofort. Vor die Wahl gestellt zwischen 100 Euro in einem Jahr oder 110 Euro in einem Jahr und einer Woche, warten die meisten auf die 110 Euro.',
    options: ['Gegenwartspräferenz', 'Sicherheitseffekt', 'Verlustaversion'],
    explanation:
      'Es ist dieselbe Woche Wartezeit für dieselben 10 Euro. Wenn das „Jetzt“ zur Wahl steht, bekommt es zusätzliche Anziehungskraft.',
    counterMove: 'Entscheide im Voraus und mach es automatisch, damit das „Jetzt“ nicht mitreden kann.',
  },
};
