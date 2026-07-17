# Lo Zen e l'arte del Context Engineering

> Costruire il mondo in cui vive un'intelligenza artificiale, invece di limitarsi a parlarci: è questo il cuore del Context Engineering, ed è molto più vicino alla filosofia Zen di quanto sembri.

![cover](../images/parte-3-mondo/cover.png)

## Introduzione

Ogni sistema RAG che ho visto fallire in produzione non è fallito per mancanza di intelligenza. Il modello era lo stesso che in demo rispondeva perfettamente: a cambiare era soltanto ciò che gli arrivava sotto gli occhi nel momento della domanda. Il problema non è mai stato il modello — è il mondo che gli avevamo costruito attorno, e che nessuno aveva davvero progettato.

È una differenza di sguardo, prima ancora che di tecnica. E trova una formulazione sorprendentemente precisa in un libro del 1974 che non parla né di dati né di intelligenza artificiale.

Nel libro [*"Lo Zen e l'arte della manutenzione della motocicletta"*](https://en.wikipedia.org/wiki/Zen_and_the_Art_of_Motorcycle_Maintenance), Pirsig divideva la comprensione del mondo e della tecnologia in due categorie fondamentali: la visione **"Romantica"**, che apprezza l'estetica, la superficie, la magia dell'esperienza immediata; e la visione **"Classica"**, che si concentra sui meccanismi interni, sulla struttura nascosta, sulla forma sottostante e sulle singole parti che compongono il tutto.

Lavorando da anni nel campo dell'AI e della Data Science, ho visto queste tecnologie evolvere seguendo esattamente questo schema. Prima una visione Romantica: gli anni pionieristici dell'AI generativa (e ancora prima del Machine Learning nei laboratori di ricerca), in cui emergeva il concetto di [**Prompt Engineering**](https://en.wikipedia.org/wiki/Prompt_engineering). In quella fase lo sforzo si concentrava sull'arte affascinante, ma spesso superficiale, di manipolare e forgiare le parole per ottenere la risposta desiderata dal modello — trattando l'intelligenza artificiale come un oracolo, una scatola nera a cui sussurrare incantesimi. Poi, gradualmente, il passaggio a una visione **Classica**, in cui le tecnologie sono mature abbastanza da andare in produzione: è questo il momento riassunto dal concetto di [**Context Engineering**](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents). Una pratica meticolosa che richiede conoscenza e precisione per *progettare* l'intero ecosistema informativo attorno al LLM — i flussi di dati, la memoria, gli strumenti a disposizione del modello.

Quando gli sviluppatori si limitano a iterare sui prompt, sperano che la macchina funzioni. Quando abbracciano il Context Engineering, ne smontano il motore cognitivo, ne ottimizzano gli ingranaggi (i vettori, gli indici, i chunk) e ne garantiscono l'affidabilità su larga scala, curando l'intero ambiente in cui il modello opera.

Pirsig, nel suo libro, introduce il concetto supremo di **Qualità**. Nella progettazione dei sistemi AI odierni — dominata da architetture complesse che vanno ben oltre la singola interazione — quella Qualità si ottiene solo abbandonando la [*"naive RAG"*](https://arxiv.org/abs/2312.10997) per abbracciare pipeline avanzate, in cui l'[*Information Retrieval*](https://it.wikipedia.org/wiki/Information_retrieval) si eleva a pratica insieme ingegneristica e filosofica.

In questo articolo esploro in modo esaustivo le tecniche avanzate di RAG e Context Engineering, mostrando come i principi della [filosofia Zen](https://en.wikipedia.org/wiki/Zen) — e la meticolosa *"manutenzione"* dei flussi di dati che ne consegue — possano prevenire il collasso cognitivo delle macchine, trasformando l'IA da esperimento fragile a ecosistema di produzione resiliente.

## Dal Prompt al Context Engineering

La distinzione tra Prompt Engineering e Context Engineering non è puramente semantica: rappresenta un cambiamento di paradigma profondo nel modo in cui costruiamo sistemi software intelligenti. Il punto di partenza è che i modelli linguistici di grandi dimensioni, lasciati a sé stessi, presentano vincoli intrinseci insormontabili:

* la loro conoscenza è congelata alla data dell'ultimo addestramento;
* non hanno alcun accesso nativo ai dati proprietari;
* tendono ad allucinare, inventando fatti pur di mantenere la coerenza statistica del linguaggio;
* mancano di una memoria persistente in grado di conservare lo stato in flussi di lavoro complessi.

Il **Prompt Engineering** tenta di mitigare questi problemi dicendo al modello **"come"** comportarsi. Il **Context Engineering**, al contrario, decide **"cosa"** il modello è autorizzato a sapere, vedere e utilizzare in un dato momento. Mentre l'ingegneria dei prompt è confinata a una singola interazione o a una specifica stringa di istruzioni, l'ingegneria del contesto abbraccia l'intero ambiente informativo: [la memoria a breve termine (la sessione corrente), la memoria a lungo termine (database vettoriali o a grafo)](https://www.ibm.com/think/topics/ai-agent-memory) e l'orchestrazione degli strumenti esterni ([MCP](https://www.anthropic.com/news/model-context-protocol), tool, skill, e così via).

![PEvsCE](../images/parte-3-mondo/PEvsCE.png)

Nel Prompt Engineering l'attività principale è il *wordsmithing*: calibrare le parole per ottenere una risposta specifica, limitata alla singola interazione. È un approccio che punta a formulare la domanda perfetta, ma che in produzione tende a essere fragile. Il Context Engineering, al contrario, si basa sulla progettazione di sistemi complessi — orchestrazione di dataset, gestione di informazioni e stati — per garantire prestazioni coerenti e affidabili su task complessi e sessioni multiple. L'obiettivo è fornire agli LLM uno spazio di lavoro adeguato, costruendo applicazioni scalabili che limitino le allucinazioni e mantengano l'integrità del ragionamento: pronte, davvero, per la produzione.

Intorno al 2025 l'industria ha riconosciuto che l'approccio romantico del Prompt Engineering aveva raggiunto il proprio limite fisiologico. Da quella consapevolezza il Context Engineering è diventato la disciplina dominante: una pratica che si preoccupa meno di *"parlare"* con l'IA e molto di più di *"costruire il mondo"* in cui l'IA vive e ragiona.

## Principi Zen e Context Engineering

**La gestione del contesto di un LLM è, in fondo, una questione di allocazione delle risorse cognitive.** Ogni LLM possiede una *context window*, la sua memoria di lavoro attiva. I modelli moderni vantano finestre di contesto capaci di assorbire milioni di token, ma la pura capacità volumetrica non si traduce in un ragionamento di qualità. Al contrario: l'inserimento indiscriminato di documenti e testi non filtrati genera un fenomeno noto come [***context rot***](https://redis.io/blog/context-rot/) o [***context poisoning***](https://www.elastic.co/search-labs/blog/context-poisoning-llm), in cui l'eccesso di rumore di fondo diluisce il segnale rilevante, portando il modello a smarrire le istruzioni critiche o a fallire nel recupero di informazioni vitali.

![poison](../images/parte-3-mondo/poison.png)

> *Immaginate un agente di assistenza clienti a cui vengono iniettati ciecamente decine di documenti di policy aziendali — comprese versioni obsolete di due anni prima. Il modello risponde con regole che non esistono più, e lo fa con una sicurezza disarmante. Non è un problema di intelligenza: è un problema di contesto avvelenato.*

L'infrastruttura moderna per la gestione dell'IA non è più un processo meccanico e banale, ma una coreografia complessa di trasformazioni dei dati, che rispecchia la ricerca di una perfetta armonia operativa. Per trasformare una pipeline di *"naive RAG"* in uno strumento robusto e armonioso, propongo di affiancarle undici stati mentali dello Zen, capaci di condurla verso la chiarezza cognitiva. Il percorso si articola in tre fasi cruciali, riassunte nella tabella seguente.

---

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

---

### Fase 1 — Raccolta e Indicizzazione: *Kanso* e *Shoshin*

Il primo passo è la raccolta e l'indicizzazione dei dati. In questa fase interviene il **Kanso (簡素)**, la *"pulizia dello specchio"*: un concetto fondato sulla semplicità e sull'eliminazione dell'inutile e del disordine, il [*minimalismo*](https://en.wikipedia.org/wiki/Minimalism), applicato alla pipeline in due momenti distinti.

Il primo è l'*indexing optimization*: rientrano qui tutte le pre-elaborazioni — chunking, definizione dei metadati e simili. In questo passaggio i dati grezzi vengono ripuliti (eliminando boilerplate e residui non informativi) per estrarne solo l'essenza semantica, attraverso un chunking strutturato. Il secondo momento arriva più avanti, quando il contesto si è già riempito delle informazioni raccolte durante la conversazione: qui il Kanso si applica di nuovo, sotto forma di [**compressione e distillazione del contesto**](https://medium.com/@RLavigne42/consolidation-vs-summarization-vs-distillation-in-llm-context-compression-c96fa5956057), per minimizzare i token iniettati e massimizzare il rapporto segnale/rumore.

> Fin qui abbiamo parlato di come preparare i dati. Ma c'è un secondo problema, altrettanto subdolo: la qualità delle domande con cui interroghiamo quei dati.

Il secondo pilastro Zen applicabile al Context Engineering è lo **Shoshin (初心)**, la *"mente del principiante"* (o del bambino): un principio secondo cui nella mente del principiante esistono molte possibilità, in quella dell'esperto ben poche. Applicato alla costruzione di una pipeline RAG, ci porta nella fase di *pre-retrieval*: chi progetta il sistema deve rinunciare alla convinzione che le query dell'utente siano formulate correttamente. Nella *"naive RAG"* si usa la query utente così com'è, ma nella maggior parte dei casi ciò che gli utenti scrivono non è ottimizzato né per gli LLM né, tanto meno, per i sistemi di information retrieval.

> *Un utente che cerca informazioni su come gestire un rimborso potrebbe scrivere semplicemente "rimborso non arrivato". Una pipeline naive userebbe esattamente quella stringa. Una pipeline guidata da Shoshin la riscrive in domande più ricche — "Quali sono le policy di rimborso?", "Quali sono i tempi medi di elaborazione?", "Come si apre un ticket di escalation?" — e solo allora recupera i documenti pertinenti.*

Una pipeline guidata da Shoshin analizza la query, la scompone ([*query decomposition*](https://haystack.deepset.ai/blog/query-decomposition)), la riformula ([*query rewriting*](https://www.elastic.co/search-labs/blog/query-rewriting-llm-search-improve)), genera domande ipotetiche ([*query expansion*](https://haystack.deepset.ai/blog/query-expansion) e [*HyDE*](https://docs.haystack.deepset.ai/docs/hypothetical-document-embeddings-hyde)): tutto pur di risalire all'intento latente prima di fornire una risposta.

Altro concetto applicabile nella fase di pre-retrieval è il **Fukinsei (不均整)**, la *"bellezza dell'asimmetria"*: il controllo della dinamica attraverso strutture non rigide. Si traduce in [*architetture agentiche non lineari*](https://learn.microsoft.com/en-us/azure/architecture/ai-ml/guide/ai-agent-design-patterns) — l'abbandono delle pipeline RAG sequenziali (Query → Retrieval → Generation) a favore di flussi asimmetrici e ciclici, come il *query routing* dinamico e il *fallback* iterativo.

---

### Fase 2 — Retrieval Optimization: *Yūgen*, *Fudōshin*, *Shibui* e *Shizen*

Se la fase precedente riguardava la preparazione del terreno, questa è dove avviene la ricerca vera e propria. Ed è qui che la maggior parte delle pipeline naive mostra le sue crepe più evidenti.

Siamo nella fase centrale, la [**Retrieval Optimization**](https://qdrant.tech/articles/vector-search-resource-optimization/), dove entrano in gioco diversi concetti Zen. I primi sono **Yūgen (幽玄)**, la *"profondità sottile"*, e **Fudōshin (不動心)**, la *"mente inamovibile"*: la pipeline esplora il significato latente nello spazio vettoriale (Yūgen), restando però salda di fronte al rumore (Fudōshin). Per applicare questi concetti, chi progetta la pipeline ha diversi strumenti a disposizione:

* L'uso esclusivo della ricerca per similarità semantica tramite embedding è prono a errori: due documenti possono risultare identici nello spazio vettoriale, ma uno potrebbe risalire a cinque anni prima ed essere tecnicamente obsoleto. Il **filtraggio dei metadati** risolve il problema applicando vincoli deterministici prima o durante la ricerca vettoriale: sfruttando attributi estratti in fase di indicizzazione (timestamp, tag di versione, ruoli di accesso), il sistema restringe il dominio di ricerca. Incorporando la *"consapevolezza temporale"* (*time-awareness*) attraverso filtri sulle date, l'infrastruttura garantisce che l'LLM riceva solo conoscenza aggiornata, eliminando il rischio di allucinazioni temporali.
* Il recupero tramite KNN lavora in termini assoluti: se impostiamo un numero N di top-K, l'algoritmo restituirà comunque N documenti, indipendentemente dalla loro reale attinenza alla query. Per mitigare il problema si può fissare una **soglia di similarità**, sotto la quale non viene restituito nulla; oppure, senza ricorrere a una soglia statica, affidarsi all'**autocut**: una strategia basata sulle distribuzioni per distinguere i chunk pertinenti dagli outlier da scartare.
* Nessun singolo algoritmo di ricerca è onnipotente. La ricerca vettoriale densa è ineguagliabile nel catturare significato contestuale profondo e relazioni concettuali, ma vacilla quando serve la corrispondenza esatta di parole chiave specifiche (codici seriali, acronimi, nomi propri). La **ricerca ibrida** unisce la potenza probabilistica dei vettori densi all'accuratezza deterministica dei metodi lessicali tradizionali (come l'algoritmo BM25, basato sulle frequenze dei termini TF-IDF). Sta a chi progetta il sistema calibrare quale ramo della ricerca pesare di più a seconda del contesto, e scegliere l'algoritmo di **fusione** dei risultati dei due rami.

> *Un esempio pratico: immaginate un sistema RAG per la documentazione tecnica di un'azienda manifatturiera. Un utente cerca il codice "SN-4471-B". La ricerca semantica restituisce documenti generici sui sistemi di numerazione seriale — semanticamente vicini, ma inutili. BM25 trova il documento esatto che contiene quella stringa. La ricerca ibrida fa entrambe le cose, e il sistema risponde correttamente.*

![hybridRAG](../images/parte-3-mondo/hybrid.png)

Altri due concetti importanti in questa fase:

* **Shibui (渋味)**, l'*"eleganza senza ostentazione"*: tutto ciò che l'utente non vede, come il tuning dei parametri di HNSW per gestire silenziosamente miliardi di vettori, senza aggiungere complessità percepita.
* **Shizen (自然)**, la *"naturalezza"*, intesa come adozione di protocolli standardizzati. La rivoluzione del protocollo MCP, che permette agli agenti di interagire organicamente con API e database recuperando dati come naturale estensione del proprio ragionamento, è — non a caso — *"una cosa molto Zen"*.

---

### Fase 3 — Post-Retrieval: *Mushin*, *Zanshin*, *Datsuzoku* e *Seijaku*

Abbiamo raccolto, indicizzato, recuperato. Ora resta la parte più difficile: resistere alla tentazione di dare tutto al modello, e scegliere invece cosa merita davvero di entrare nel suo campo visivo.

Siamo arrivati all'ultima fase del processo, il post-retrieval, dove introduciamo uno dei concetti più potenti della filosofia Zen: il **Mushin (無心)**, la *"mente vuota"*. Il Mushin non è assenza di pensiero, ma assenza di attaccamento, distrazione ed ego — che altro non sono se non forme di **rumore mentale**. Nel Context Engineering, costruire un'architettura ispirata al Mushin significa riconoscere che l'informazione è una risorsa che degrada l'attenzione del modello: applicare tecniche implacabili di compressione, filtraggio e distillazione, affinché l'LLM "veda" solo l'essenza necessaria per completare il task in quel preciso istante. Un agente in stato di Mushin non è gravato da interi manuali operativi iniettati ciecamente nel prompt, ma riceve porzioni di conoscenza chirurgicamente isolate e caricate dinamicamente al momento del bisogno.

> *Pensate a un chirurgo in sala operatoria. Non porta con sé l'intero inventario dell'ospedale: porta esattamente gli strumenti necessari per quell'intervento, in quel momento. Un agente AI in stato di Mushin funziona allo stesso modo: non ha bisogno di sapere tutto, ha bisogno di sapere la cosa giusta al momento giusto.*

Il secondo concetto applicabile in questa fase è lo **Zanshin (残心)**, la *"mente che rimane"*: praticamente, non abbassare mai la guardia, restare vigili. Nel nostro contesto significa guidare il ragionamento degli LLM — ad esempio tramite [Chain of Thought](https://www.promptingguide.ai/techniques/cot), [Tree of Thought](https://www.promptingguide.ai/techniques/tot), o forzando risposte in formati strutturati come il JSON — mantenendolo focalizzato sulla richiesta dell'utente.

Il terzo concetto è il **Datsuzoku (脱俗)**, la *"libertà dalle abitudini"*: qui significa liberare i sistemi dalle risposte pre-programmate. Con logiche *Reasoning and Acting (ReAct)*, gli agenti rompono le convenzioni statiche, formulando dinamicamente piani d'azione per colmare le proprie lacune di conoscenza. Ma tutta questa libertà non può restare incontrollata: da qui l'ultimo concetto Zen dell'articolo, il **Seijaku (静寂)**, l'*"immobilità attiva"*. Nessuna pipeline RAG moderna può andare in produzione senza un sistema di [**guardrail**](https://www.ibm.com/think/topics/ai-guardrails): per essere robusti, i sistemi devono dotarsi di meccanismi di valutazione e *reflector* che prevengano la propagazione degli errori e silenzino le allucinazioni, garantendo risposte deterministiche e centrate sui fatti anche negli ambienti di produzione più caotici.

---

## Conclusioni

Spero che questo viaggio nelle analogie tra Zen e Context Engineering vi sia piaciuto.

Non è più possibile, per la comunità tecnologica, limitarsi ad approcciare le reti neurali in modo puramente *"Romantico"*, trattando i modelli linguistici come oracoli oscuri a cui sussurrare incantesimi sintattici sotto forma di prompt — per quanto il prompt engineering resti, di per sé, una disciplina affascinante.

L'adozione rigorosa, procedurale e programmatica del Context Engineering costituisce invece un approccio squisitamente *"Classico"* all'interazione tra intelligenze. Attraverso la manutenzione capillare dei flussi di dati, l'uso chirurgico di indici vettoriali, chunking semantico, ricerca ibrida, modelli di re-ranking, filtri deterministici sui metadati, protocolli standardizzati come MCP e framework agentici, gli ingegneri non stanno più semplicemente ottimizzando la ricerca di informazioni. Stanno progettando, a tutti gli effetti, una vera architettura cognitiva.