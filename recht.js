"use strict";

// ---------- Datenschutz, Impressum, Einwilligung für Google Analytics ----------
// GA lädt NUR nach aktiver Einwilligung. Die App funktioniert auch bei „Ablehnen“ vollständig.

const Recht = (() => {
  const GA_ID = "G-50ZXFKL0NC"; // Measurement-ID, z. B. "G-XXXXXXXXXX"; leer = GA aus, kein Banner
  const KEY = "lingenlernt-einwilligung"; // "ja" | "nein"
  const STAND = "3. Dezember 2026";
  const KONTAKT = { name: "Stefan Guericke", mail: "s.guericke@hs-osnabrueck.de" };

  const wahl = () => localStorage.getItem(KEY);
  let geladen = false;

  function ladeGa() {
    if (!GA_ID || geladen) return;
    geladen = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { dataLayer.push(arguments); };
    gtag("js", new Date());
    gtag("config", GA_ID, {
      send_page_view: false, // Seitenaufrufe sendet seite() selbst (Hash-Routing)
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
    });
    const s = document.createElement("script");
    s.async = true;
    s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_ID)}`;
    document.head.appendChild(s);
    seite();
  }

  // Seitenaufruf für das Hash-Routing (#/fach/jahrgang/thema).
  function seite() {
    if (!geladen || !window.gtag) return;
    gtag("event", "page_view", { page_location: location.href, page_path: location.hash.replace(/^#/, "") || "/", page_title: document.title });
  }
  // Eigene Ereignisse, z. B. ereignis("aufgabe_geprueft", {ergebnis: "richtig"}). Ohne Einwilligung passiert nichts.
  // Zum Testen: localStorage["lingenlernt-debug"] = "1" schreibt jedes Ereignis in die Konsole (ohne an Google zu senden).
  function ereignis(name, daten = {}) {
    if (localStorage.getItem("lingenlernt-debug")) console.info("[Statistik]", name, JSON.stringify(daten));
    if (geladen && window.gtag) gtag("event", name, daten);
  }

  function setze(w) {
    localStorage.setItem(KEY, w);
    document.getElementById("einwilligung")?.remove();
    if (w === "ja") ladeGa();
    else if (geladen) {
      // Letztes Ereignis noch unter der bisherigen Einwilligung, dann Widerruf umsetzen.
      let weiter = false;
      const fertig = () => { if (weiter) return; weiter = true; widerrufen(); };
      ereignis("statistik_deaktiviert", { transport_type: "beacon", event_callback: fertig });
      setTimeout(fertig, 800);
    }
  }

  function widerrufen() {
    // Widerruf: GA-Cookies löschen und neu laden, damit gtag nicht mehr läuft.
      document.cookie.split(";").map((c) => c.split("=")[0].trim()).filter((n) => n.startsWith("_ga"))
        .forEach((n) => { for (const d of [location.hostname, "." + location.hostname, ""]) document.cookie = `${n}=; Max-Age=0; path=/; ${d ? "domain=" + d : ""}`; });
      location.reload();
  }

  function banner(erzwingen) {
    if (!GA_ID) return;
    if (!erzwingen && wahl()) return;
    document.getElementById("einwilligung")?.remove();
    const b = document.createElement("div");
    b.id = "einwilligung";
    b.className = "einwilligung";
    b.setAttribute("role", "dialog");
    b.setAttribute("aria-label", "Einwilligung Statistik");
    b.innerHTML = `<p><strong>Hilfst du mit, LingenLernt besser zu machen? 🙂</strong><br>
      Ich möchte gern verstehen, welche Themen und Funktionen euch beim Lernen wirklich helfen und wo es hakt. Dafür würde ich mit deiner Erlaubnis Google Analytics nutzen. Google setzt dabei Cookies, die Daten sind pseudonymisiert und können auch in die USA gehen. Deine Antworten sehe ich dabei nicht.<br>
      Ganz freiwillig: Die App funktioniert auch ohne Einwilligung vollständig. Ändern kannst du deine Wahl jederzeit unten unter „Cookie-Einstellungen“. <a href="#/datenschutz">Mehr erfahren</a></p>
      <div class="knoepfe"><button data-wahl="nein">Nein, danke</button><button data-wahl="ja">Ja, gern</button></div>`;
    b.addEventListener("click", (e) => { const w = e.target.dataset?.wahl; if (w) setze(w); });
    document.body.appendChild(b);
  }

  function start() {
    if (wahl() === "ja") ladeGa();
    else banner(false);
    const fuss = document.createElement("footer");
    fuss.className = "fuss";
    fuss.innerHTML = `<a href="#/datenschutz">Datenschutz</a> · <a href="#/impressum">Impressum</a>${GA_ID ? ` · <a href="#" data-cookies>Cookie-Einstellungen</a>` : ""}`;
    fuss.addEventListener("click", (e) => {
      const ziel = e.target.closest("a");
      if (!ziel) return;
      if ("cookies" in ziel.dataset) { e.preventDefault(); ereignis("cookie_einstellungen_geoeffnet"); banner(true); }
      else ereignis("fusszeile_klick", { ziel: ziel.getAttribute("href").replace("#/", "") });
    });
    document.body.appendChild(fuss);
  }

  const impressum = () => `<div class="karte recht">
    <h2 style="margin-top:0">Impressum</h2>
    <p><strong>Verantwortlich für den Inhalt</strong><br>${KONTAKT.name}<br>Hochschule Osnabrück, Campus Lingen<br>Kaiserstraße 10c<br>49809 Lingen (Ems)<br>E-Mail: <a href="mailto:${KONTAKT.mail}">${KONTAKT.mail}</a></p>
    <p>LingenLernt ist ein Übungsangebot zur Klausurvorbereitung. Aufgaben und Beispiellösungen sind KI-gestützt erstellt und ohne Gewähr für Korrektheit; sie sind nicht repräsentativ für die Klausur.</p>
    <p class="leise">Für Inhalte verlinkter externer Seiten (z. B. Claude, ChatGPT) sind deren Betreiber verantwortlich.</p>
  </div>`;

  const datenschutz = () => `<div class="karte recht">
    <h2 style="margin-top:0">Datenschutzhinweise</h2>
    <p class="leise">Stand: ${STAND}</p>
    <h3>1. Verantwortlicher</h3>
    <p>Hochschule Osnabrück, Albrechtstraße 30, 49076 Osnabrück, vertreten durch das Präsidium. Weitere Angaben findest du auf der <a href="https://www.hs-osnabrueck.de/datenschutz/" target="_blank" rel="noopener">Website der Hochschule</a>.<br>
    Ansprechpartner für LingenLernt: ${KONTAKT.name}, Campus Lingen, Kaiserstraße 10c, 49809 Lingen (Ems), E-Mail: <a href="mailto:${KONTAKT.mail}">${KONTAKT.mail}</a>.<br>
    Den Datenschutzbeauftragten der Hochschule Osnabrück erreichst du über die Website der Hochschule.</p>

    <h3>2. Kein Konto, keine Anmeldung</h3>
    <p>LingenLernt ist eine statische Website ohne eigenes Backend. Es gibt keine Registrierung und kein Login. Wir erhalten deine Antworten nicht.</p>

    <h3>3. Speicherung im Browser (localStorage)</h3>
    <p>Dein Lernfortschritt, deine Antworten, eingeklappte Bereiche, dein Spielstand (XP, Level, Erfolge) und deine Wahl zur Einwilligung werden ausschließlich lokal in deinem Browser gespeichert und nicht an uns übertragen. Diese Speicherung ist für die von dir gewünschte Funktion unbedingt erforderlich (§ 25 Abs. 2 Nr. 2 TDDDG). Du kannst die Daten jederzeit über „Fortschritt zurücksetzen“ oder die Browsereinstellungen löschen.</p>

    <h3>4. Hosting über GitHub Pages</h3>
    <p>Die Website wird über GitHub Pages bereitgestellt (GitHub Inc., USA). Beim Aufruf verarbeitet GitHub technisch notwendige Daten, insbesondere deine IP-Adresse, z. B. in Server-Logfiles, um die Seite auszuliefern und die Sicherheit zu gewährleisten. Rechtsgrundlage ist Art. 6 Abs. 1 lit. e bzw. f DSGVO (Bereitstellung eines Lehrangebots). Eine Übermittlung in die USA erfolgt auf Grundlage des EU-US Data Privacy Framework.</p>

    <h3>5. Externe Bibliotheken (jsDelivr)</h3>
    <p>Zur Darstellung von Formeln und Texten laden wir die Bibliotheken KaTeX und marked über das Content Delivery Network jsDelivr. Dabei wird deine IP-Adresse an den Anbieter übermittelt. Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO (zuverlässige Darstellung).</p>

    <h3>6. Google Analytics (nur mit Einwilligung)</h3>
    <p>Wenn du einwilligst, nutzen wir Google Analytics 4 (Google Ireland Limited, Gordon House, Barrow Street, Dublin 4, Irland), um zu verstehen, welche Themen und Funktionen genutzt werden, und das Angebot zu verbessern. Dabei werden Cookies gesetzt und Nutzungsdaten verarbeitet: aufgerufene Seiten, Verweildauer, Gerät, Browser, ungefährer Standort auf Länder-/Regionsebene sowie Lernaktivitäten in der App – z. B. welche Aufgabe (Kennung, Lernziel, Typ, Schwierigkeit) geprüft wurde und ob richtig oder falsch, ob eine Beispiellösung, die KI-Hilfe, Datenschutz, Impressum oder die Cookie-Einstellungen geöffnet wurden, ob die Statistik deaktiviert wurde (als letztes Ereignis vor dem Widerruf). <strong>Deine Antworttexte werden nicht übertragen.</strong> Ziel ist, Aufgaben und Lernziele zu erkennen, die besonders schwerfallen, und die App zu verbessern.</p>
    <ul>
      <li>Die Daten sind <strong>pseudonymisiert</strong> (zufällige Kennung je Browser), nicht anonym. IP-Adressen werden von Google Analytics 4 nach Angaben von Google für Nutzer in der EU nicht gespeichert.</li>
      <li>Google Signals und Werbefunktionen sind deaktiviert; wir führen die Daten nicht mit anderen Daten zusammen.</li>
      <li>Eine Übermittlung an Google LLC in den USA ist möglich; sie erfolgt auf Grundlage des EU-US Data Privacy Framework.</li>
      <li>Speicherdauer der Analysedaten auf Nutzer- und Ereignisebene: 14 Monate, damit sich die Nutzung über mehrere Semester vergleichen lässt; danach werden sie von Google automatisch gelöscht. Cookies bis zu 2 Jahre bzw. bis zum Widerruf.</li>
      <li>Rechtsgrundlage: deine Einwilligung (Art. 6 Abs. 1 lit. a DSGVO, § 25 Abs. 1 TDDDG). Die Einwilligung ist freiwillig; die App funktioniert ohne sie vollständig.</li>
      <li>Widerruf jederzeit mit Wirkung für die Zukunft über „Cookie-Einstellungen“ unten auf jeder Seite.</li>
    </ul>

    <h3>7. Claude und ChatGPT</h3>
    <p>Neben den Aufgaben gibt es Links zu Claude (Anthropic) und ChatGPT (OpenAI). Erst wenn du darauf klickst, öffnet sich der jeweilige Dienst mit dem Aufgabentext und – bei Feedback-Anfragen – deiner Antwort. Ab dann gelten die Datenschutzbestimmungen des jeweiligen Anbieters. Gib dort keine personenbezogenen Daten ein.</p>

    <h3>8. Deine Rechte</h3>
    <p>Du hast das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung, Datenübertragbarkeit, Widerspruch sowie auf Widerruf einer Einwilligung (Art. 15–21, Art. 7 Abs. 3 DSGVO). Außerdem kannst du dich bei einer Datenschutz-Aufsichtsbehörde beschweren, z. B. bei der Landesbeauftragten für den Datenschutz Niedersachsen.</p>
  </div>`;

  return { start, seite, ereignis, impressum, datenschutz };
})();
