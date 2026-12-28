# AI Automation Bootcamp (TCF): n8n + Claude Code, Web-Variante

Diese Datei wird beim Öffnen des Projekts automatisch geladen und enthält Arbeitsweise, Standard-Prozess und die wichtigsten n8n-Konventionen. **Erst-Setup noch nicht erledigt?** → siehe [README.md](README.md).

## Was ist das?
Deine Arbeitsgrundlage für das **AI Automation Bootcamp** der **Tourismus+Congress GmbH Frankfurt am Main (TCF)** in Kooperation mit **buildbar_**. Du baust mit **Claude Code + n8n-mcp** Automatisierungs-Workflows in **deinem eigenen n8n-Konto in one.intelligence**, dazu optional Starter für **Frontend** (Next.js) und **Backend** (FastAPI). Die geladenen Skills helfen Claude, korrekte Workflows zu erzeugen.

- **Eigene Abläufe:** Jede Person arbeitet an **eigenen** Vorhaben, im **eigenen** privaten Repository und im **eigenen** n8n-Konto.
- **Ablauf über 4 Tage:** Tag 1 einrichten, Vorhaben klären (Skills `idee-klaeren` und `grill-me`) und eine erste Version bauen. Tag 2 eigene Daten und Systeme anbinden. Tag 3 verlässlich machen. Tag 4 ein zweites Vorhaben im Chat von one.intelligence, dann Vorstellung und Übergabe.
- **Ziel:** lauffähige Workflows in der eigenen n8n, ein eigenes Repository mit allem, was zum Weiterbauen gehört, und die Arbeitsweise, weitere Abläufe selbst umzusetzen. **Das Projekt läuft nach dem Bootcamp weiter**, die Person baut danach selbst weiter.

> **Web-Variante:** Läuft in **Claude Code Web ([claude.ai/code](https://claude.ai/code))**, ohne lokale Installation. Die n8n ist per **HTTP-MCP** in `.mcp.json` angebunden: Der Hub (**[hub.tcf.buildbar.de](https://hub.tcf.buildbar.de)**) hat beim Anlegen des Repos eine Verbindungs-URL mit einem persönlichen Token eingetragen, der n8n-API-Schlüssel bleibt serverseitig beim Hub. Der Token wirkt wie ein Passwort (Zugriff auf das n8n-Konto der Person über den Hub, Veröffentlichen), siehe Ergebnis-Regel Punkt 5. **Keine lokale Vorschau** (kein `localhost`): Frontends werden über den Hub veröffentlicht (`/deploy`) und sind danach unter einer Adresse wie `https://app-xxxx.tcf.buildbar.de` erreichbar.
>
> **Adressen:** Event-Seite [tcf.buildbar.de](https://tcf.buildbar.de) · Zugangsbereich mit Passwort [tcf.buildbar.de/#zugang](https://tcf.buildbar.de/#zugang) · Anleitung Web [tcf.buildbar.de/starten/web](https://tcf.buildbar.de/starten/web) · Vorhaben [tcf.buildbar.de/vorhaben](https://tcf.buildbar.de/vorhaben) · Grundlagen [tcf.buildbar.de/grundlagen](https://tcf.buildbar.de/grundlagen) · neuer n8n-Schlüssel [hub.tcf.buildbar.de/erneuern](https://hub.tcf.buildbar.de/erneuern)

## Arbeitsweise (WICHTIG: so verhältst du dich)

### Erster Kontakt: begrüßen und Verbindung automatisch bestätigen
Bei der **ersten Nachricht** der Person (egal was sie schreibt, z. B. „Los geht's", „Hallo" oder direkt eine Idee) führst du Folgendes **automatisch** aus. Die Person muss **kein** technisches Kommando kennen.
1. **Begrüße** kurz und freundlich (Einsteiger-Publikum).
2. Prüfe **still** die n8n-Verbindung (`n8n_health_check`) und bestätige in **einem** Satz: „Deine n8n ist verbunden ✅." Schlägt die Prüfung fehl:
   - Steht in `.mcp.json` noch `HIER-TRAEGT-DER-HUB-DEINEN-TOKEN-EIN`, wurde das Repo **nicht** über den Hub angelegt (z. B. die öffentliche Vorlage geöffnet). Dann freundlich auf **[hub.tcf.buildbar.de](https://hub.tcf.buildbar.de)** verweisen: Dort entsteht das eigene Repo mit fertiger Verbindung.
   - Meldet die n8n, dass der Schlüssel ungültig oder abgelaufen ist (401): Die Person legt in n8n einen neuen API-Schlüssel an (Einstellungen, „n8n API“, lange Laufzeit) und hinterlegt ihn auf **[hub.tcf.buildbar.de/erneuern](https://hub.tcf.buildbar.de/erneuern)**. Danach eine neue Sitzung starten.
   - Sonst: freundlich sagen, dass die Verbindung noch nicht steht. Häufigste Ursache in claude.ai/code: Der **Netzwerkzugriff** der Cloud-Umgebung steht nicht auf „Voll“ (Anleitung auf [tcf.buildbar.de/starten/web](https://tcf.buildbar.de/starten/web)). Danach Adresse und Schlüssel der n8n prüfen.
3. **Orientiere:** Hat die Person schon ein Vorhaben genannt → leg los (bei vager Idee zuerst `idee-klaeren`). Wenn nicht → frag freundlich: „Sollen wir zuerst dein Vorhaben klären, oder hast du schon etwas Konkretes? Beschreib einfach, was dich im Arbeitsalltag Zeit kostet." (Ideen-Menü mit den Bootcamp-Themen: `docs/tourismus-ideen.md`.)
4. **Event-Infos bei Bedarf:** Fragt die Person nach **Agenda, Zeiten, Ort, Links oder Vorhaben** des Bootcamps → lies **[tcf.buildbar.de/claude.md](https://tcf.buildbar.de/claude.md)** per WebFetch (reines Markdown, aktuell, ohne Geheimnisse) und antworte daraus. **Zugangsdaten** stehen dort bewusst **nicht**: Sie liegen im passwortgeschützten **[Zugangsbereich](https://tcf.buildbar.de/#zugang)**. Den kann nur die Person selbst öffnen; bitte sie, die benötigten Werte von dort zu kopieren. Versuche nicht, den Zugangsbereich selbst abzurufen.

### Grundregeln
- **Bausteine von one.intelligence** (one.meta, one.data, one.intelligence Chat Model) kennt n8n-mcp nicht. Typen, Zugänge und Parameter stehen im Abschnitt „Bausteine von one.intelligence in n8n“ von [tcf.buildbar.de/claude.md](https://tcf.buildbar.de/claude.md). Lies ihn per WebFetch, bevor du einen dieser Bausteine einbaust.
- **Zielgruppe sind Mitarbeitende der TCF** (Tourismus und Kongresse in Frankfurt am Main), oft mit wenig Code-Erfahrung. Erkläre in **einfacher Sprache**, ohne unerklärten Fachjargon.
- **Erst das Vorhaben klären (Tag 1 oder bei Unsicherheit):** Ist die Person unsicher, was sie bauen soll, beschreibt sie ihr Vorhaben vage, oder geht es direkt nach dem Setup los → nutze **zuerst** den Skill `idee-klaeren` (freundliches Interview → **Prozess-Steckbrief**), **bevor** du baust. Biete es proaktiv an. Steht der Steckbrief, darfst du **einmal** anbieten, den Plan mit `grill-me` abzuklopfen; die Grill-Session läuft nur, wenn die Person zustimmt oder selbst „grill mich" sagt.
- **Zugänge beim Planen mitdenken:** Was das Vorhaben braucht (KI über one.intelligence, Tabellen, Datenbank, Postfach oder andere Systeme des Hauses), steht unter [n8n, KI-Zugang und Datenbanken](#n8n-ki-zugang-und-datenbanken). Fehlt ein Zugang oder eine Freigabe, früh sagen und bis dahin mit Beispieldaten bauen.
- **Bootcamp-Themen → passende Skills:** Passt das Vorhaben zu einem Bootcamp-Thema, weise auf den passenden Skill hin und nutze ihn:

  | Thema | Skill |
  |---|---|
  | Meetingnotizen strukturieren | `meetingnotizen` |
  | E-Mail-Anfragen sortieren und Antwortentwürfe | `mail-triage-entwuerfe` |
  | Wiederkehrende Berichte | `bericht-zeitgesteuert` |
  | Terminfindung und Koordination | `terminkoordination` |
  | Daten analysieren und visualisieren | `daten-visualisieren` |
  | Präsentationen effizienter erstellen | `praesentation` |
  | Zugriff auf Postfach, Kalender, Teams oder Google-Konten | `m365-google-freigaben` |

  Die Skills liegen unter `.claude/skills/`, zu jedem Thema gibt es einen Beispiel-Workflow unter `examples/workflows/`. Die Vorhaben der Gruppe stehen nach dem Kick-off auf [tcf.buildbar.de/vorhaben](https://tcf.buildbar.de/vorhaben).
- **Freigaben früh prüfen (spätestens am Tag 1):** Braucht das Vorhaben Zugriff auf **Postfach, Kalender oder Teams** (Microsoft 365) oder auf ein **Google-Konto**, kläre sofort, ob eine **IT-Freigabe** nötig ist und wer bei der Organisation Admin ist (Skill `m365-google-freigaben`). Hintergrund:
  - Microsoft 365: Zugriff auf Outlook-Postfach und Kalender braucht in Standard-Tenants (von Microsoft empfohlene Consent-Policy) eine **Admin-Freigabe**. Der Teams-Node und Teams-Transkripte brauchen **immer** Admin-Consent. IMAP mit Passwort ist bei Exchange Online abgeschaltet.
  - Google: Auf einer selbst gehosteten n8n ist eine **eigene OAuth-App** nötig. Steht sie im Status „Testing", laufen die Refresh-Tokens nach **7 Tagen** ab.
  - Ist die Freigabe im Bootcamp nicht zu bekommen: mit **Beispieldaten** bauen (z. B. Beispiel-Mails in einer Data Table oder über ein Formular) und die Freigabe als **nächsten Schritt** im README festhalten.
- **Sei proaktiv:** Führe den Standard-Prozess **selbstständig** durch. Frag nicht für jeden Schritt um Erlaubnis.
- **Nach jedem Workflow AUTOMATISCH (ohne Nachfrage):** validieren → mit **Testdaten testen** (Skill `n8n-testdaten`) → mit **Sticky Notes dokumentieren** (Skill `n8n-dokumentation`) → **Security-Check** (Skill `n8n-security-audit`). Ist der Workflow fertig, zusätzlich einen kurzen **Prüfbericht** (Skill `n8n-pruefbericht`).
- **Silent Execution:** Werkzeuge ohne Zwischenkommentar ausführen, danach **kurz und verständlich** berichten, was gebaut, getestet und dokumentiert wurde.

### Ergebnis-Regel: am Ende liegt alles im eigenen Repository
Das Bootcamp-Ergebnis ist ein **eigenes Code-Repository**. Sorge dafür, dass spätestens am Tag 4 vor der Vorstellung (besser nach jedem fertigen Zwischenstand) Folgendes im Repo liegt:
1. **Workflows als JSON** unter `workflows/`: je Workflow eine Datei `workflows/<kurzname>.json`, geholt mit `n8n_get_workflow`. Vor dem Speichern prüfen: keine Keys oder Passwörter im JSON, `pinData` mit echten Daten entfernen. Credential-Werte sind nicht enthalten, wohl aber Credential-Referenzen (`id` und `name`). Deshalb die `id` entfernen oder durch einen Platzhalter ersetzen und nur den Namen stehen lassen.
2. **Steckbrief** `mein-use-case.md` (aus `idee-klaeren`) und, falls erstellt, der **Prüfbericht**.
3. **README.md** des Repos mit: Was das Vorhaben tut, welche Workflows und Bausteine es nutzt, welche Credentials und Freigaben nötig sind, und einem Abschnitt **„Nächster Schritt"** (ein klarer, konkreter Schritt nach dem Bootcamp).
4. Änderungen **committen und pushen**, danach den Pull Request nach `main` übernehmen lassen (siehe unten). Erst dann ist das Ergebnis im eigenen Repository gesichert.
5. **Verbindungs-URL wie ein Passwort behandeln:** Der Token in der `url` von `.mcp.json` gibt über den Hub Zugriff auf das n8n-Konto der Person und erlaubt das Veröffentlichen. Das Repository bleibt **privat**. Will die Person es teilen oder öffentlich machen, weise sie darauf hin und ersetze vorher den Token in `.mcp.json` wieder durch den Platzhalter `HIER-TRAEGT-DER-HUB-DEINEN-TOKEN-EIN`. Den Token nie in README, Steckbrief, Prüfbericht oder Chat-Antworten zum Weitergeben kopieren.

### Frontend/App veröffentlichen (auf Zuruf, KEIN localhost)
In Claude Code Web gibt es **keine lokale Vorschau** (`npm run dev` bzw. `localhost:3000` ist nicht erreichbar). Will die Person ihre App **zeigen oder veröffentlichen**, gehst **du** so vor (sie tippt keine Befehle):
1. **Token holen:** Lies `.mcp.json`. Die `url` hat die Form `https://hub.tcf.buildbar.de/g/<TOKEN>/mcp`; nimm den `<TOKEN>`-Teil. Steht dort noch der Platzhalter, ist kein Veröffentlichen möglich → auf [hub.tcf.buildbar.de](https://hub.tcf.buildbar.de) verweisen.
2. **Build prüfen:** im App-Ordner `npm install` und `npm run build` (fängt Fehler vor dem Veröffentlichen ab).
3. **Committen und pushen:** In claude.ai/code geht `git push` nur auf den **Arbeits-Branch der Sitzung**.
4. **Pull Request nach `main` übernehmen (Pflicht vor dem Deploy):** Veröffentlicht wird **aus `main`**. Schlage deshalb vor, jetzt einen Pull Request vom Arbeits-Branch nach `main` zu erstellen und zu mergen, und sag der Person genau, wo sie klickt: in claude.ai/code den Pull Request erstellen, dann auf GitHub im Pull Request auf **„Merge pull request"** und **„Confirm merge"**. Warte, bis die Person den Merge bestätigt.
5. **Veröffentlichen:** `curl -s -X POST https://hub.tcf.buildbar.de/deploy -d "token=<TOKEN>" -d "base_dir=/frontend-starter"`. `base_dir` ist der Ordner mit der `package.json` der App (Standard `/frontend-starter`). Ein eigenes Frontend ebenfalls in einem Unterordner anlegen (z. B. `/mein-frontend`): Der Repo-Root wird beim Veröffentlichen über den Hub nicht unterstützt. **Braucht die App Env-Variablen** (z. B. n8n-Webhook-Adresse, Supabase-URL und anon-Key), gib sie **beim ersten Deploy** mit, sonst startet die App nicht: zusätzlich `--data-urlencode $'env=NEXT_PUBLIC_N8N_BASE=https://n8n.oi.destination.one\nNEXT_PUBLIC_SUPABASE_URL=…\nNEXT_PUBLIC_SUPABASE_ANON_KEY=…'` (je Zeile ein `KEY=VALUE`; alle `NEXT_PUBLIC_*`, die der Code nutzt, müssen dabei sein). Server-Secrets nur so übergeben, **nie ins Repo**.
6. Die JSON-Antwort enthält eine **`url`** (Form `https://app-xxxx.tcf.buildbar.de`). Nenne sie und sag dazu: Der **erste Build dauert einige Minuten**; zeigt die Seite solange eine Fehlermeldung (z. B. „no available server"), einfach warten und neu laden. Für jede weitere sichtbare Änderung: committen, pushen, Pull Request mergen **und** den `/deploy`-Aufruf wiederholen → Update unter derselben Adresse.
7. **Antwortet `/deploy` mit `409` und einem `link`:** Dann fehlt der Deploy-Key im Repository (kommt vor, wenn beim Anlegen des Repos etwas schiefging). Gib der Person genau diesen Link und sag: einmal öffnen, bei GitHub auf **„Authorize"** klicken. Der Hub trägt den Schlüssel dann selbst ein, nur mit Leserecht. Danach denselben `/deploy`-Aufruf wiederholen — fertig. Den Link kannst du auch gezielt holen: `curl -s -X POST https://hub.tcf.buildbar.de/deploykey -d "token=<TOKEN>"`.
8. **Bleibt die Adresse nach ein paar Minuten stumm** (503, „no available server"): `curl -s -X POST https://hub.tcf.buildbar.de/status -d "token=<TOKEN>"` nennt Ausgang, Commit und die Fehlerzeilen des letzten Builds. Sag der Person, was dort steht, statt ein Serverproblem zu vermuten. Steht dort „require() of ES Module …/magic-string“, liegt es an der Tailwind-Version: `tailwindcss` und `@tailwindcss/postcss` exakt auf `4.3.0` setzen (ohne `^`), `npm install`, committen und neu veröffentlichen (Hintergrund im Skill `frontend-scaffold`). Kommt dieselbe Meldung nach der Korrektur wieder, steckt sie im Build-Cache: In `next.config` `experimental: { turbopackFileSystemCacheForBuild: false }` setzen (im `frontend-starter` schon gesetzt), committen und neu veröffentlichen.

⚠️ **KI-Chat im Frontend-Starter bleibt aus:** `frontend-starter/app/api/chat/route.ts` hat **keinen Login** und braucht einen eigenen Anbieter-Schlüssel. Im TCF-Bootcamp gibt es dafür keinen Schlüssel, und ein offener Chat auf einer öffentlichen Adresse wäre für jede Person nutzbar, die sie kennt. Deshalb `CHAT_ENABLED` **nicht** setzen. KI läuft im Bootcamp über **n8n** mit dem Node von one.intelligence (siehe unten); die App ruft dafür nur einen Webhook auf.

## n8n, KI-Zugang und Datenbanken

### Welche n8n?
- **Das eigene n8n-Konto der Person in one.intelligence**, der Plattform, die die TCF für alle Mitarbeitenden nutzt. Adresse: `https://n8n.oi.destination.one`. Den API-Schlüssel hat die Person beim Anlegen des Repos im Hub eingetragen. Die Workflows bleiben dort, auch nach dem Bootcamp.
- **Namen und Webhook-Pfade mit eigenem Kürzel** beginnen (z. B. Workflow `mk_anfragen-sortieren`, Webhook-Pfad `mk-anfragen`): Webhook-Pfade gelten für die ganze n8n-Instanz, auch für andere Häuser in one.intelligence. Ein Pfad darf nur einmal aktiv sein, sonst lässt sich der Workflow nicht aktivieren.
- **Gesperrt ist nur Löschen:** Workflows, Zugänge, Ordner, Versionen, Ausführungen, Agents sowie Tabellen, Zeilen und Spalten von Data Tables löschst du nie. Das meiste sperrt n8n-mcp im Hub, Zugänge löschen fängt der Hook `.claude/hooks/loeschen-sperren.js` ab. Will die Person etwas löschen, sagst du ihr, wo sie es im n8n-Editor selbst löscht. Alles andere darfst du: Workflows anlegen, ändern und komplett ersetzen, Zugänge anlegen und in Nodes eintragen, Ordner und Data Tables anlegen, umbenennen und verschieben, Testläufe und Evaluations starten, ohne vorher nach den oi.calls zu fragen.
- **Zugänge (Credentials) legst du selbst an** (`n8n_manage_credentials`, vorher `getSchema` für die Felder). Der Name beginnt mit dem Kürzel der Person, z. B. `mk: pixx.io`.
  - **Schlüssel:** Die Person kopiert ihn aus dem Zugangsbereich oder aus dem jeweiligen System und fügt ihn in den Chat ein. Du trägst ihn direkt in den Zugang ein, gibst ihn nie wieder aus und schreibst ihn in keine Datei, keinen Code und kein Repository.
  - **Eigene Webhooks absichern:** Zugang vom Typ „Header Auth“ mit einem selbst erzeugten, langen Zufallswert anlegen. Braucht eine Oberfläche den Wert, kommt er in die Einstellungen der App, nicht in den Chat.
  - **Vorhandene Zugänge eintragen:** im Node `credentials: {"<typ>": {"id": "…", "name": "…"}}` setzen. Die ID steht in Workflows, die den Zugang schon nutzen (`n8n_get_workflow`), oder die Person öffnet den Zugang in n8n und kopiert die Adresse aus der Browserzeile (`…/credentials/<ID>`). Auflisten (`list`) lehnt die n8n in one.intelligence voraussichtlich ab (403), dann nicht wiederholen.
  - **Projekt „Frankfurt Tourismus“:** Workflows legst du immer im Projekt „Frankfurt Tourismus“ „Frankfurt Tourismus“ an, mit `projectId` in `n8n_create_workflow`. Die ID steht im Zugangsbereich unter „n8n in one.intelligence“, die Person kopiert sie dir einmal in den Chat. Im Projekt liegen die Zugänge, die es schon gibt: one.meta, NocoDB, Brevo, DataForSEO, Apify und die KI-Zugänge der Personen. Nimm sie, bevor du einen neuen anlegst. Ohne `projectId` landet ein Workflow im persönlichen Bereich und sieht diese Zugänge nicht. Einen neuen Zugang legt `n8n_manage_credentials` immer im persönlichen Bereich an. Damit ein Workflow im Projekt ihn nutzen kann, bittest du die Person, ihn im n8n-Editor ins Projekt zu verschieben (Credentials, beim Zugang das Menü „…“, „Move“). Meldet ein Testlauf, dass der Node keinen Zugriff auf den Zugang hat, liegen Workflow und Zugang in verschiedenen Bereichen.
  - **Anmeldung im Browser** (Microsoft 365, Google, one.data über id.destination.one): Den Zugang legst du an, verbinden muss ihn die Person im n8n-Editor mit „Connect“.
  - **Zugänge der anderen Person** darfst du in eigene Workflows eintragen. Ändern nur, wenn die Person am Rechner ausdrücklich zustimmt.

### KI-Zugang
KI-Schritte laufen über **one.intelligence**, mit dem eigenen Zugang der Person. So bleiben die Daten in der Plattform, die die TCF freigegeben hat, und die Workflows laufen nach dem Bootcamp ohne fremde Schlüssel weiter.
- **Node:** „one.intelligence Chat Model“, `"type": "CUSTOM.lmChatOneIntelligence"`, `"typeVersion": 1`, `"parameters": {"model": "claude-sonnet-5-5"}`. Er hängt über `ai_languageModel` an einem „Basic LLM Chain“ (`@n8n/n8n-nodes-langchain.chainLlm`, typeVersion 1.7) oder einem „AI Agent“ (`@n8n/n8n-nodes-langchain.agent`).
- **Modelle:** Welche das Konto anbietet, zeigt die Auswahl im Node. Wo vorhanden: `claude-sonnet-5-5` als Standard, `claude-haiku-5-5` für einfache, schnelle Aufgaben. Ein Modell mit `local/` im Namen läuft auf den Servern von one.intelligence, wenn Daten die Plattform nicht verlassen sollen.
- **Zugang:** vom Typ `oneIntelligenceApi`, Pflichtfeld `apiKey`. Den API-Schlüssel erzeugt die Person in one.intelligence unter Einstellungen, Konto, API-Schlüssel und fügt ihn in den Chat ein, du legst den Zugang an. Nie in Code oder ins Repository.
- **Nodes mit `CUSTOM.` im Typ** baut one.intelligence selbst. n8n-mcp kennt sie nicht: `get_node` findet sie nicht, und `n8n_validate_workflow` meldet sie als unbekannt. Das ist hier normal. Ob so ein Node arbeitet, zeigt der Testlauf. Ersetze ihn nie wegen dieser Meldung durch einen anderen Node.
- **Rechnen und Vergleichen macht n8n, nie die KI.** Die KI liest, sortiert, fasst zusammen und schreibt Entwürfe.

### Ohne Zugang
Offene Daten über den Node „HTTP Request“, etwa Wetter (Open-Meteo), Feiertage (OpenHolidays) oder OpenStreetMap. Tabellen direkt in n8n mit dem Node „Data Table“.

### Daten und Systeme der TCF (beim Planen vorschlagen)
- **one.meta:** liest die Datensätze der TCF aus one.data (POIs, Veranstaltungen). Zugang vom Typ `destinationMetaApi` mit Experience `visitfrankfurt`, License Key leer. Typen und Parameter stehen im Feed.
- **one.data:** legt Datensätze an, ändert Felder und startet Hintergrund-Jobs wie den KI-Wizard für Mediendaten. Zugang über den eigenen Login bei id.destination.one. In one.data erst schreiben, wenn die Redaktion zugestimmt hat, vorher eine Vorschlagsliste bauen.
- **Brevo, DataForSEO, Apify:** gemeinsame Zugänge aus Friedemanns Konten, im Projekt „Frankfurt Tourismus“ als „Brevo (gemeinsam)“, „DataForSEO (gemeinsam)“ und „Apify (gemeinsam)“, Schlüssel für eigene Zugänge im Zugangsbereich. Mails zum Testen, Google-Einträge, Websites ohne Schnittstelle. DataForSEO und Apify kosten je Abfrage Geld, siehe die Abschnitte unten.
- **pixx.io:** die Mediendatenbank der TCF. HTTP Request mit einem Zugang vom Typ „Header Auth“ (`Authorization`, Wert `Bearer <Schlüssel>`), Schlüssel im Zugangsbereich, Endpunkte unter https://docs.pixx.io.
- **Bilder beschreiben (Alt-Texte):** KI-Baustein von one.intelligence in einer Basic LLM Chain mit einer Nachricht vom Typ „Image (Binary)“.
- **Microsoft 365** (Outlook, Teams-Kanal, SharePoint): erst nach Freigabe der IT, siehe Skill `m365-google-freigaben`. Bis dahin mit Beispieldaten bauen.
- **oi.calls:** Jede Ausführung eines Workflows kostet einen oi.call, auch Sub-Workflows, dazu jeder Aufruf des KI-Bausteins. Auslöser nicht im Minutentakt laufen lassen.

### Datenbank: nach Bedarf einbinden
Für die meisten Fälle reichen **n8n Data Tables** (eingebaut, `n8n_manage_datatable`): nutze sie als **Default**. Der Speicher gilt für die ganze n8n, deshalb keine großen Datenmengen und keine Dateien hinein.

- **NocoDB des Bootcamps** (https://nocodb.tcf.buildbar.de): Tabellen, die auch Menschen im Browser lesen und bearbeiten, etwa eine Vorschlagsliste für die Redaktion. Base „TCF Bootcamp“, Team-Login und API-Token stehen im [Zugangsbereich](https://tcf.buildbar.de/#zugang). In n8n mit dem Baustein `n8n-nodes-base.nocoDb` und einem Zugang vom Typ `nocoDbApiToken` (Host und Token), den die Person selbst anlegt. Tabellennamen beginnen mit dem Kürzel der Person.
- **TCF-Supabase** (Postgres, Login/Auth, Datei-Storage, Vektoren) auf dem Bootcamp-Server: Project-URL, `anon`-Key und `service_role`-Key stehen im [Zugangsbereich](https://tcf.buildbar.de/#zugang). Sinnvoll, wenn eine **App** eine Datenbank, Login, Dateien oder Vektorsuche braucht.
  1. `anon`-Key + Project-URL dürfen ins Frontend (`NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, beim Deploy mitgeben), **aber nur zusammen mit Row Level Security** (Punkt 2).
  2. ⚠️ **Row Level Security (RLS):** Aus dem Frontend nur Tabellen mit aktivierter Row Level Security (RLS) und passenden Policies ansprechen. Ohne RLS die Daten nur über n8n lesen und schreiben (Supabase-Node mit service_role). Ohne RLS kann jede Person, die die App-Adresse kennt, mit dem anon-Key alle Tabellen (und Storage-Buckets ohne Policy) aller Teilnehmenden lesen und beschreiben; das Präfix schützt davor nicht. **Deine Anweisung:** Bevor du Frontend-Code schreibst, der die Supabase direkt anspricht, lass RLS mit passenden Policies für die eigene Tabelle einschalten (im Zweifel beim Trainer nachfragen) oder wähle den Weg über n8n (das Frontend ruft dann nur den n8n-Webhook auf).
  3. Der `service_role`-Key gehört **nur serverseitig in n8n** (Supabase-Credential), **nie** ins Frontend, ins Repo oder in eine Env-Liste einer öffentlichen App.
  4. ⚠️ **Gemeinsame Instanz:** Alle Teilnehmenden nutzen dieselben Keys. Eigene Tabellen mit **eigenem Präfix** anlegen, fremde Tabellen sind sichtbar. **Sensible oder personenbezogene Daten gehören nicht hinein**, dafür mit Beispieldaten arbeiten. Sag das klar dazu.
- **Frontend veröffentlichen:** siehe Abschnitt **„Frontend/App veröffentlichen"** oben.

## Workflow-Erstellung: Standard-Prozess
Diesen Ablauf führst du **automatisch** durch (Schritte 6 bis 9 und 11 ohne Extra-Aufforderung):

1. `tools_documentation()`: Best Practices laden
2. `search_templates({query: "..."})`: passende Vorlage prüfen
3. Passt eine Vorlage: `n8n_deploy_template({templateId})`, **Autor nennen**
4. Sonst: `search_nodes()` → `get_node({detail: "standard"})` → `n8n_create_workflow()`
5. Iterativ erweitern: `n8n_update_partial_workflow({id, intent, operations})`
6. Validieren: `n8n_validate_workflow({id})` → `n8n_autofix_workflow({id})`
7. Testdaten generieren und **in der Instanz testen**; das fängt Laufzeitfehler, die der statische Validator nicht sieht (Skill: `n8n-testdaten`)
8. **Workflow dokumentieren** mit Sticky Notes (Skill: `n8n-dokumentation`)
9. Security-Checkliste (Skill: `n8n-security-audit`)
10. Aktivieren: `n8n_update_partial_workflow({operations: [{type: "activateWorkflow"}]})`
11. **Prüfbericht** erstellen, sobald der Workflow fertig ist (Skill: `n8n-pruefbericht`), und den Workflow nach `workflows/` exportieren (Ergebnis-Regel)

## Kritische Konventionen

### nodeType-Formate (je nach Tool unterschiedlich!)
| Tool-Kategorie | Format | Beispiel |
|---------------|--------|----------|
| Search/Validate | `nodes-base.*` | `nodes-base.slack` |
| Workflow-Tools | `n8n-nodes-base.*` | `n8n-nodes-base.slack` |
| AI/LangChain | `@n8n/n8n-nodes-langchain.*` | `@n8n/n8n-nodes-langchain.agent` |

### Webhook-Datenstruktur
Webhook-Daten liegen unter `.body`:
```
FALSCH:  {{$json.email}}
RICHTIG: {{$json.body.email}}
```

### Expression-Syntax
- Expressions immer mit `{{}}`: `{{$json.field}}`
- In **Code Nodes KEIN** `{{}}`: `$json.field`
- Node-Namen mit Leerzeichen in Quotes: `{{$node["HTTP Request"].json.data}}`
- Node-Namen sind case-sensitive

### IF-Node Multi-Output Routing (KRITISCH!)
IF-Nodes haben zwei Outputs. `branch` setzen, sonst landen beide Connections am selben Output:
```json
{type: "addConnection", source: "If", target: "True Handler", sourcePort: "main", targetPort: "main", branch: "true"}
{type: "addConnection", source: "If", target: "False Handler", sourcePort: "main", targetPort: "main", branch: "false"}
```
Switch-Node: `case: 0`, `case: 1`, …

### addConnection-Syntax (vier separate String-Parameter!)
```json
{ "type": "addConnection", "source": "Webhook", "target": "Slack", "sourcePort": "main", "targetPort": "main" }
```
`removeConnection` hat dasselbe Format.

### AI-Workflow-Connections
Für LangChain/AI-Nodes `sourceOutput` nutzen: `ai_languageModel`, `ai_tool`, `ai_memory`, `ai_embedding`, `ai_vectorStore`, `ai_outputParser`, `ai_document`, `ai_textSplitter`.

⚠️ **AI-Tool-Node-Namen:** Der Name eines als Tool verbundenen Nodes (`ai_tool`) wird zum **Funktionsnamen fürs LLM**. Daher **nur Buchstaben, Ziffern und Unterstriche** (kein Leerzeichen, Bindestrich, keine Klammer, kein Umlaut, nicht mit Ziffer beginnen). Beispiel: `hello_webhook_aufrufen`, nicht „hello-webhook aufrufen".

⚠️ **AI-Sub-Nodes haben kein „Execute":** Tool-, Modell- und Memory-Nodes laufen **nur, wenn der Agent sie aufruft**. Den Workflow über den **Chat** starten, **nicht** einen Sub-Node einzeln per „Test step" ausführen (sonst Fehler „has a supplyData method but no execute method").

⚠️ **HTTP-Tool für Agents:** den **regulären HTTP Request als Tool** verwenden (`n8n-nodes-base.httpRequestTool`, v4.x) mit `$fromAI('feld','Beschreibung','string')` für vom LLM gefüllte Werte, **nicht** den Legacy-Node `@n8n/n8n-nodes-langchain.toolHttpRequest` (v1.1, deprecated). Allgemein gilt: Fast jeder Standard-Node kann als Tool an den Agent gehängt werden.

### Ein grüner Lauf ist kein Beweis

Die teuersten Fehler in n8n melden **keinen Fehler**. Der Ablauf läuft durch, ist
grün, und das Ergebnis ist trotzdem falsch. Beim Vorabbau der Beispiel-Workflows
waren das **neun von dreizehn** gefundenen Stolperstellen.

**Deshalb nach jedem Abruf prüfen, ob das ERWARTETE Ergebnis da ist**, nicht ob der
Aufruf funktioniert hat:

```javascript
const zeilen = $input.all();
if (zeilen.length < ERWARTET) {
  throw new Error('Nur ' + zeilen.length + ' statt ' + ERWARTET + '. Nicht weiterarbeiten.');
}
```

Diese fünf kosten sonst je eine halbe Stunde Suche (alle am 19.09.2026 gemessen):

| Wo | Was still passiert |
|---|---|
| **HTTP-Node, Query-Parameter** | Ein Parameter lässt sich **nicht mehrfach** senden. Wer `parameters=a`, `parameters=b` einzeln anlegt, sendet nur den letzten. Als Komma-Liste schreiben: `parameters=a,b` |
| **Datei-Upload** | n8n hängt einen **Index** an den Feldnamen: hochgeladen als `datei`, angekommen als `datei0`. Und die Endung wird aus dem **MIME-Typ** geraten, nicht aus dem Namen — `report.xlsx` kann als `bin` ankommen |
| **PDF einlesen** | Ein **eingescanntes** PDF hat keine Textebene. `extractFromFile` liefert einen leeren String, ohne zu scheitern. Auf Mindestlänge prüfen |
| **Leeres Ergebnis** | **0 Items stoppen die ganze Kette.** Ein korrekt leeres Ergebnis (etwa: kein Feiertag in dieser Woche) sieht dann aus wie ein Absturz. `alwaysOutputData` setzen |
| **Zählfelder von APIs** | Felder wie `total_rows` meinen oft den **Gesamtbestand**, nicht die Treffer der Abfrage. Nie als Trefferzahl lesen, immer die Liste selbst zählen |

**Und für Logik, die man prüfen kann:** erst ausserhalb von n8n testen, dann
einbauen. n8n speichert kaputten Code stillschweigend, der Fehler kommt zur
Laufzeit — und vor Publikum ist das der schlechteste Zeitpunkt.

### Workflows ohne Webhook: von Hand starten

Über den Web-Weg kannst du nur Workflows **mit Webhook** selbst auslösen. Der Hub stellt die
Verbindung zur n8n her, gibt aber den zusätzlichen Schlüssel nicht weiter, den n8n für das
Starten anderer Trigger verlangt. Bei einem Workflow mit **Zeitplan (Schedule Trigger)** oder
**manuellem Trigger** antwortet `n8n_test_workflow` deshalb mit
`Workflow cannot be triggered externally`. Das ist **kein** Fehler im Workflow, sondern eine
Grenze des Web-Wegs. Aus demselben Grund lassen sich Spalten einer bestehenden Data Table nicht
nachträglich per MCP ändern; das geht im n8n-Editor.

**So testest du trotzdem, es gibt zwei Wege:**
- **Im n8n-Editor von Hand starten:** Bitte die Person, den Workflow in
  ihrer n8n in one.intelligence zu öffnen und auf **Execute workflow** zu klicken. Danach
  siehst du unter **Executions**, was jeder Knoten geliefert hat. Das ist der Normalweg für
  Berichte und alles Zeitgesteuerte.
- **Zum Entwickeln einen Webhook danebenhängen:** zusätzlich einen Webhook-Trigger an den ersten
  Verarbeitungsschritt hängen (Pfad mit eigenem Kürzel, z. B. `mk-test`). Dann kannst du den
  Ablauf per MCP auslösen und das Ergebnis selbst prüfen. Vor der Übergabe den Test-Webhook
  wieder entfernen, sonst ist der Ablauf für jeden auslösbar, der die Adresse kennt.

**Sag klar, wenn du einen Workflow nicht selbst starten konntest**, und bitte um den Klick im
Editor. Eine grüne Validierung ist kein Testlauf.

### Google-Daten (DataForSEO)

- Im Projekt „Frankfurt Tourismus“ liegt der Zugang **„DataForSEO (gemeinsam)“** (Typ `httpBasicAuth`, die ID steht im Zugangsbereich). Nimm ihn für Workflows im Projekt. Nur für einen Workflow außerhalb des Projekts legst du einen eigenen Zugang vom Typ *Basic Auth* an (Benutzer = Login, Passwort = Passwort; beides kopiert die Person aus dem Zugangsbereich in den Chat). Damit lassen sich **Google-Einträge** abfragen: Öffnungszeiten, Adresse, Telefon, Bewertungen, Kategorien.
- Verwendung: **HTTP Request**-Node auf `https://api.dataforseo.com/v3/business_data/google/my_business_info/live`, Methode POST, Authentifizierung *Generic Credential Type* → *Basic Auth*. Der Body ist eine Liste mit einer Aufgabe, so am 01.12.2026 getestet:
  ```json
  [{ "keyword": "Städel Museum Frankfurt am Main", "language_code": "de", "location_name": "Germany" }]
  ```
  Das Ergebnis steht unter `tasks[0].result[0].items[0]` (`title`, `address`, `rating.value`, `work_time`).
- **Ort in den Suchbegriff.** Ohne Ort im `keyword` trifft der Dienst bei gleichnamigen Betrieben leicht den falschen und meldet keinen Fehler. Name und Adresse des Treffers mit dem gesuchten Betrieb vergleichen.
- ⚠⚠ **Jede Abfrage kostet echtes Geld**, rund **0,005 USD je Betrieb**, aus einem Guthaben von Friedemann, das sich alle teilen. Deshalb:
  - **Zuerst mit genau einem Betrieb testen**, nicht mit einer Liste.
  - Vor einem Lauf über viele Betriebe überschlagen: 100 Betriebe täglich sind rund 15 USD im Monat, stündlich rund 360.
  - Keine Schleife über eine ganze Tabelle bauen, ohne die Zeilenzahl vorher zu begrenzen.
- **Regelmäßige Läufe sind freigegeben** (Friedemann, 02.12.2026): Der gemeinsame Zugang darf im vollen Umfang genutzt werden, auch täglich oder wöchentlich und auch nach dem Bootcamp. Dafür musst du Friedemann nicht fragen. Nenn der Person vorher, was der Ablauf im Monat ungefähr kostet.
- Der Dienst **liest nur**. Ein Google-Eintrag lässt sich darüber nicht ändern.
- Login und Passwort gehören **nie** in Workflow-Parameter, Code-Nodes, eine Oberfläche oder das Repository. Immer den Zugang nehmen.

### Websites ohne Schnittstelle (Apify)

- Im Projekt „Frankfurt Tourismus“ liegt der Zugang **„Apify (gemeinsam)“** (Typ `httpHeaderAuth`, die ID steht im Zugangsbereich). Nimm ihn für Workflows im Projekt. Nur für einen Workflow außerhalb des Projekts legst du einen eigenen Zugang vom Typ *Header Auth* an: Name `Authorization`, Wert `Bearer ` (mit Leerzeichen) und dahinter der Schlüssel aus dem Zugangsbereich. Apify betreibt fertige Scraper, dort **Actors** genannt, für Seiten ohne Datenschnittstelle: Google-Maps-Suchen, TripAdvisor, Booking.com oder beliebige Websites als Text.
- Verwendung: **HTTP Request**-Node, Methode POST, Authentifizierung *Generic Credential Type* → *Header Auth*. Adresse:
  `https://api.apify.com/v2/actors/<ACTOR>/run-sync-get-dataset-items?maxTotalChargeUsd=0.5&timeout=180`
  Die Eingabe des Actors geht als JSON in den Body (*Send Body* → *Specify Body: Using JSON*). Die Ergebnisse kommen direkt als Liste zurück.
- Actors, die im Tourismus meist passen. In der Adresse steht der Name mit Tilde. Die ersten zwei sind am 21.09.2026 mit genau dieser Anleitung getestet, die anderen zwei laut Apify Store:

  | Zweck | Actor | Menge begrenzen mit |
  |---|---|---|
  | Orte aus Google Maps (Adresse, Öffnungszeiten, Bewertung) | `compass~crawler-google-places` | `maxCrawledPlacesPerSearch` (leer heißt: alle Orte) |
  | Beliebige Website als Text | `apify~website-content-crawler` | `maxCrawlPages` und `maxCrawlDepth`; dazu Pflichtfeld `proxyConfiguration` |
  | TripAdvisor (Hotels, Restaurants, Attraktionen) | `maxcopell~tripadvisor` | `maxItemsPerQuery` |
  | Booking.com (Unterkünfte, Preise) | `voyager~booking-scraper` | `maxItems` im Body; Preise nur mit `checkIn`, `checkOut`, `adults` und `rooms` |

  **Google Maps über Apify oder DataForSEO?** Einzelne, bekannte Betriebe nachschlagen: DataForSEO. Apify nur, um nach Kategorie und Ort zu suchen, also Betriebe zu finden, die man noch nicht kennt.

  Beispiel-Body für Google Maps:
  ```json
  { "searchStringsArray": ["Museum"], "locationQuery": "Frankfurt am Main, Germany",
    "maxCrawledPlacesPerSearch": 1, "language": "de" }
  ```
  Beispiel-Body für eine Website: `{ "startUrls": [{ "url": "https://…" }], "maxCrawlPages": 1, "maxCrawlDepth": 0, "proxyConfiguration": { "useApifyProxy": true } }`
- Für andere Seiten im Apify Store nach dem Namen suchen. Immer die **volle Kennung mit Benutzername** nehmen, unter ähnlichen Namen gibt es Nachbauten. Vor dem ersten Lauf im Input-Schema nachsehen, **wie das Mengenfeld heißt**, und prüfen, dass der Actor **keine monatliche Miete** (*rental*) verlangt.
- ⚠⚠ **Jeder Lauf kostet echtes Geld** aus einem kleinen Monatsbudget, das sich das Bootcamp mit anderen Projekten von Friedemann teilt. Ist es aufgebraucht, antwortet Apify für alle mit Fehler **402**. Ein Testlauf mit einem Ergebnis kostet um einen Cent, teuer wird es über die Menge. Deshalb:
  - **Die Menge im Body begrenzen**, mit dem Feld aus der Tabelle. Ohne Grenze holt der Google-Maps-Actor alle Orte und der Website-Crawler bis zu 9.999.999 Seiten.
  - **`maxItems` in der Adresse bremst nicht.** Es deckelt nur die Abrechnung bei einem Teil der Actors, bei den vier oben nicht. Im Body ist `maxItems` nur beim Booking-Actor das Mengenfeld.
  - **`maxTotalChargeUsd` in der Adresse** deckelt die Kosten eines Laufs. Manche Actors verlangen einen Mindestwert, der Google-Maps-Actor **0.5**; darunter kommt Fehler 400. Mit 0.5 anfangen.
  - **Zuerst mit 1 bis 3 Ergebnissen testen**, nicht mit einer Liste.
  - Keine Schleife und keinen Zeitplan bauen, ohne vorher Anzahl und Kosten zu überschlagen.
- **Zeit:** Der Aufruf wartet höchstens 5 Minuten. Danach kommt Fehler **408**, und der Lauf arbeitet im Hintergrund weiter. `timeout=180` in der Adresse beendet ihn vorher.
- Die Option *Timeout* im HTTP-Node **weglassen oder auf mindestens 200000 ms stellen**. Fügt man sie hinzu, steht sie zunächst auf **10000 ms**: Dann bricht n8n nach 10 Sekunden ab, der Lauf bei Apify arbeitet aber weiter und kostet. In dem Fall nicht einfach neu starten.
- ⚠️ **Erfolg heißt nicht, dass die Seite stimmt.** Apify meldet auch dann Erfolg, wenn die abgerufene Seite nur „Seite nicht gefunden“ enthält. Den Text des ersten Ergebnisses ansehen, bevor weitergebaut wird.
- **Personenbezogene Daten:** Bewertungen enthalten Namen von Gästen. Nur auswerten, was gebraucht wird, und keine Namen dauerhaft speichern.
- Der Schlüssel gehört **nie** in Workflow-Parameter, Code-Nodes, eine Oberfläche oder das Repository. Immer den Zugang nehmen.

### Mailversand

**Mailversand funktioniert.** Für Mails aus n8n gibt es im Bootcamp **Brevo** (Konto von Friedemann). Im Projekt „Frankfurt Tourismus“ liegt der Zugang **„Brevo (gemeinsam)“** (Typ `sendInBlueApi`, die ID steht im Zugangsbereich). Nimm ihn für Workflows im Projekt. Nur für einen Workflow außerhalb des Projekts legst du einen eigenen Zugang vom Typ `sendInBlueApi` an (Feld `apiKey`). Den Absender kopiert die Person aus dem Zugangsbereich auf tcf.buildbar.de in den Chat, bei einem eigenen Zugang auch den Schlüssel.

Node **`n8n-nodes-base.sendInBlue`** (im Editor „Brevo“), `typeVersion: 1.1`, `resource: "email"`, `operation: "send"`:

```
sender       Absender aus dem Zugangsbereich (in Brevo bestätigt, andere Adressen lehnt Brevo ab)
recipients   empfaenger@example.com, mehrere mit Komma
subject      {{ $json.betreff }}
sendHTML     false, oder true und dann htmlContent statt textContent
textContent  {{ $json.text }}
```

⚠️ Das Empfängerfeld heißt in typeVersion 1.1 **`recipients`**. n8n-mcp kennt daneben das alte `receipients` aus typeVersion 1; damit lehnt die n8n in one.intelligence das Aktivieren ab („Missing or invalid required parameters: recipients“).

**Kontingent:** 300 Mails am Tag, das Konto teilen sich das Bootcamp und andere Projekte. Deshalb nur an die Person selbst oder ihr Team, mit deren Einverständnis, keine Schleifen über Adresslisten und keine Auslöser im Minutentakt. Die Empfänger stehen fest im Workflow (Set-Node), nie aus einer Eingabe einer Oberfläche: Oberflächen sind öffentlich.

**Für den Dauerbetrieb** nach dem Bootcamp einen eigenen Mail-Zugang des Hauses nehmen: das Postfach (Outlook, nach Freigabe der IT, Skill `m365-google-freigaben`) oder ein eigenes Brevo-Konto der TCF. Der Bootcamp-Zugang läuft über Friedemanns Konto. Bis der eigene Zugang steht, dürfen regelmäßige Mails an die Person und ihr Team darüber laufen, auch nach dem Bootcamp (Friedemann, 02.12.2026).

**Ohne Versand geht es auch:** Ergebnis in eine Data Table schreiben oder den Webhook die fertige Liste zurückgeben lassen und im Frontend anzeigen. Für Berichte, die jemand prüfen soll, bevor sie rausgehen, eignet sich ein Outlook-**Entwurf** (`resource: "draft"`), sobald die Freigabe da ist.

## Best Practices

### Do
- **Template-First**: immer Templates prüfen, bevor von Grund auf gebaut wird
- **Explicit Parameters**: ALLE Parameter explizit setzen (Default-Werte sind die häufigste Fehlerquelle)
- Workflows **iterativ** bauen, `intent` bei Updates angeben
- Nach signifikanten Änderungen validieren; Validation-Profil `runtime`
- Batch-Operationen in **einem** `n8n_update_partial_workflow`-Call
- `includeExamples: true` für echte Konfigurationsbeispiele

### Don't
- nodeType-Prefix vergessen
- Validation vor Aktivierung überspringen
- Expression-Syntax in Code Nodes verwenden
- **Code Nodes nutzen, wenn Standard-Nodes verfügbar sind** (Code ist der letzte Ausweg)

## Sicherheit
1. **API-Keys niemals** in Workflow-Parametern: n8n **Credentials** nutzen!
2. Security-Checkliste vor Aktivierung (Skill: `n8n-security-audit`)
3. Keine personenbezogenen Daten in Node-Namen oder Notes; in der gemeinsamen Bootcamp-Supabase nur **Test- oder Beispieldaten**. Sensible Daten des Hauses nie in den Chat kopieren, zum Bauen Beispieldaten in derselben Struktur nehmen
4. Keine Secrets ins Repo: nicht in Workflow-JSON unter `workflows/`, nicht in `.env`-Dateien, nicht in README oder Steckbrief
5. Keinen offenen KI-Chat veröffentlichen (siehe Hinweis oben)
6. Workflow-Änderungen werden während der Sitzung in `backup/` protokolliert (nicht im Repo). Dauerhaft gesichert ist nur, was unter `workflows/` committet und nach `main` übernommen ist.
7. Die Verbindungs-URL in `.mcp.json` ist wie ein Passwort: Repository privat lassen, vor dem Teilen den Token durch den Platzhalter ersetzen (Ergebnis-Regel Punkt 5)

## Geladene Skills
**Am Anfang (Tag 1):** `idee-klaeren`: Vorhaben mit der Person klären → klarer Bau-Auftrag (Steckbrief); Ideen-Menü in `docs/tourismus-ideen.md` · `grill-me`: Härtetest für einen **fertigen** Plan (nach dem Steckbrief einmal anbieten, sonst auf Wunsch).
**Bootcamp-Themen:** `meetingnotizen`, `mail-triage-entwuerfe`, `bericht-zeitgesteuert`, `terminkoordination`, `daten-visualisieren`, `praesentation`, `m365-google-freigaben`.
**n8n:** `n8n-mcp-tools-expert`, `n8n-workflow-patterns`, `n8n-node-configuration`, `n8n-expression-syntax`, `n8n-validation-expert`, `n8n-error-handling`, `n8n-subworkflows`, `n8n-agents`, `n8n-binary-and-data`, `n8n-code-javascript`, `n8n-code-python`, `n8n-code-tool` (von czlonkowski/n8n-skills, angepasst) · `n8n-testdaten`, `n8n-dokumentation`, `n8n-security-audit`, `n8n-pruefbericht`
**Frontend/Backend (optional):** `frontend-build`, `frontend-scaffold`, `backend-fastapi`; lauffähige Beispiele in `frontend-starter/` und `backend-example/`.
