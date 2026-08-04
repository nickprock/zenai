# Changelog

Tutte le modifiche rilevanti a questo libro sono documentate qui.

Il formato si ispira a [Keep a Changelog](https://keepachangelog.com/it/1.1.0/)
e il versionamento segue uno schema **semantico adattato a un'opera scritta**:

- **MAJOR** (`1.0.0`) — riscritture o ristrutturazioni profonde dell'arco del libro.
- **MINOR** (`0.x.0`) — un nuovo capitolo o una nuova sezione.
- **PATCH** (`0.0.x`) — correzioni, revisioni di testo, aggiunte minori.

> **Come aggiornare la versione (a mano):** a ogni release modifica il numero in
> **due punti** e aggiungi una voce qui sotto:
> 1. la riga *«Versione …»* in [copertina.md](./copertina.md);
> 2. la variabile `date` in `book.toml` (sezione `[output.pandoc.profile.pdf.variables]`), che compare nel frontespizio del PDF.

---

## [0.7.0] — 2026-08-04

### Aggiunto
- **La mappa del libro:** nuova sezione con una mappa concettuale interattiva. Un grafo che collega i concetti Zen, i concetti tecnici, i paragrafi del libro e le citazioni: gli archi pieni sono le analogie su cui il libro poggia, quelli tratteggiati i punti in cui il parallelismo si spezza. Ogni nodo apre una scheda e rimanda al paragrafo che ne parla. Essendo esplorabile solo in modo interattivo, la sezione non compare nell'edizione PDF, che rimanda alla versione online.
- **Bibliografia navigabile:** dentro la mappa, le fonti del libro sono consultabili come categoria a sé — spenta all'avvio — e ciascuna è collegata al concetto o alla citazione che alimenta, anziché elencata.

### Modificato
- **Glossario e Bibliografia:** invariati nei contenuti, ma ora raggiungibili anche dalla mappa: ogni concetto porta al proprio riferimento canonico, ogni fonte alla voce corrispondente in bibliografia.

### Presente in questa versione
- **Parte I — La Nascita:** Lo Zen e l'arte della Backpropagation.
- **Parte II — La Sostanza:** Lo Zen e l'arte del Vector Embedding.
- **Parte III — Il Mondo:** Lo Zen e l'arte del Context Engineering.
- **Parte IV — L'Incontro:** Lo Zen e l'arte di dialogare con i LLM.
- **Parte V — Il Limite:** Lo Zen e l'arte del Koan e delle Allucinazioni.
- Mappa del libro, Glossario e Bibliografia.

## [0.6.1] — 2026-08-01

### Modificato
- **Parte V — Il Limite:** revisione della sezione sulla Torre di Hanoi in *Lo Zen e l'arte del Koan e delle Allucinazioni*, su segnalazione di un lettore. Lo studio di Apple *The Illusion of Thinking* passa da prova a caso studio contestato: aggiunto il dibattito metodologico che ne è seguito e promosso *GSM-Symbolic* a fonte principale del limite descritto nel capitolo.

### Aggiunto
- **Parte V — Il Limite:** nella sezione sul *Mu*, l'episodio dell'attraversamento del fiume — i modelli che riconoscono un rompicapo irrisolvibile e vengono conteggiati come fallimenti dalla griglia di valutazione.
- **Bibliografia:** Lawsen, *Comment on The Illusion of Thinking*; Dellibarda Varela et al., *Rethinking the Illusion of Thinking*.

### Presente in questa versione
- **Parte I — La Nascita:** Lo Zen e l'arte della Backpropagation.
- **Parte II — La Sostanza:** Lo Zen e l'arte del Vector Embedding.
- **Parte III — Il Mondo:** Lo Zen e l'arte del Context Engineering.
- **Parte IV — L'Incontro:** Lo Zen e l'arte di dialogare con i LLM.
- **Parte V — Il Limite:** Lo Zen e l'arte del Koan e delle Allucinazioni.
- Glossario e Bibliografia.

## [0.6.0] — 2026-07-24

### Aggiunto
- **Parte I — La Nascita:** completato e pubblicato il capitolo *Lo Zen e l'arte della Backpropagation* (il *wu-wei* come discesa del gradiente lungo la superficie dell'errore).

### Presente in questa versione
- **Parte I — La Nascita:** Lo Zen e l'arte della Backpropagation.
- **Parte II — La Sostanza:** Lo Zen e l'arte del Vector Embedding.
- **Parte III — Il Mondo:** Lo Zen e l'arte del Context Engineering.
- **Parte IV — L'Incontro:** Lo Zen e l'arte di dialogare con i LLM.
- **Parte V — Il Limite:** Lo Zen e l'arte del Koan e delle Allucinazioni.
- Glossario e Bibliografia.

## [0.5.0] — 2026-07-19

### Aggiunto
- Nota nella prefazione sull'uso dell'intelligenza artificiale come strumento di stesura ed editing.
- Sistema di versionamento del libro: questa pagina di changelog, numero di versione in copertina e nel frontespizio del PDF.

### Presente in questa versione
- **Parte I — La Nascita:** Lo Zen e l'arte della Backpropagation *(in scrittura)*.
- **Parte II — La Sostanza:** Lo Zen e l'arte del Vector Embedding.
- **Parte III — Il Mondo:** Lo Zen e l'arte del Context Engineering.
- **Parte IV — L'Incontro:** Lo Zen e l'arte di dialogare con i LLM.
- **Parte V — Il Limite:** Lo Zen e l'arte del Koan e delle Allucinazioni.
- Glossario e Bibliografia.
