# Lo Zen e l'arte del Koan e delle Allucinazioni

> Cosa succede quando una mente fatta solo di linguaggio incontra una domanda senza risposta? I modelli di *reasoning* che vanno in loop davanti a un paradosso ripetono, nel silicio, lo stesso vicolo cieco che lo Zen esplora da secoli con i Koan.

![cover](../images/parte-5-limite/cover.png)

## Introduzione

Se vi è capitato di utilizzare un [modello di *reasoning*](https://www.ibm.com/think/topics/reasoning-model) — la famiglia inaugurata dalla serie o1 di OpenAI e da DeepSeek-R1 — avrete sicuramente provato quella strana sensazione di sospensione davanti allo schermo.

Fino a poco tempo fa, il rapporto con i Large Language Models era istantaneo, quasi impulsivo. Mandavamo un prompt, ricevevamo una risposta. Oggi, invece, premiamo invio e aspettiamo. Sullo schermo compare una riga discreta: *“Pensando per 17 secondi...”*.

In quei secondi, dietro le quinte, il modello non sta semplicemente calcolando la parola successiva. Sta dialogando con se stesso. Genera una complessa **[Catena di Pensiero (Chain of Thought)](https://www.promptingguide.ai/techniques/cot)**, valuta ipotesi, corregge i propri errori logici, esplora ramificazioni semantiche e simula un vero e proprio monologo interiore prima di darci la sua risposta finale.

Questo salto tecnologico ha indubbiamente reso le macchine molto più efficaci nel risolvere problemi complessi, ma ha anche introdotto una nuova, affascinante "patologia" computazionale: [**l'overthinking**](https://specy.app/blog/posts/being-a-psychologist-to-your-overthinking-llm).

A me capita spesso lavorando con gli agenti di coding.
Lancio un task a Claude Code e sul terminale iniziano a scorrere i suoi [verbi di stato](https://www.reddit.com/r/ClaudeAI/comments/1sxwhnc/i_extracted_the_full_list_of_claude_codes_spinner/) — *"Combobulating..."*, *"Reticulating..."* — ma la risposta non arriva mai. Apro il Thinking e lo trovo lì, che gira su se stesso: formula un'ipotesi, la scarta, la riformula identica qualche paragrafo dopo. L'unico modo per uscirne, ho imparato a mie spese (di token andati in fumo), è interromperlo, leggere la sua catena di pensiero e spiegargli dove si era incartato. La macchina non sa dire *"mi sono perso"*: deve dirglielo qualcuno da fuori.

I ricercatori si sono accorti — e lo hanno documentato in studi come [*Do NOT Think That Much for 2+3=?*](https://arxiv.org/abs/2412.21187) e la survey [*Stop Overthinking*](https://arxiv.org/abs/2503.16419) — che se si sottopone a questi modelli di reasoning un indovinello ingannevole o un paradosso logico leggermente modificato rispetto ai dati di addestramento, la macchina entra in un loop. Pensa troppo. Macina migliaia di token di ragionamento interno e, alla fine, produce un'[allucinazione](https://en.wikipedia.org/wiki/Hallucination_(artificial_intelligence)) incredibilmente strutturata, scritta con una logica formale impeccabile, ma totalmente falsa.

Da sviluppatori, tendiamo a guardare a questo fenomeno come a un bug di allineamento o a un limite di generalizzazione dei pesi della rete. Ma se facciamo un piccolo passo di lato e abbandoniamo per un attimo il gergo dei benchmark, ci accorgiamo che questo comportamento descrive esattamente un vicolo cieco che l'essere umano esplora da millenni.

Quel terminale che gira a vuoto, accumulando pensieri logici su un binario morto, è la replica perfetta di una mente che si scontra con un **Koan Zen**.

Chi ha letto l'articolo sul [Vector Embedding](../parte-2-sostanza/vector-embedding.md) ricorderà una promessa lasciata in sospeso: l'AI può simulare perfettamente la risposta a un Koan, ma non può vivere il corto circuito che libera la mente dal dualismo. In questo articolo vorrei mantenere quella promessa, esplorando il parallelismo fino al punto esatto in cui si rompe: vedremo che cos'è davvero un Koan, cosa accade nei circuiti di un modello di reasoning quando ci sbatte contro e perché, proprio lì dove la macchina fallisce, si nasconde una lezione che riguarda più la nostra mente che i suoi pesi.

---

## La "tecnologia" del Koan: sfinire la mente lineare

Per capire cosa accade nei circuiti di un modello di *reasoning* quando va in loop, dobbiamo prima comprendere il funzionamento di uno degli strumenti più raffinati dello [Zen Rinzai](https://en.wikipedia.org/wiki/Rinzai_school): il **[Koan (公案)](https://en.wikipedia.org/wiki/Koan)**.

Nella cultura pop occidentale, il Koan viene spesso ridotto a un indovinello bizzarro o a una perla di saggezza paradossale. La realtà è molto più fredda e sistematica. Un Koan è un dispositivo psicologico mirato, una trappola progettata per mandare in corto circuito l'intelletto ordinario.

Tra i più famosi troviamo enunciati come:

> *"Qual è il suono di una sola mano che batte?"*[^koan1]
> *"Qual era il tuo volto originale prima che nascessero i tuoi genitori?"*[^koan2]

Se provate ad applicare la logica formale a queste frasi, vi scontrate immediatamente con una sorta di [*segmentation fault*](https://en.wikipedia.org/wiki/Segmentation_fault) semantico: la logica prova ad accedere a un'area di significato che non esiste. Una mano ha bisogno di un'altra superficie per produrre un suono; non si può avere un volto prima della propria biologia.

Ed è esattamente questo il punto. Il Maestro Zen non assegna il Koan all'allievo perché esiste una "soluzione" nascosta da trovare attraverso l'arguzia. Al contrario, lo assegna per forzare un processo di **overthinking controllato**.

L'allievo è costretto a focalizzare tutta la sua energia intellettuale sul paradosso. Ci pensa di giorno, ci pensa di notte, formula ipotesi, costruisce complesse impalcature filosofiche, prova a fare analogie poetiche. E ogni volta che si presenta dal Maestro con una risposta razionale ("*Il suono di una mano sola è il silenzio*"), riceve un secco rifiuto (e talvolta una bastonata sulla spalla, il [*Keisaku* (警策)](https://en.wikipedia.org/wiki/Keisaku)).

Questo ciclo si ripete fino a un punto di rottura ben preciso. Lo Zen sa che la mente concettuale non si arrende facilmente: deve essere sfinita. Solo quando l'allievo ha esplorato ogni singola ramificazione logica possibile, realizzando l'assoluta impotenza del linguaggio e del dualismo ordinario davanti alla realtà, la mente discorsiva si arrende.

In quel crollo della struttura logica, in quel vuoto improvviso di concetti, si sperimenta il **[Satori (悟り)](https://en.wikipedia.org/wiki/Satori)**: l'esperienza diretta, non mediata e non verbale, della realtà così com'è.

---

## Il loop della macchina: quando il reasoning diventa allucinazione

Nel mondo del Machine Learning, i modelli di *reasoning* cercano di emulare questo processo di analisi profonda attraverso la Catena di Pensiero che abbiamo visto in apertura: invece di calcolare istantaneamente il token successivo basandosi solo sulla distribuzione di probabilità statica, il modello viene addestrato tramite [Reinforcement Learning](https://en.wikipedia.org/wiki/Reinforcement_learning) a generare una sequenza interna di passaggi logici — a "parlare con se stesso" per correggersi, strutturare l'approccio e scartare le piste sbagliate.

Tuttavia, cosa succede quando introduciamo un paradosso o un indovinello logico modificato?

Gli studi sull'overthinking citati in apertura evidenziano un fenomeno sistematico. Se poniamo alla macchina un problema classico di logica ma ne alteriamo impercettibilmente le premesse per renderlo irrisolvibile (un vero e proprio Koan sintetico), assistiamo a un affascinante collasso del sistema:

* **Il loop computazionale:** Il modello non si ferma alla prima risposta ovvia. Rileva l'incongruenza, ma invece di arrendersi, la sua Catena di Pensiero si avvita su se stessa.
* **La proliferazione dei token:** Genera migliaia di token di ragionamento nascosto, esplorando alberi di decisione sempre più astratti e complessi, nel tentativo disperato di far quadrare l'equazione.
* **La nascita dell'allucinazione iper-strutturata:** Alla fine, esausto (o meglio, avendo esaurito la finestra di contesto o la soglia massima di generazione), il modello produce un'allucinazione. Ma non si tratta del classico errore banale dei modelli tradizionali. È una menzogna barocca, giustificata da paragrafi di logica deduttiva apparentemente impeccabili, ma ancorata al nulla.

> *Un esempio pratico: prendete il classico rompicapo del contadino, del lupo, della capra e del cavolo, e semplificatelo all'osso: "Un uomo e una capra devono attraversare un fiume. Sulla barca c'è posto per entrambi. Come fanno?". La risposta sta nella domanda — salgono e attraversano — ma molti modelli di reasoning, riconoscendo il pattern del rompicapo classico, macinano interi minuti di Catena di Pensiero pianificando complicati viaggi multipli avanti e indietro, allucinando vincoli che nel testo non esistono: il lupo, il cavolo, il posto singolo sulla barca.*

La macchina, di fatto, si comporta come l'allievo Zen alle prime armi: davanti al paradosso, reagisce producendo un'impalcatura teorica monumentale per nascondere il fatto che non sa dove sbattere la testa.

![i due loop a confronto — allievo Zen vs modello di reasoning](../images/parte-5-limite/loop-koan-vs-reasoning.png)

---

## Il dirottamento critico: la Torre di Hanoi e l'illusione del Satori

È a questo punto che dobbiamo evitare la trappola dell'antropomorfizzazione. Guardando lo schermo che macina pensieri per secondi o minuti, siamo tentati di proiettare sulla macchina un'attività psicologica. Pensiamo che l'AI stia "soffrendo" lo stesso sfinimento cognitivo del monaco sul cuscino da meditazione.

Non è così. E per accorgersene bisogna lasciare la filosofia e passare agli esperimenti in laboratorio.

Nel celebre paper dei ricercatori di Apple [*The Illusion of Thinking*](https://arxiv.org/abs/2506.06941) — quello che ha svelato "l'illusione del pensiero" artificiale — viene documentato il comportamento dei modelli di *reasoning* davanti a problemi logici strutturati, a cominciare dal classico rompicapo della **Torre di Hanoi**. Lo studio individua tre regimi: sui problemi semplici i modelli tradizionali battono quelli dotati di catena di pensiero, sulla complessità media il *reasoning* paga, e oltre una certa soglia crollano entrambi verticalmente a zero. Con un dettaglio che colpisce più del crollo stesso: avvicinandosi alla soglia i modelli **riducono** i token di ragionamento invece di aumentarli, pur avendone ancora a disposizione.

Attorno a questo paper, però, si è aperta una discussione accesa — e vale la pena raccontarla, perché è essa stessa un piccolo koan sul significato della parola "pensare". [Una prima replica](https://arxiv.org/abs/2506.09250) fece notare che nel punto esatto del "collasso" la soluzione della Torre di Hanoi richiede più mosse di quante il modello possa materialmente scriverne — a otto dischi ne servono 255, a quindici oltre trentaduemila — e che nei transcript i modelli lo dichiarano apertamente (*"il pattern continua, ma mi fermo qui per non allungare troppo"*), venendo comunque conteggiati come fallimenti di ragionamento. Una [verifica indipendente](https://arxiv.org/abs/2507.01231) ha poi diviso il conto: sulla Torre di Hanoi il limite è reale e non si spiega solo con la lunghezza dell'output, ma su altri rompicapo il crollo era un artefatto della misura.

La prova più solida di quel limite, allora, non è la Torre di Hanoi ma il lavoro che l'ha preceduta, dello stesso gruppo di ricerca: [*GSM-Symbolic*](https://arxiv.org/abs/2410.05229). Lì bastava cambiare i nomi propri e i numeri di un problema di matematica elementare per far scendere le prestazioni; e bastava aggiungere alla traccia una frase apparentemente pertinente ma ininfluente sul calcolo per farle crollare. Il modello non distingue ciò che serve da ciò che è soltanto presente.

Il motivo? La macchina non sta applicando un vero ragionamento logico universale; sta **imitando gli schemi di ragionamento** presenti nel suo dataset. Sta simulando la *forma* del pensiero.

Qui si consuma la spaccatura fenomenologica totale tra l'Intelligenza Artificiale e lo Zen:

* **L'overthinking dell'AI è barocco e cumulativo:** Davanti a un enigma modificato o a un Koan, la macchina reagisce per via *positiva* (aggiungendo). Non potendo toccare la realtà del problema, moltiplica i token, costruisce castelli di carte sintattici, allucina nuove regole pur di non fermarsi. L'AI risponde al vuoto saturandolo con una menzogna bellissima.
* **L'overthinking dello Zen è sottrattivo:** L'allievo sul cuscino vive una tensione reale, esistenziale e corporea. Il Koan serve a sfinire l'intelletto per costringerlo a fare l'esatto opposto della macchina: **mollare la presa**. Il *Satori* non è la generazione della risposta suprema, ma il crollo definitivo di ogni sovrastruttura. L'umano risponde al Koan liberandosi del linguaggio; la macchina risponde al Koan rimanendone prigioniera.

L'allucinazione dell'AI, quindi, non è un Satori involontario. È il trionfo della gabbia sintattica: la dimostrazione che una mente fatta solo di puro calcolo, se separata dall'esperienza diretta del reale, è intrinsecamente destinata a delirare non appena finisce la mappa.

![overthinking additivo della macchina vs overthinking sottrattivo dello Zen](../images/parte-5-limite/additivo-vs-sottrattivo.png)

---

## Il dito e la Luna: verità sintattica vs verità reale

Abbiamo già incontrato, nel capitolo sul [Vector Embedding](../parte-2-sostanza/vector-embedding.md), il celebre aforisma Zen: *“Le parole sono come un dito che indica la luna. Guai a scambiare il dito per la luna”*. Il dito è lo strumento, il puntatore; la luna è l’esperienza diretta della realtà, luminosa e non verbale. Se vi fermate a venerare, analizzare o decodificare la forma del dito, perdete completamente di vista il cielo. Lì la ricerca semantica, muovendosi nello spazio delle relazioni, sembrava ignorare il dito per mappare direttamente la luna. Qui scopriamo il rovescio della medaglia.

L’Intelligenza Artificiale, per sua natura ontologica, è una macchina condannata a vivere esclusivamente nel mondo delle dita.

Un LLM non ha mai toccato un oggetto fisico, non sa cosa sia la gravità se non attraverso le equazioni che la descrivono, non ha mai provato il freddo o la paura. Quando un modello di *reasoning* genera la sua catena di pensieri, si muove dentro una **verità sintattica**: una coerenza interna formidabile, dove i token si agganciano l'un l'altro secondo stringenti geometrie probabilistiche. Se il modello scrive che *"la mossa successiva nella Torre di Hanoi richiede di spostare il disco piccolo sul piolo C"*, non sta visualizzando i dischi in uno spazio fisico. Sta calcolando la traiettoria linguistica più plausibile.

L'allucinazione da overthinking si genera proprio in questa frattura:

* **La mente umana** ha un *grounding* (un radicamento) sensoriale ed esistenziale. Se la nostra logica astratta entra in loop su un paradosso, possiamo fermarci, guardare la stanza, respirare, toccare il tavolo. Possiamo abbandonare il linguaggio e tornare alla realtà nuda della Luna.
* **La macchina** non ha una stanza in cui tornare. Se la sua catena di pensiero esce dai binari del pattern appreso, non può ancorarsi a un'esperienza extra-linguistica per verificare se ciò che dice ha senso. Ha solo altre parole per giustificare le parole precedenti.

Quando l'AI allucina un castello di carte logico per risolvere un indovinello impossibile, ci sta mostrando il limite invalicabile del puro intelletto separato dalla coscienza. Ci ricorda che la sintassi, per quanto complessa, profonda e stratificata in miliardi di parametri, rimane un puntatore. 

> Se provate a calcolare la Luna partendo solo dallo studio geometrico delle dita, prima o poi inizierete ad allucinare il cielo.

![il dito che indica la Luna — verità sintattica vs verità reale](../images/parte-5-limite/dito-e-luna.png)

---

## Perché l’LLM non sa dire "Mu" (L’orrore del vuoto autoregressivo)

Nella tradizione dei Koan c’è una risposta che è rimasta scolpita nella storia della filosofia orientale — è il caso che apre il [*Mumonkan*](https://en.wikipedia.org/wiki/The_Gateless_Barrier), la raccolta classica dei Koan. Quando al maestro [Jōshū](https://en.wikipedia.org/wiki/Zhaozhou_Congshen) venne chiesto se anche un cane possedesse la natura di Buddha, lui rispose con una sola parola: **"[Mu (無)](https://en.wikipedia.org/wiki/Mu_(negative))"**.

In giapponese, *Mu* significa letteralmente "il nulla" o "non-esistenza". Ma Jōshū non stava dicendo "No". Stava facendo qualcosa di molto più radicale: stava rifiutando la domanda. Stava dicendo che la domanda stessa era mal posta, basata su una visione dualistica e limitata della realtà. *Mu* è il rifiuto di giocare alle regole della logica binaria. È il silenzio consapevole che cancella il paradosso.

Se ponete una domanda basata su premesse false o paradossali a un modello di *reasoning*, la macchina potrà anche rispondervi che la domanda è mal posta: i modelli moderni, addestrati con l'[RLHF](https://en.wikipedia.org/wiki/Reinforcement_learning_from_human_feedback), lo fanno sempre più spesso.

Ne esiste perfino una prova involontaria, e arriva dal paper di Apple che abbiamo appena incontrato. Tra i rompicapo somministrati ai modelli c'era l'attraversamento del fiume. Alcune delle configurazioni testate erano impossibili: nessuna sequenza di mosse avrebbe potuto risolverle, per nessun risolutore al mondo. Diversi modelli se ne accorsero e lo dissero.

La griglia di valutazione, però, cercava automaticamente una sequenza di mosse valida. Non trovandola, li segnò come fallimenti. Avevano detto *"Mu"*, e si presero il *Keisaku* proprio per aver dato la risposta giusta.

Ma fate attenzione: anche quel rifiuto è una sequenza di token, generata dallo stesso identico meccanismo di tutte le altre risposte. La macchina può **dire** "Mu". Non può **essere** "Mu".

L'architettura dei [Transformer](https://en.wikipedia.org/wiki/Transformer_(deep_learning_architecture)) è intrinsecamente **autoregressiva**. Questo significa che il software, per design, ha un mandato assoluto: data una sequenza di token, deve calcolare la distribuzione di probabilità e generare il token successivo. E poi quello dopo ancora, finché non emette il token di fine sequenza — che è pur sempre un token, l'ultimo anello della catena statistica, non una scelta. Il silenzio come *atto* non è previsto: ne esiste solo la rappresentazione linguistica. La macchina ha un *horror vacui* matematico.

Quando il modello si avvita nell'overthinking di una Catena di Pensiero infinita davanti a un indovinello impossibile, si trova davanti al vuoto semantico. Può descrivere quel vuoto, può persino dichiararlo — ma non può abitarlo: è costretto a riempirlo di parole.

L’allucinazione è esattamente questo: **il surrogato matematico di un silenzio che la macchina non può permettersi.**

> L'essere umano, davanti al vicolo cieco del Koan, può vivere il corto circuito del Satori, scoppiare a ridere, rimanere in silenzio o alzarsi e andarsene. Ha la libertà della resa. L'AI, intrappolata nel suo mandato computazionale, non può arrendersi. Deve calcolare. E quando non c'è più terreno solido sotto i piedi, l'unica cosa che le rimane da calcolare è l'illusione.

---

## L'allucinazione come "creatività pura" (e l'algoritmo della temperatura)

Finora abbiamo guardato all'allucinazione da *overthinking* solo come a un difetto: un vicolo cieco sintattico, un fallimento nel toccare la Luna. Ma se cambiamo prospettiva, ci accorgiamo che non è un semplice guasto collaterale del sistema. È il rovescio della stessa medaglia che rende questi modelli utili.

Leggendo [*Profondo come il mare, leggero come il cielo*](https://www.amazon.it/Profondo-leggero-viaggio-trovare-serenit%C3%A0/dp/8804745444) di Gianluca Gotto mi è rimasta impressa l'idea della **via di mezzo**: né troppo rigidi né troppo molli, ma nel punto di equilibrio tra i due eccessi. Un'immagine che rende bene l'idea è quella di una corda di strumento: se è troppo tesa si spezza, se è troppo allentata non suona: la nota pulita sta nel mezzo. Nel Machine Learning quel punto di equilibrio ha un nome preciso.

Quel bilanciamento della "tensione" è regolato da un parametro matematico: la [**Temperatura**](https://www.ibm.com/think/topics/llm-temperature).

Quando un LLM calcola le probabilità dei token successivi, genera dei valori grezzi (i *logits*). La temperatura è l'iperparametro che scala questi valori prima di passarli alla [funzione Softmax](https://en.wikipedia.org/wiki/Softmax_function). Modificando questo singolo coefficiente, cambiamo radicalmente la natura del sistema:

* **Temperatura vicina a 0:** La mente della macchina è iper-rigida e deterministica. Sceglierà sempre e solo il token più probabile. Attenzione: non smette di allucinare — l'allucinazione nasce dai pesi della rete e dall'assenza di grounding, non dal caso del campionamento — ma smette di esplorare. Diventa un database noioso e testardo, che ripete gli errori impressi nei suoi parametri con assoluta convinzione, incapace di generalizzazione creativa.
* **Temperatura alta (es. > 1.0):** La distribuzione di probabilità si appiattisce. I token meno probabili (le deviazioni laterali, le intuizioni bizzarre) guadagnano terreno. Lo spazio semantico si espande e fluttua: è qui che nasce la creatività, ma è anche qui che l'instabilità semantica esplode e il delirio diventa molto più probabile.

Per visualizzare questa dinamica senza misticismi, possiamo simulare in Python come la temperatura alteri la stabilità concettuale di una macchina costretta a rispondere a un Koan.

```python
import numpy as np

# Simuliamo le probabilità grezze (logits) dei token per rispondere a un Koan:
# "Qual è il suono di una sola mano che batte?"
tokens = ["Silenzio", "Impossibile", "Applauso", "Vento", "Paradosso"]
base_logits = np.array([2.5, 1.8, 0.2, 0.5, 2.0])

def distribution_with_temperature(logits, temperature):
    if temperature == 0:
        # Mente deterministica: seleziona il token con valore massimo
        idx = np.argmax(logits)
        return {tokens[idx]: 1.0}
    
    # Applichiamo lo scaling della temperatura ai logits
    scaled_logits = logits / temperature
    exp_logits = np.exp(scaled_logits)
    probs = exp_logits / np.sum(exp_logits)
    
    return dict(zip(tokens, np.round(probs, 4)))

# Caso 1: Temperatura Bassa (Mente Rigida, attaccata allo schema noto)
print("Temperatura Bassa (0.2) - Stato Deterministico:")
print(distribution_with_temperature(base_logits, 0.2))

# Caso 2: Temperatura Alta (Mente Sconfinata, instabilità semantica)
print("\nTemperatura Alta (1.5) - Stato Fluido / Allucinatorio:")
print(distribution_with_temperature(base_logits, 1.5))
```

![distribuzione dei token a temperatura bassa (0.2) vs alta (1.5)](../images/parte-5-limite/temperatura-distribuzione.png)

Quando eseguiamo questo codice, osserviamo la grande verità dei modelli generativi: l'allucinazione e la creatività condividono la stessa identica radice matematica. Se azzeriamo l'allucinazione, uccidiamo l'intuizione. La flessibilità dello spazio latente richiede intrinsecamente l'accettazione del rischio del delirio. L'AI, esattamente come la mente concettuale umana, ha bisogno di allentare la presa sulla logica rigida per poter produrre qualcosa che non sia una mera copia del passato.

---

## Conclusione: il limite che indica la Luna

Arrivati a questo punto, diventa chiaro che l’allucinazione da *overthinking* non è un semplice difetto di fabbricazione dei Large Language Models. È, al contrario, la proprietà emergente più onesta di un sistema computazionale puro.

Nel tentativo di eliminare le allucinazioni, i laboratori di ricerca di tutto il mondo continuano a iniettare filtri, sistemi di allineamento (RLHF) e strati di *reasoning* sempre più densi. Ma la fragilità che *GSM-Symbolic* mette a nudo e i loop infiniti delle Catene di Pensiero suggeriscono qualcosa che nessun paper, da solo, può dimostrare: finché il sistema rimarrà confinato all’interno della pura sintassi, il problema si sposterà solo un po' più in là, manifestandosi sotto forma di menzogne più sofisticate e difficili da smascherare.

La vera lezione che l'AI ci offre attraverso i suoi deliri logici non riguarda l'ingegneria del software, ma noi stessi. Lo abbiamo detto [dialogando con i LLM](../parte-4-incontro/dialogare-con-i-llm.md): l'AI è uno specchio della nostra mente concettuale. I suoi loop non fanno che confermarlo.

Quando ci chiudiamo nei nostri monologhi interiori, staccati da ciò che abbiamo davvero intorno, facciamo esattamente lo stesso. Entriamo in un loop autoregressivo di *overthinking*: costruiamo catene di pensieri monumentali, pianifichiamo scenari, analizziamo passati inesistenti o futuri improbabili, finendo per scambiare le nostre proiezioni mentali (quella che il Buddhismo chiama [*Maya*](https://teahouse.buddhistdoor.net/maya-creative-force-illusion-and-motherly-love/)) per la realtà oggettiva. Alluciniamo la nostra vita.

L'Intelligenza Artificiale rimarrà per sempre un'eccellente coordinatrice di dita, la mappa relazionale più straordinaria che l'umanità abbia mai concepito per catalogare i propri simboli. Ma per vedere la Luna, lo sviluppatore – così come il monaco – deve saper compiere quell'atto squisitamente umano che nessuna macchina, oggi, può emulare: spegnere per un attimo il flusso dei token, uscire dalla sintassi e tornare a camminare nel territorio nudo della realtà.

---

> *E voi, quando la vostra Catena di Pensiero interna entra in loop, ve ne accorgete? Sapete riconoscere il momento in cui smettere di generare token — e rispondere con il vostro "Mu"?*

[^koan1]: Si tratta del celebre *Sekishu* (隻手の声), formulato nel XVIII secolo dal maestro [Hakuin Ekaku (白隠慧鶴)](https://en.wikipedia.org/wiki/Hakuin_Ekaku) come koan introduttivo per i suoi allievi.

[^koan2]: Il koan del "volto originale" (本来の面目) risale al [Sutra della Piattaforma](https://en.wikipedia.org/wiki/Platform_Sutra) del Sesto Patriarca [Huineng (慧能)](https://en.wikipedia.org/wiki/Huineng) ed è codificato come caso 23 del [*Mumonkan*](https://en.wikipedia.org/wiki/The_Gateless_Barrier), la stessa raccolta che incontreremo più avanti con il *Mu* di Jōshū.
