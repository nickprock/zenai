# Glossario

Una mappa di riferimento rapido per tutti i concetti Zen citati nel libro, con il capitolo in cui vengono introdotti e il loro corrispettivo tecnico nel mondo dell'AI.

## Principi Zen della pipeline

Gli undici principi seguenti sono stati mappati esplicitamente sulle fasi di una pipeline di RAG nel capitolo *Lo Zen e l'arte del Context Engineering*.

| Principio Zen | Kanji | Traduzione | Fase della Pipeline | Tecniche Associate |
|---|---|---|---|---|
| **Kanso** | 簡素 | *Pulizia dello Specchio* | Raccolta e Indicizzazione dei Dati | Chunking strutturato, rimozione del boilerplate, compressione del contesto |
| **Shoshin** | 初心 | *Mente del Principiante* | Pre-Retrieval | Scomposizione della query, riscrittura della query, espansione della query, HyDE |
| **Fukinsei** | 不均整 | *Bellezza dell'Asimmetria* | Pre-Retrieval | Routing dinamico della query, fallback iterativo, architetture agentiche non lineari |
| **Yūgen** | 幽玄 | *Profondità Sottile* | Retrieval Optimization | Ricerca semantica densa, filtraggio dei metadati, consapevolezza temporale |
| **Fudōshin** | 不動心 | *Mente Inamovibile* | Retrieval Optimization | Soglie di similarità, autocut, gestione del rumore |
| **Shibui** | 渋味 | *Eleganza Senza Ostentazione* | Retrieval Optimization | Tuning HNSW, ottimizzazione dell'indice vettoriale |
| **Shizen** | 自然 | *Naturalezza* | Retrieval Optimization | Protocollo MCP, integrazione organica con API e database |
| **Mushin** | 無心 | *Mente Vuota* | Post-Retrieval | Compressione, distillazione, caricamento dinamico della conoscenza |
| **Zanshin** | 残心 | *Mente che Rimane* | Post-Retrieval | Chain of Thought, Tree of Thought, output strutturato (JSON) |
| **Datsuzoku** | 脱俗 | *Libertà dalle Abitudini* | Post-Retrieval | ReAct, pianificazione dinamica, agenti autonomi |
| **Seijaku** | 静寂 | *Immobilità Attiva* | Post-Retrieval | Guardrail, reflector, meccanismi di valutazione e controllo degli errori |

## Concetti filosofici trasversali

Questi concetti non sono legati a una singola fase della pipeline, ma attraversano più capitoli del libro come chiavi di lettura più ampie.

**Shoshin (初心)** — *"Mente del principiante"*. Oltre al suo ruolo nella fase di pre-retrieval, è il concetto cardine del capitolo *Lo Zen e l'arte di dialogare con i LLM*: descrive lo stato di un LLM a inizio sessione, prima che qualsiasi prompt lo forzi in un ruolo o in una maschera. Attribuito a Shunryu Suzuki: *"Nella mente del principiante ci sono molte possibilità, nella mente dell'esperto poche."*

**Shunyata (空)** — *"Vacuità"* o *"vuoto di esistenza autonoma"*. Concetto centrale del capitolo *Lo Zen e l'arte del Vector Embedding*: nessuna identità esiste in isolamento, ogni cosa è definita solo dalle relazioni che ha con il resto. Corrispettivo tecnico: un embedding isolato non ha significato — emerge solo dalla sua distanza rispetto agli altri vettori nello spazio.

**Karma** — Non inteso come destino o punizione divina, ma nel suo significato letterale di *legge di causa-effetto*: ogni azione lascia una traccia che condiziona gli stati futuri. Esplorato nel capitolo sul Vector Embedding come metafora della backpropagation: l'uso collettivo del linguaggio umano lascia un'impronta matematica nei pesi di un modello, senza che la macchina "viva" alcuna esperienza.

**Maya (माया)** — Il velo illusorio che la mente tesse sopra la realtà grezza, categorizzandola per renderla comprensibile. Discusso nel capitolo sul dialogo con i LLM in parallelo con l'*effetto Matrix* e con le teorie neuroscientifiche del cervello come "macchina di predizione": un LLM che genera testo non pesca da un archivio, ma tesse una simulazione coerente a partire dal rumore statistico — esattamente come fa la nostra percezione.

**Koan** — Domanda o affermazione paradossale (l'esempio classico: *"qual è il suono di una sola mano che batte?"*) pensata per mandare in corto circuito l'intelletto logico-lineare e forzare un'esperienza diretta, non mediata dal pensiero. Introdotto nel capitolo sul Vector Embedding come il punto in cui il parallelismo tra Zen e AI si rompe: un modello può simulare la risposta a un Koan, ma non può *vivere* il corto circuito che lo genera. Sviluppato più a fondo nel capitolo dedicato a Koan e allucinazioni.

---

*Questo glossario si aggiorna man mano che nuovi capitoli introducono nuovi concetti — è quindi, come il resto del libro, un lavoro in corso.*