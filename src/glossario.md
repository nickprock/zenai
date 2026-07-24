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

**Wu-wei (無為)** — *"Non forzare"*. Concetto taoista, non Zen — ma il Chan nasce proprio dall'incontro tra buddismo indiano e taoismo cinese, e il libro attraversa quel confine dichiarandolo. Cardine del capitolo *Lo Zen e l'arte della Backpropagation*: non passività, ma l'azione che segue la natura delle cose invece di imporsi su di esse, come l'acqua che segue la pendenza del terreno. Corrispettivo tecnico: la discesa del gradiente — nessuna mappa, nessun piano, solo la pendenza locale dell'errore.

**Li (理)** — La venatura organica delle cose: le fibre del legno, la grana della pietra, il disegno che il materiale possiede già prima di essere lavorato. Centrale nel Watts de *La via dell'acqua che scorre* e ripreso nel capitolo sulla Backpropagation: l'ottimizzatore non impone una forma alla superficie dell'errore, ne segue la venatura — come il coltello del cuoco Ting, che non si smussa mai perché passa negli interstizi.

**Shoshin (初心)** — *"Mente del principiante"*. Oltre al suo ruolo nella fase di pre-retrieval, è il concetto cardine del capitolo *Lo Zen e l'arte di dialogare con i LLM*: descrive lo stato di un LLM a inizio sessione, prima che qualsiasi prompt lo forzi in un ruolo o in una maschera. Attribuito a Shunryu Suzuki: *"Nella mente del principiante ci sono molte possibilità, nella mente dell'esperto poche."*

**Shunyata (शून्यता)** — *"Vacuità"* o *"vuoto di esistenza autonoma"*. Concetto centrale del capitolo *Lo Zen e l'arte del Vector Embedding*: nessuna identità esiste in isolamento, ogni cosa è definita solo dalle relazioni che ha con il resto. Corrispettivo tecnico: un embedding isolato non ha significato — emerge solo dalla sua distanza rispetto agli altri vettori nello spazio.

**Karma** — Non inteso come destino o punizione divina, ma nel suo significato letterale di *legge di causa-effetto*: ogni azione lascia una traccia che condiziona gli stati futuri. Esplorato nel capitolo sul Vector Embedding come metafora della backpropagation: l'uso collettivo del linguaggio umano lascia un'impronta matematica nei pesi di un modello, senza che la macchina "viva" alcuna esperienza.

**Maya (माया)** — Il velo illusorio che la mente tesse sopra la realtà grezza, categorizzandola per renderla comprensibile. Discusso nel capitolo sul dialogo con i LLM in parallelo con l'*effetto Matrix* e con le teorie neuroscientifiche del cervello come "macchina di predizione": un LLM che genera testo non pesca da un archivio, ma tesse una simulazione coerente a partire dal rumore statistico — esattamente come fa la nostra percezione.

**Koan** — Domanda o affermazione paradossale (l'esempio classico: *"qual è il suono di una sola mano che batte?"*) pensata per mandare in corto circuito l'intelletto logico-lineare e forzare un'esperienza diretta, non mediata dal pensiero. Introdotto nel capitolo sul Vector Embedding come il punto in cui il parallelismo tra Zen e AI si rompe: un modello può simulare la risposta a un Koan, ma non può *vivere* il corto circuito che lo genera. Sviluppato più a fondo nel capitolo dedicato a Koan e allucinazioni.

**Satori (悟り)** — L'esperienza diretta, non mediata e non verbale, della realtà così com'è: il crollo della struttura logica che il Koan provoca sfinendo la mente discorsiva. Nel capitolo su Koan e allucinazioni segna la spaccatura definitiva tra uomo e macchina: l'allievo risponde al paradosso *mollando la presa* sul linguaggio, il modello di reasoning vi risponde moltiplicando i token — la sua allucinazione non è un Satori involontario, ma il trionfo della gabbia sintattica.

**Mu (無)** — La risposta del maestro Jōshū alla domanda se anche un cane possieda la natura di Buddha: non un "no", ma il rifiuto della domanda stessa in quanto mal posta. Nel capitolo su Koan e allucinazioni diventa la chiave del limite architetturale dei LLM: un Transformer autoregressivo deve sempre generare il token successivo e non può *abitare* il silenzio, solo descriverlo. L'allucinazione è il surrogato matematico di un silenzio che la macchina non può permettersi.

**Keisaku (警策)** — Il "bastone del risveglio" con cui il maestro Zen richiama l'allievo che si presenta con risposte razionali al Koan. Citato nel capitolo su Koan e allucinazioni come parte del ciclo di rifiuto che sfinisce la mente concettuale — il ruolo che, davanti a un agente in loop di overthinking, tocca allo sviluppatore: interrompere, leggere la catena di pensiero, dire alla macchina dove si è incartata.

**Via di mezzo** — Il punto di equilibrio tra i due eccessi: né troppo rigidi né troppo molli, come una corda di strumento che se è troppo tesa si spezza e se è troppo allentata non suona. Ripresa da Gianluca Gotto nel capitolo su Koan e allucinazioni, trova il suo corrispettivo tecnico nella *temperatura* di campionamento: vicina a zero produce una mente deterministica e testarda, troppo alta scioglie la coerenza nel delirio — creatività e allucinazione condividono la stessa radice matematica.

---

*Questo glossario si aggiorna man mano che nuovi capitoli introducono nuovi concetti — è quindi, come il resto del libro, un lavoro in corso.*