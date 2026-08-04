/*
 * Mappa concettuale interattiva di "Lo Zen e l'arte dell'AI".
 *
 * Simulazione force-directed scritta a mano su SVG: nessuna dipendenza
 * esterna, così il libro resta costruibile e consultabile offline.
 * I dati stanno in mappa-data.js.
 *
 * Lo script è caricato su tutte le pagine del libro (additional-js) ma
 * non fa nulla finché non trova il proprio contenitore.
 */
(function () {
  "use strict";

  var W = 1600; // larghezza del mondo in unità SVG
  var H = 1000; // altezza del mondo in unità SVG

  var TIPI = {
    zen: { label: "Concetti Zen", classe: "n-zen" },
    ai: { label: "Concetti AI", classe: "n-ai" },
    sezione: { label: "Paragrafi", classe: "n-sezione" },
    citazione: { label: "Citazioni", classe: "n-citazione" },
    opera: { label: "Bibliografia", classe: "n-opera" },
  };

  /* La bibliografia è la sola categoria spenta all'avvio: raddoppierebbe i
     nodi visibili, e serve a chi cerca le fonti, non a chi cerca la mappa. */
  var ACCESI_ALL_AVVIO = { zen: true, ai: true, sezione: true, citazione: true, opera: false };

  var RELAZIONI = {
    analogia: "Analogia",
    rottura: "Punto di rottura",
    appare: "Trattato in",
    illustra: "Illustrato da",
    fonte: "Fonte",
  };

  /* Distanza a riposo e rigidità delle molle, per tipo di arco. */
  var MOLLE = {
    analogia: { lunghezza: 90, forza: 0.055 },
    rottura: { lunghezza: 110, forza: 0.045 },
    appare: { lunghezza: 105, forza: 0.03 },
    illustra: { lunghezza: 80, forza: 0.035 },
    fonte: { lunghezza: 70, forza: 0.04 },
  };

  function init() {
    var host = document.getElementById("zenai-mappa");
    if (!host || !window.MAPPA_DATA) return;

    var dati = window.MAPPA_DATA;
    var radice = typeof window.path_to_root === "string" ? window.path_to_root : "";
    var chiaviCapitoli = Object.keys(dati.capitoli);

    /* ---------------------------------------------------------------
     * Preparazione del grafo
     * ------------------------------------------------------------- */
    var nodi = dati.nodi.map(function (n) {
      var caps = n.cap ? [n.cap] : n.caps || [];
      return {
        id: n.id,
        tipo: n.tipo,
        label: n.label,
        kanji: n.kanji || "",
        desc: n.desc || "",
        autore: n.autore || "",
        opera: n.opera || "",
        link: n.link || "",
        cap: n.cap || null,
        anchor: n.anchor || null,
        caps: caps,
        grado: 0,
        vicini: [],
        x: 0, y: 0, vx: 0, vy: 0,
        visibile: true,
      };
    });

    var indice = {};
    nodi.forEach(function (n) { indice[n.id] = n; });

    var archi = [];
    dati.archi.forEach(function (a) {
      var s = indice[a[0]];
      var t = indice[a[1]];
      if (!s || !t) {
        // Un id sbagliato nei dati non deve far saltare la mappa intera.
        if (window.console) console.warn("mappa: arco con nodo inesistente", a);
        return;
      }
      var arco = { source: s, target: t, tipo: a[2], visibile: true };
      archi.push(arco);
      s.grado++; t.grado++;
      s.vicini.push({ nodo: t, tipo: a[2], verso: "out" });
      t.vicini.push({ nodo: s, tipo: a[2], verso: "in" });
    });

    /* Ancore di gravità: un punto per capitolo, disposti in cerchio.
       È ciò che fa emergere le cinque parti del libro come lobi distinti
       invece di un unico gomitolo. */
    var ancore = {};
    var passo = (Math.PI * 2) / chiaviCapitoli.length;
    chiaviCapitoli.forEach(function (k, i) {
      var ang = -Math.PI / 2 + i * passo;
      ancore[k] = { x: W / 2 + Math.cos(ang) * W * 0.27, y: H / 2 + Math.sin(ang) * H * 0.3 };
    });

    nodi.forEach(function (n) {
      var a = ancoraDi(n);
      // Posizione iniziale sparsa attorno alla propria ancora.
      var r = 60 + Math.random() * 140;
      var t = Math.random() * Math.PI * 2;
      n.x = a.x + Math.cos(t) * r;
      n.y = a.y + Math.sin(t) * r;
      n.raggio = raggioDi(n);
    });

    function ancoraDi(n) {
      if (!n.caps.length) return { x: W / 2, y: H / 2 };
      var sx = 0, sy = 0, c = 0;
      n.caps.forEach(function (k) {
        if (ancore[k]) { sx += ancore[k].x; sy += ancore[k].y; c++; }
      });
      if (!c) return { x: W / 2, y: H / 2 };
      return { x: sx / c, y: sy / c };
    }

    function raggioDi(n) {
      if (n.tipo === "sezione") return 9 + Math.min(n.grado, 12) * 0.45;
      if (n.tipo === "citazione") return 5.5;
      if (n.tipo === "opera") return 5;
      return 6 + Math.min(n.grado, 14) * 0.55;
    }

    /* ---------------------------------------------------------------
     * Interfaccia
     * ------------------------------------------------------------- */
    host.innerHTML = "";
    host.setAttribute("role", "application");
    host.setAttribute("aria-label", "Mappa concettuale interattiva del libro");
    // Solo questa pagina allarga la colonna di testo oltre il limite del tema.
    document.body.classList.add("pagina-mappa");

    var barra = crea("div", "zm-barra", host);

    var ricerca = document.createElement("input");
    ricerca.type = "search";
    ricerca.className = "zm-ricerca";
    ricerca.placeholder = "Cerca un concetto, un paragrafo, una citazione…";
    ricerca.setAttribute("aria-label", "Cerca nella mappa");
    barra.appendChild(ricerca);

    var selCap = document.createElement("select");
    selCap.className = "zm-select";
    selCap.setAttribute("aria-label", "Filtra per parte del libro");
    selCap.appendChild(opzione("*", "Tutte le parti"));
    chiaviCapitoli.forEach(function (k) {
      selCap.appendChild(opzione(k, dati.capitoli[k].parte));
    });
    barra.appendChild(selCap);

    var tipiAttivi = {};
    var chip = {};
    var gruppoTipi = crea("div", "zm-tipi", barra);
    Object.keys(TIPI).forEach(function (t) {
      tipiAttivi[t] = ACCESI_ALL_AVVIO[t];
      var b = document.createElement("button");
      b.type = "button";
      b.className = "zm-chip " + TIPI[t].classe;
      b.textContent = TIPI[t].label;
      b.addEventListener("click", function () { accendiTipo(t, !tipiAttivi[t]); applicaFiltri(); });
      gruppoTipi.appendChild(b);
      chip[t] = b;
      accendiTipo(t, tipiAttivi[t]);
    });

    function accendiTipo(t, acceso) {
      tipiAttivi[t] = acceso;
      chip[t].classList.toggle("attivo", acceso);
      chip[t].setAttribute("aria-pressed", String(acceso));
    }

    var reset = document.createElement("button");
    reset.type = "button";
    reset.className = "zm-reset";
    reset.textContent = "Reimposta";
    barra.appendChild(reset);

    var scena = crea("div", "zm-scena", host);
    var telaio = crea("div", "zm-telaio", scena);

    var svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("viewBox", "0 0 " + W + " " + H);
    svg.setAttribute("class", "zm-svg");
    svg.setAttribute("preserveAspectRatio", "xMidYMid meet");
    telaio.appendChild(svg);

    var gZoom = svgEl("g", svg);
    var gEtichetteCap = svgEl("g", gZoom, "zm-cap");
    var gArchi = svgEl("g", gZoom, "zm-archi");
    var gNodi = svgEl("g", gZoom, "zm-nodi");
    var gTesti = svgEl("g", gZoom, "zm-testi");

    /* Etichette delle cinque parti, sullo sfondo. */
    chiaviCapitoli.forEach(function (k) {
      var t = svgEl("text", gEtichetteCap);
      t.setAttribute("x", ancore[k].x);
      t.setAttribute("y", ancore[k].y);
      t.setAttribute("text-anchor", "middle");
      t.textContent = dati.capitoli[k].parte;
    });

    var pannello = crea("aside", "zm-pannello", scena);
    pannello.setAttribute("aria-live", "polite");

    var legenda = crea("div", "zm-legenda", host);
    legenda.innerHTML =
      '<span><i class="zm-l analogia"></i>analogia</span>' +
      '<span><i class="zm-l rottura"></i>punto di rottura</span>' +
      '<span><i class="zm-l appare"></i>trattato in</span>' +
      '<span><i class="zm-l illustra"></i>illustrato da</span>' +
      '<span><i class="zm-l fonte"></i>fonte di</span>' +
      '<span class="zm-suggerimento">Trascinate i nodi, usate la rotella per lo zoom, cliccate per aprire il paragrafo.</span>';

    /* ---------------------------------------------------------------
     * Disegno
     * ------------------------------------------------------------- */
    archi.forEach(function (a) {
      a.el = svgEl("line", gArchi, "zm-arco a-" + a.tipo);
    });

    nodi.forEach(function (n) {
      var g = svgEl("g", gNodi, "zm-nodo " + TIPI[n.tipo].classe);
      g.setAttribute("tabindex", "0");
      g.setAttribute("role", "button");
      g.setAttribute("aria-label", n.label);

      var alone = svgEl("circle", g, "zm-alone");
      alone.setAttribute("r", n.raggio + 5);

      var c = svgEl("circle", g, "zm-disco");
      c.setAttribute("r", n.raggio);

      n.el = g;
      n.elDisco = c;

      var t = svgEl("text", gTesti, "zm-testo " + TIPI[n.tipo].classe);
      t.textContent = accorcia(n.label, n.tipo === "citazione" ? 42 : 34);
      n.elTesto = t;

      g.addEventListener("pointerenter", function () { evidenzia(n); });
      // Uscendo dal nodo si torna a ciò che è selezionato, non al nulla.
      g.addEventListener("pointerleave", function () { evidenzia(selezionato); });
      g.addEventListener("focus", function () { evidenzia(n); mostra(n); });
      g.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); seleziona(n); }
      });
      abilitaTrascinamento(g, n);
    });

    /* ---------------------------------------------------------------
     * Simulazione
     * ------------------------------------------------------------- */
    var alpha = 1;
    var animazione = null;

    function scalda(v) {
      alpha = Math.max(alpha, v === undefined ? 0.7 : v);
      if (!animazione) animazione = requestAnimationFrame(passoSim);
    }

    function passoSim() {
      animazione = null;
      passoFisica();
      posiziona();
      alpha *= 0.99;
      if (alpha > 0.004) animazione = requestAnimationFrame(passoSim);
    }

    function passoFisica() {
      var attivi = nodi.filter(function (n) { return n.visibile; });

      // Repulsione fra tutte le coppie visibili.
      for (var i = 0; i < attivi.length; i++) {
        var a = attivi[i];
        for (var j = i + 1; j < attivi.length; j++) {
          var b = attivi[j];
          var dx = b.x - a.x, dy = b.y - a.y;
          var d2 = dx * dx + dy * dy;
          if (d2 < 1) { d2 = 1; dx = Math.random() - 0.5; dy = Math.random() - 0.5; }
          if (d2 > 160000) continue; // oltre i 400px l'effetto è trascurabile
          var d = Math.sqrt(d2);
          var f = (1900 + (a.raggio + b.raggio) * 90) / d2;
          var ux = (dx / d) * f, uy = (dy / d) * f;
          a.vx -= ux; a.vy -= uy;
          b.vx += ux; b.vy += uy;
        }
      }

      // Molle sugli archi visibili.
      archi.forEach(function (l) {
        if (!l.visibile) return;
        var m = MOLLE[l.tipo] || MOLLE.appare;
        var dx = l.target.x - l.source.x, dy = l.target.y - l.source.y;
        var d = Math.sqrt(dx * dx + dy * dy) || 0.001;
        var f = (d - m.lunghezza) * m.forza;
        var ux = (dx / d) * f, uy = (dy / d) * f;
        l.source.vx += ux; l.source.vy += uy;
        l.target.vx -= ux; l.target.vy -= uy;
      });

      // Gravità verso l'ancora del proprio capitolo.
      attivi.forEach(function (n) {
        var a = ancoraDi(n);
        n.vx += (a.x - n.x) * 0.006;
        n.vy += (a.y - n.y) * 0.006;
      });

      // Integrazione, smorzamento e contenimento nel riquadro.
      var margine = 30;
      attivi.forEach(function (n) {
        if (n.bloccato) { n.vx = 0; n.vy = 0; return; }
        n.vx *= 0.82; n.vy *= 0.82;
        n.x += n.vx * alpha;
        n.y += n.vy * alpha;
        n.x = Math.max(margine, Math.min(W - margine, n.x));
        n.y = Math.max(margine, Math.min(H - margine, n.y));
      });
    }

    function posiziona() {
      nodi.forEach(function (n) {
        if (!n.visibile) return;
        n.el.setAttribute("transform", "translate(" + n.x.toFixed(1) + "," + n.y.toFixed(1) + ")");
        n.elTesto.setAttribute("x", n.x.toFixed(1));
        n.elTesto.setAttribute("y", (n.y + n.raggio + 11).toFixed(1));
      });
      archi.forEach(function (l) {
        if (!l.visibile) return;
        l.el.setAttribute("x1", l.source.x.toFixed(1));
        l.el.setAttribute("y1", l.source.y.toFixed(1));
        l.el.setAttribute("x2", l.target.x.toFixed(1));
        l.el.setAttribute("y2", l.target.y.toFixed(1));
      });
    }

    /* ---------------------------------------------------------------
     * Filtri, evidenziazione, selezione
     * ------------------------------------------------------------- */
    var selezionato = null;
    var query = "";

    function applicaFiltri() {
      var cap = selCap.value;
      nodi.forEach(function (n) {
        var okTipo = tipiAttivi[n.tipo];
        var okCap = cap === "*" || n.caps.indexOf(cap) !== -1;
        n.visibile = okTipo && okCap;
        n.el.classList.toggle("nascosto", !n.visibile);
        n.elTesto.classList.toggle("nascosto", !n.visibile);
      });
      archi.forEach(function (l) {
        l.visibile = l.source.visibile && l.target.visibile;
        l.el.classList.toggle("nascosto", !l.visibile);
      });
      if (selezionato && !selezionato.visibile) seleziona(null);
      aggiornaCerca();
      scalda(0.8);
    }

    function aggiornaCerca() {
      var q = query.trim().toLowerCase();
      nodi.forEach(function (n) {
        var trovato = q !== "" && n.visibile &&
          ((n.label + " " + n.kanji + " " + n.desc + " " + n.autore).toLowerCase().indexOf(q) !== -1);
        n.el.classList.toggle("trovato", trovato);
        n.elTesto.classList.toggle("trovato", trovato);
      });
      host.classList.toggle("in-ricerca", q !== "");
    }

    function evidenzia(n) {
      var vicini = {};
      if (n) {
        vicini[n.id] = true;
        n.vicini.forEach(function (v) { if (v.nodo.visibile) vicini[v.nodo.id] = true; });
      }
      host.classList.toggle("in-focus", !!n);
      nodi.forEach(function (m) {
        m.el.classList.toggle("vicino", !!n && !!vicini[m.id]);
        m.el.classList.toggle("perno", !!n && m === n);
        m.elTesto.classList.toggle("vicino", !!n && !!vicini[m.id]);
      });
      archi.forEach(function (l) {
        l.el.classList.toggle("vicino", !!n && (l.source === n || l.target === n));
      });
    }

    function seleziona(n) {
      selezionato = n;
      nodi.forEach(function (m) { m.el.classList.toggle("selezionato", m === n); });
      evidenzia(n);
      mostra(n);
      // Un nodo selezionato è indirizzabile: così si può linkare la mappa
      // da un capitolo puntando al concetto di cui si sta parlando.
      var atteso = n ? "#nodo=" + n.id : "";
      if (window.history && window.history.replaceState && location.hash !== atteso) {
        window.history.replaceState(null, "", location.pathname + location.search + atteso);
      }
    }

    function apriDaIndirizzo() {
      var m = /^#nodo=(.+)$/.exec(decodeURIComponent(location.hash || ""));
      var n = m && indice[m[1]];
      if (!n) return;
      // Un link a una fonte deve funzionare anche con la bibliografia spenta.
      if (!tipiAttivi[n.tipo]) { accendiTipo(n.tipo, true); applicaFiltri(); }
      if (!n.visibile) return;
      seleziona(n);
      centraSu(n);
    }

    /* ---------------------------------------------------------------
     * Pannello di dettaglio
     * ------------------------------------------------------------- */
    function mostra(n) {
      if (!n) { pannello.innerHTML = intro(); return; }

      var etichette = {
        zen: "Concetto Zen", ai: "Concetto AI",
        sezione: "Paragrafo", citazione: "Citazione", opera: "Fonte",
      };
      var html = '<div class="zm-p-testa"><span class="zm-badge ' + TIPI[n.tipo].classe + '">' +
        etichette[n.tipo] + "</span>";
      n.caps.forEach(function (k) {
        if (dati.capitoli[k]) html += '<span class="zm-badge cap">' + esc(dati.capitoli[k].parte) + "</span>";
      });
      html += "</div>";

      html += '<h3 class="zm-p-titolo">' + esc(n.label);
      if (n.kanji) html += ' <span class="zm-kanji">' + esc(n.kanji) + "</span>";
      html += "</h3>";

      if (n.autore) {
        html += '<p class="zm-p-fonte">' + esc(n.autore) + (n.opera ? ", <em>" + esc(n.opera) + "</em>" : "") + "</p>";
      }
      if (n.desc) html += '<p class="zm-p-desc">' + esc(n.desc) + "</p>";

      var href = hrefDi(n);
      if (href) {
        var etichetta = n.tipo === "sezione" ? "Apri il paragrafo"
          : n.tipo === "opera" ? "Vedi in bibliografia"
          : "Apri il capitolo";
        html += '<a class="zm-p-vai" href="' + href + '">' + etichetta + " &rarr;</a>";
      }
      if (n.link) {
        html += '<a class="zm-p-vai esterno" href="' + esc(n.link) +
          '" target="_blank" rel="noopener">' +
          (n.tipo === "opera" ? "Vai alla fonte" : "Approfondisci") + " &nearr;</a>";
      }

      var gruppi = {};
      n.vicini.forEach(function (v) {
        if (!v.nodo.visibile) return;
        var chiave = etichettaRelazione(n, v);
        (gruppi[chiave] = gruppi[chiave] || []).push(v.nodo);
      });
      var chiavi = Object.keys(gruppi);
      if (chiavi.length) {
        html += '<div class="zm-p-collegamenti">';
        chiavi.forEach(function (k) {
          html += "<h4>" + esc(k) + "</h4><ul>";
          gruppi[k].forEach(function (m) {
            html += '<li><button type="button" class="zm-vai-nodo ' + TIPI[m.tipo].classe +
              '" data-id="' + esc(m.id) + '">' + esc(accorcia(m.label, 60)) + "</button></li>";
          });
          html += "</ul>";
        });
        html += "</div>";
      }

      pannello.innerHTML = html;
      Array.prototype.forEach.call(pannello.querySelectorAll(".zm-vai-nodo"), function (b) {
        b.addEventListener("click", function () {
          var m = indice[b.getAttribute("data-id")];
          if (m) { seleziona(m); centraSu(m); }
        });
      });
    }

    function etichettaRelazione(n, v) {
      if (v.tipo === "analogia") return "Analogia con";
      if (v.tipo === "rottura") return "Punto di rottura con";
      if (v.tipo === "appare") return n.tipo === "sezione" ? "Concetti trattati qui" : "Trattato in";
      if (v.tipo === "illustra") return v.verso === "in" ? "Illustrato da" : "Illustra";
      if (v.tipo === "fonte") return v.verso === "out" ? "Fonte di" : "Fonti";
      return RELAZIONI[v.tipo] || "Collegato a";
    }

    function hrefDi(n) {
      // Una fonte rimanda alla bibliografia, dove sta la voce per esteso.
      if (n.tipo === "opera") return radice + "bibliografia.html";
      var k = n.cap || n.caps[0];
      var c = k && dati.capitoli[k];
      if (!c) return "";
      return radice + c.href + (n.anchor ? "#" + n.anchor : "");
    }

    function intro() {
      return '<div class="zm-p-vuoto">' +
        "<h3>La mappa del libro</h3>" +
        "<p>Ogni nodo è un concetto Zen, un concetto tecnico, un paragrafo del libro " +
        "o una citazione da una fonte esterna. " +
        "Gli archi <strong>colorati</strong> sono le analogie su cui il libro è costruito; " +
        "quelli <strong>tratteggiati</strong> segnano i punti in cui il parallelismo si spezza.</p>" +
        "<p>Passate sopra un nodo per isolarne le connessioni, cliccatelo per leggerne la scheda " +
        "e saltare al paragrafo corrispondente.</p>" +
        "<p>Accendendo <strong>Bibliografia</strong> compaiono le fonti, ciascuna collegata " +
        "a ciò che alimenta nel libro.</p>" +
        "</div>";
    }

    /* ---------------------------------------------------------------
     * Zoom, pan, trascinamento
     * ------------------------------------------------------------- */
    var vista = { x: 0, y: 0, k: 1 };

    function applicaVista() {
      gZoom.setAttribute("transform",
        "translate(" + vista.x.toFixed(2) + "," + vista.y.toFixed(2) + ") scale(" + vista.k.toFixed(3) + ")");
      host.classList.toggle("zoomato", vista.k > 1.35);
    }

    function puntoSvg(ev) {
      var r = svg.getBoundingClientRect();
      var scala = W / r.width;
      return { x: (ev.clientX - r.left) * scala, y: (ev.clientY - r.top) * scala };
    }

    svg.addEventListener("wheel", function (ev) {
      ev.preventDefault();
      var p = puntoSvg(ev);
      var fattore = Math.exp(-ev.deltaY * 0.0016);
      var k = Math.max(0.5, Math.min(4, vista.k * fattore));
      // Zoom centrato sul puntatore.
      vista.x = p.x - ((p.x - vista.x) / vista.k) * k;
      vista.y = p.y - ((p.y - vista.y) / vista.k) * k;
      vista.k = k;
      applicaVista();
    }, { passive: false });

    var pan = null;
    svg.addEventListener("pointerdown", function (ev) {
      if (ev.target.closest && ev.target.closest(".zm-nodo")) return;
      pan = { x: ev.clientX, y: ev.clientY, vx: vista.x, vy: vista.y };
      svg.setPointerCapture(ev.pointerId);
      svg.classList.add("in-pan");
    });
    svg.addEventListener("pointermove", function (ev) {
      if (!pan) return;
      var r = svg.getBoundingClientRect();
      var scala = W / r.width;
      vista.x = pan.vx + (ev.clientX - pan.x) * scala;
      vista.y = pan.vy + (ev.clientY - pan.y) * scala;
      applicaVista();
    });
    ["pointerup", "pointercancel"].forEach(function (e) {
      svg.addEventListener(e, function () { pan = null; svg.classList.remove("in-pan"); });
    });
    svg.addEventListener("click", function (ev) {
      if (!ev.target.closest || !ev.target.closest(".zm-nodo")) seleziona(null);
    });

    function abilitaTrascinamento(g, n) {
      var trascina = null;
      g.addEventListener("pointerdown", function (ev) {
        ev.stopPropagation();
        var p = puntoSvg(ev);
        trascina = { dx: n.x - (p.x - vista.x) / vista.k, dy: n.y - (p.y - vista.y) / vista.k, mosso: false };
        n.bloccato = true;
        g.setPointerCapture(ev.pointerId);
      });
      g.addEventListener("pointermove", function (ev) {
        if (!trascina) return;
        var p = puntoSvg(ev);
        n.x = (p.x - vista.x) / vista.k + trascina.dx;
        n.y = (p.y - vista.y) / vista.k + trascina.dy;
        trascina.mosso = true;
        posiziona();
        scalda(0.35);
      });
      ["pointerup", "pointercancel"].forEach(function (e) {
        g.addEventListener(e, function () {
          if (!trascina) return;
          n.bloccato = false;
          if (!trascina.mosso) seleziona(selezionato === n ? null : n);
          trascina = null;
          scalda(0.35);
        });
      });
    }

    function centraSu(n) {
      vista.k = Math.max(vista.k, 1.5);
      vista.x = W / 2 - n.x * vista.k;
      vista.y = H / 2 - n.y * vista.k;
      applicaVista();
    }

    /* ---------------------------------------------------------------
     * Eventi dei controlli
     * ------------------------------------------------------------- */
    selCap.addEventListener("change", applicaFiltri);
    ricerca.addEventListener("input", function () { query = ricerca.value; aggiornaCerca(); });
    ricerca.addEventListener("keydown", function (ev) {
      if (ev.key !== "Enter") return;
      var q = query.trim().toLowerCase();
      if (!q) return;
      var primo = nodi.filter(function (n) {
        return n.visibile && n.label.toLowerCase().indexOf(q) !== -1;
      })[0] || nodi.filter(function (n) {
        return n.visibile && (n.desc + n.autore).toLowerCase().indexOf(q) !== -1;
      })[0];
      if (primo) { seleziona(primo); centraSu(primo); }
    });
    reset.addEventListener("click", function () {
      ricerca.value = ""; query = "";
      selCap.value = "*";
      Object.keys(TIPI).forEach(function (t) { accendiTipo(t, ACCESI_ALL_AVVIO[t]); });
      vista = { x: 0, y: 0, k: 1 };
      applicaVista();
      seleziona(null);
      applicaFiltri();
    });

    /* Avvio */
    mostra(null);
    applicaVista();
    applicaFiltri();
    // Passi a freddo, senza disegnare: il grafo arriva già srotolato al
    // primo frame invece di esplodere sotto gli occhi di chi legge.
    for (var w = 0; w < 200; w++) { alpha = 1; passoFisica(); }
    posiziona();
    alpha = 0.35;
    scalda(0.35);

    apriDaIndirizzo();
    window.addEventListener("hashchange", apriDaIndirizzo);
  }

  /* -----------------------------------------------------------------
   * Utilità
   * --------------------------------------------------------------- */
  function crea(tag, classe, padre) {
    var el = document.createElement(tag);
    el.className = classe;
    padre.appendChild(el);
    return el;
  }

  function svgEl(tag, padre, classe) {
    var el = document.createElementNS("http://www.w3.org/2000/svg", tag);
    if (classe) el.setAttribute("class", classe);
    padre.appendChild(el);
    return el;
  }

  function opzione(valore, testo) {
    var o = document.createElement("option");
    o.value = valore;
    o.textContent = testo;
    return o;
  }

  function accorcia(s, n) {
    return s.length > n ? s.slice(0, n - 1).trimEnd() + "…" : s;
  }

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
