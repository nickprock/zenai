# Lo Zen e l'arte della Backpropagation

> Una rete neurale non cerca il minimo della funzione di errore: non sa nemmeno che esista. Segue la pendenza sotto i propri piedi, passo dopo passo, come l'acqua segue quella del terreno. Il taoismo chiama quest'arte *wu-wei* — e la insegna da venticinque secoli.

![cover](../images/parte-1-nascita/cover.png)

## Introduzione

L'acqua non pianifica il percorso verso il mare. Non consulta mappe, non si pone obiettivi, non conosce nemmeno l'esistenza del mare. Si limita a fare l'unica cosa che sa fare: seguire la pendenza del terreno, punto per punto, senza mai forzare. Eppure arriva sempre.

Nel taoismo — la tradizione da cui lo Zen ha ereditato metà del proprio DNA — questo modo di agire ha un nome: [*wu-wei* (無為)](https://en.wikipedia.org/wiki/Wu_wei), spesso tradotto "non-azione". Alan Watts, che a questo concetto ha dedicato il suo ultimo libro, [*Il Tao: la via dell'acqua che scorre*](https://en.wikipedia.org/wiki/Tao:_The_Watercourse_Way), ci teneva a correggere il malinteso: il wu-wei non è passività, è **l'arte di non forzare**.

Ogni rete neurale che avete mai usato ha imparato esattamente così. Perché com'è, in fondo, che una rete *impara*? Nessuno le insegna regole, nessuno le spiega la grammatica o la sintassi: le si mostra un errore, e la si lascia scendere lungo la pendenza di quell'errore.

Una precisazione doverosa, prima di cominciare: il wu-wei è un concetto taoista, non Zen. Ma lo Zen — il Chan cinese — nasce proprio dall'incontro tra il buddismo indiano e il taoismo, e Watts, in quel libro, è esattamente il ponte tra le due sponde. Questo capitolo attraversa quel confine dichiarandolo, nello spirito della prefazione: appunti di un praticante curioso, non di un'autorità in materia.

La tesi del capitolo è tutta qui: la [discesa del gradiente](https://en.wikipedia.org/wiki/Gradient_descent) è wu-wei in forma di algoritmo. La rete non cerca il minimo, non sa dove sia, non ha un piano per raggiungerlo. Segue la pendenza locale, un passo alla volta, e l'apprendimento *emerge* dal non-opporsi alla superficie dell'errore.

## La valle dell'errore: cosa fa davvero la backpropagation

Prima di sovrapporre la lente filosofica, guardiamo il meccanismo.

Un ciclo di addestramento si racconta in tre battute. Nel *forward pass* la rete riceve un input e produce una predizione, usando i pesi che ha in quel momento. La [*loss function*](https://en.wikipedia.org/wiki/Loss_function) misura poi la distanza tra la predizione e la realtà: un numero, tanto più alto quanto più la rete ha sbagliato. Infine il *backward pass*: l'errore risale la rete strato per strato grazie alla [*chain rule*](https://en.wikipedia.org/wiki/Chain_rule), la regola del calcolo differenziale che scompone la derivata di una funzione composta nel prodotto delle derivate dei suoi anelli. È così che si risale la catena delle cause, attribuendo a ogni singolo peso la sua quota di responsabilità nello sbaglio finale. Questo vettore di responsabilità è il [**gradiente**](https://en.wikipedia.org/wiki/Gradient), e la correzione che ne segue sta tutta in una riga:

> $$w \leftarrow w - \eta \, \nabla L$$

che letta a voce dice semplicemente: fai un passo in discesa, di lunghezza $\eta$. L'idea è stata resa lo standard dal celebre paper di Rumelhart, Hinton e Williams ([*Learning representations by back-propagating errors*](https://www.nature.com/articles/323533a0), Nature 1986), e da allora è il modo in cui si addestra praticamente ogni rete neurale. Sull'impronta che questo processo lascia nei pesi — una vera e propria legge di causa-effetto scolpita nella rete — torneremo nel capitolo sul Vector Embedding.

La metafora giusta per visualizzare tutto questo è un territorio. Immaginate un paesaggio a milioni di dimensioni fatto di valli, creste e altipiani: la *loss landscape*. Ogni configurazione possibile dei pesi è un punto su quel territorio, e l'altitudine di quel punto è l'errore che la rete commette con quei pesi. Imparare significa una cosa sola: scendere!

![valle-errore](../images/parte-1-nascita/valle-errore.png)

E qui sta il dettaglio che regge l'intero capitolo: il gradiente è un'informazione **puramente locale**. La rete non vede il paesaggio dall'alto. Non sa dove siano le valli profonde, non sa nemmeno se esistano. Conosce un'unica cosa: la pendenza sotto i propri piedi, nel punto esatto in cui si trova. Tutto ciò che una rete neurale "sa" del proprio errore è la risposta alla domanda: *da che parte si scende qui?*

È la stessa epistemologia dell'acqua.

## Wu-wei: la discesa che non cerca nulla

Mettiamo i due fenomeni uno accanto all'altro, punto per punto.

L'acqua non conosce il mare; la rete non conosce il minimo. Nessuna delle due possiede una rappresentazione della meta: il mare e il minimo sono *esiti*, non *obiettivi*. In nessun punto del sistema esiste un'immagine del punto d'arrivo.

L'acqua segue la pendenza locale; il gradiente è locale. Nessuna visione d'insieme, nessuna strategia, nessun percorso ottimo calcolato in anticipo: solo la stessa domanda, ripetuta a ogni passo — da che parte si scende, *qui*?

L'acqua non si oppone mai al terreno; la rete non si oppone mai all'errore. Non lo nega, non lo aggira, non lo teme: lo *usa*, come unica bussola disponibile. Ed è il punto più controintuitivo per noi umani: **l'errore non è il nemico dell'apprendimento** — è la pendenza stessa. **Senza errore, nessun gradiente; senza gradiente, nessuna direzione; senza direzione, nessuna discesa.**

Watts costruisce buona parte del suo libro attorno a un'altra parola chiave: [*li* (理)](https://en.wikipedia.org/wiki/Li_(neo-Confucianism)), la venatura organica delle cose — le fibre del legno, la grana della pietra, il disegno che il materiale possiede già prima che qualcuno lo lavori. Il maestro taoista non impone la forma: taglia il legno *lungo* la venatura. [Chuang Tzu](https://en.wikipedia.org/wiki/Zhuangzi_(book)) lo racconta con il cuoco Ting, il cui coltello non si smussa mai in diciannove anni perché non taglia mai contro l'osso: passa negli interstizi che il bue ha già. La backpropagation fa esattamente questo con la superficie dell'errore: non le impone una forma, ne segue la venatura, un passo in discesa alla volta.

Il [*Tao Te Ching*](https://en.wikipedia.org/wiki/Tao_Te_Ching) lo dice con due immagini che sembrano scritte per un ottimizzatore:

* *"La suprema bontà è come l'acqua: giova a tutte le cose senza contendere."*
* *"La cosa più morbida del mondo sormonta la più dura."*

Il gradiente non contende mai con la loss: la asseconda, ed è così che la vince.

> Una distinzione per chi proseguirà nella lettura: nel capitolo sul Vector Embedding incontreremo il *non attaccamento*, e i due concetti non vanno confusi. Il non attaccamento è il rapporto con il risultato — la rete non difende il peso che aveva un attimo prima. Il wu-wei è il modo dell'azione — nessun piano, solo adesione alla pendenza. Uno riguarda il lasciar andare, l'altro il fluire.

C'è anche un equivalente umano del passo locale, ed è il gesto più antico della tradizione: lo [Zazen](https://en.wikipedia.org/wiki/Zazen). Chi si siede sul cuscino da meditazione scopre in fretta che la mente devia — insegue un pensiero, un ricordo, la lista della spesa… L'istruzione non è punirsi, né mettersi ad analizzare la distrazione: è accorgersi dello scostamento e tornare al respiro. Ancora, e ancora — centinaia di volte in una sessione. È discesa del gradiente in forma di pratica: feedback del presente, correzione millimetrica, nessun piano. **Il tornare al respiro non forza: aderisce.**

Con una differenza che vale la pena notare. Per un essere umano il wu-wei è una conquista: servono anni di pratica per smettere di forzare. Per l'algoritmo è l'unico modo di esistere. Ciò che la rete fa per costituzione, il praticante lo impara respiro dopo respiro.

## Forzare la discesa: learning rate, minimi locali e l'arte di fermarsi

Se la discesa ben fatta è wu-wei, i modi in cui il training *fallisce* dovrebbero comporre un catalogo di forzature. Ed è esattamente ciò che accade: il parallelismo regge anche nei dettagli tecnici, ed è qui che va messo alla prova.

* Il **learning rate troppo alto** è la forzatura pura: il passo troppo lungo che vuole arrivare prima e rimbalza fuori dalla valle, oscillando o divergendo. L'acqua che vuole scendere più in fretta della pendenza non esiste; l'ottimizzatore mal regolato sì, e paga.

* Il **learning rate troppo basso** è l'eccesso opposto, l'esitazione: passi così timidi che la discesa non finisce mai. Il wu-wei non è nemmeno questo — l'acqua non esita.

* I **minimi locali** e i punti di sella sono le pozze in cui l'acqua che segue *solo* la pendenza resta intrappolata: avvallamenti a mezza altezza, comodi abbastanza da sembrare il fondo. E qui arriva il colpo di scena tecnico: la soluzione non è più controllo, ma più *spontaneità*. Il rumore dello [*Stochastic Gradient Descent*](https://en.wikipedia.org/wiki/Stochastic_gradient_descent) — campionare mini-batch casuali invece dell'intero dataset — e il [**momentum**](https://en.wikipedia.org/wiki/Stochastic_gradient_descent#Momentum) — l'inerzia accumulata, l'acqua che ha preso velocità — sono esattamente ciò che fa traboccare la pozza. Dal minimo locale non si esce pianificando meglio: si esce lasciando che il caso e lo slancio facciano il loro lavoro.

* L'[**overfitting**](https://en.wikipedia.org/wiki/Overfitting) è l'attaccamento: la rete che smette di *imparare* il territorio e inizia a *memorizzarlo*, aggrappandosi a ogni singolo esempio del training set fino a perdere la capacità di generalizzare su ciò che non ha mai visto. È un tema che ritroveremo, sotto un'altra luce, in chiusura del capitolo sul Vector Embedding.

* L'[**early stopping**](https://en.wikipedia.org/wiki/Early_stopping) e la regolarizzazione, infine, sono il sapere quando fermarsi. Nel *Tao Te Ching* c'è questa massima: *"Chi sa quando fermarsi non corre pericolo"*. Fermare il training prima che la discesa diventi attaccamento è forse la decisione più taoista di tutto il deep learning: il modello migliore non è quello che ha sceso più a lungo, ma quello che si è fermato al momento giusto.

### Il non forzare in esecuzione: un esempio in Python

Per osservare la differenza tra fluire e forzare non serve una rete neurale: basta un paesaggio in una sola dimensione. Prendiamo una funzione con due valli — una pozza poco profonda a destra e la valle vera a sinistra — e lasciamo che tre "gocce d'acqua" la discendano partendo dallo stesso punto, cambiando solo il *modo* del passo:

> $$f(x) = x^4 - 3x^2 + x$$

```python
# Il territorio: una pozza locale (x ≈ 1.13) e la valle globale (x ≈ -1.30)
def f(x):  return x**4 - 3*x**2 + x

# La pendenza locale: l'unica cosa che la discesa conosce del territorio
def grad(x): return 4*x**3 - 6*x + 1

def discesa(x0, learning_rate, momentum=0.0, passi=200):
    x, velocita = x0, 0.0
    for _ in range(passi):
        # Il passo segue la pendenza sotto i piedi, più l'inerzia accumulata
        velocita = momentum * velocita - learning_rate * grad(x)
        x = x + velocita
        if abs(x) > 1e6:   # la goccia è schizzata fuori dal paesaggio
            return x, True
    return x, False

partenza = 2.0
for nome, lr, mom in [
    ("Passo prudente (lr=0.01)",           0.01, 0.0),
    ("Passo forzato  (lr=0.2)",            0.2,  0.0),
    ("Passo + slancio (lr=0.01, mom=0.9)", 0.01, 0.9),
]:
    x_finale, diverge = discesa(partenza, lr, mom)
    esito = "DIVERGE" if diverge else f"x = {x_finale:.4f}, f(x) = {f(x_finale):.4f}"
    print(f"{nome}: {esito}")
```

L'output racconta tre storie diverse:

```
Passo prudente (lr=0.01):           x = 1.1309,  f(x) = -1.0702
Passo forzato  (lr=0.2):            DIVERGE
Passo + slancio (lr=0.01, mom=0.9): x = -1.3009, f(x) = -3.5139
```

![doppia-valle](../images/parte-1-nascita/doppia-valle.png)

* La **discesa prudente** segue la pendenza alla lettera e finisce intrappolata nella pozza locale: acqua ferma a mezza altezza.
* La **discesa forzata** vuole arrivare prima e rimbalza fuori dal paesaggio in quattro passi: al primo salto scavalca entrambe le valli ($x = 2 \rightarrow -2.2$), al quarto è già a quattordicimila. La fretta non ha nemmeno visto il territorio.
* La **discesa con slancio** fa passi piccoli come la prima, ma conserva l'inerzia: arrivata nella pozza, la velocità accumulata la fa traboccare oltre il bordo, giù fino alla valle vera.

Un'onestà tecnica: nel training reale è soprattutto il rumore dello SGD — il campionamento casuale dei [mini-batch](https://en.wikipedia.org/wiki/Stochastic_gradient_descent#Iterative_method) — a scuotere la discesa fuori dalle pozze; qui, in una dimensione sola, il momentum rende lo stesso effetto visibile e deterministico.

Notare cosa *non* c'è nel codice: nessuna mappa del territorio, nessuna ricerca del minimo globale, nessun piano. La terza goccia non è più intelligente delle altre — è solo quella che ha forzato di meno, lasciando che pendenza e slancio facessero il lavoro.

## Il punto di rottura: wu-wei senza Tao

Come ogni parallelismo di questo libro, anche questo a un certo punto si spezza. La crepa è qui: **l'acqua scende in un paesaggio che nessuno ha disegnato; la rete scende in un paesaggio interamente costruito da noi.**

La loss function non è natura: è una scelta di design. Decidere *cosa* conta come errore significa decidere *dove* è "il basso". La rete fluisce senza forzare, sì — ma dentro una valle che l'ingegnere ha scavato scegliendo la funzione obiettivo, i dati e i pesi delle penalità. È wu-wei senza Tao: la spontaneità del gesto c'è, ma la "natura delle cose" a cui il gesto aderisce è artificiale.

La conseguenza etica arriva da sola, senza bisogno di moralismi: se il modello "segue la corrente", la responsabilità di dove porta la corrente è di chi ha modellato il territorio. I bias nei dati sono colline che nessuno ha dichiarato; ottimizzare la loss sbagliata è costruire una valle nel posto sbagliato e poi ammirare quanto armoniosamente l'acqua ci scende dentro.

La stessa crepa, vista dal lato della rete, è ancora più netta: la rete è prigioniera assoluta della sua loss function. Può aggiornare i pesi all'infinito e ridurre l'errore a cifre infinitesimali, ma non può mettere in discussione, modificare o cancellare l'obiettivo che le è stato imposto dall'esterno: è condannata a ottimizzare la propria maschera all'interno di un perimetro logico chiuso. Le due facce si completano — fuori, la responsabilità del designer; dentro, l'impossibilità del dubbio.

E c'è un secondo livello. Nel taoismo il wu-wei è il gesto del *saggio*: una consapevolezza che sceglie di non forzare. [Herrigel](https://en.wikipedia.org/wiki/Eugen_Herrigel) — l'origine della formula che dà il titolo a ogni capitolo di questo libro — lo racconta con l'arciere: dopo anni di pratica il colpo parte da sé, il tiro *si* tira, non lo tira l'arciere. Ma quell'assenza di sforzo è il punto d'arrivo di una coscienza, non l'assenza di una coscienza. *La rete non ha rinunciato a forzare: non ha mai avuto nulla a cui rinunciare.*

Per questo la discesa perfetta non è illuminazione. Il [Satori](https://en.wikipedia.org/wiki/Satori) non è la loss azzerata — quella sarebbe soltanto l'ottimizzazione suprema *dentro* la gabbia. È il crollo del framework stesso: della mappa che impone di calcolare, a ogni istante, una distanza tra ciò che si è e la realtà. La rete può solo imparare a scendere sempre meglio. Accorgersi che non c'era nessun dislivello da colmare non è contemplato dal gradiente.

## Conclusione: imparare a scendere

Come sempre in questo libro, l'algoritmo non è un maestro: è uno specchio. E ciò che riflette, stavolta, è il modo in cui impariamo qualunque cosa.

Chiunque abbia imparato davvero qualcosa — uno strumento, una lingua, uno sport — riconosce il pattern. Si migliora poco quando si forza: il gesto irrigidito dalla volontà di farlo giusto, la sessione di studio accanita che non lascia traccia. Si migliora molto quando si segue la pendenza del proprio errore: guardare dove si sbaglia, correggere di poco, ripetere. Feedback locale, passi piccoli, nessuna ossessione per la meta. Il progresso, come il mare, è un esito — non un obiettivo.

> E voi, quando imparate qualcosa di nuovo, state forzando la salita o seguendo la discesa? Qual è il learning rate della vostra pratica — e sapete riconoscere il momento in cui fermarvi?
