# School AI Studio

## Obiettivo

School AI Studio è uno strumento per insegnare il funzionamento degli LLM attraverso l'uso diretto di modelli locali. Uno studente deve poter scegliere un piccolo modello, scaricarlo, caricarlo e usarlo sul computer del laboratorio. Deve poter osservare l'effetto di un prompt, di un parametro o di un cambio di modello sia sulla risposta sia sulle prestazioni. La progettazione delle lezioni resta a Luca.

## Funzioni presenti nella fork

L'inventario descrive le funzioni riscontrate nel codice della copia di lavoro. Le verifiche eseguite su modelli e hardware sono riportate più avanti.

| Area | Funzioni disponibili oggi |
| --- | --- |
| Avvio ed esecuzione | `windows.bat` prepara i componenti mancanti, avvia il server locale e apre l'interfaccia nel browser. Sono presenti anche launcher per Linux e macOS. Il frontend è React/Vite e comunica con il server Node.js, che gestisce i motori locali. |
| Chat | Selezione e caricamento di GGUF tramite `llama.cpp`, risposta in streaming con possibilità di interromperla, conversazioni salvate localmente e indicazione di contesto e velocità di generazione. |
| Estensioni della chat | Allegati di testo e codice, estrazione di testo dai PDF, immagini con modello multimodale e proiettore compatibile, visualizzazione del ragionamento quando disponibile e ricerca web attivabile. |
| Gestione modelli | Modelli installati, catalogo di testo scolastico, download con indicazione di avanzamento, importazione di file e download da link. I download dal catalogo scolastico hanno una verifica SHA-256. |
| Impostazioni e diagnostica | Prompt di sistema, contesto, temperatura, limite della risposta, seed e opzioni avanzate del motore. Sono già presenti benchmark dei backend, informazioni sulle risorse e preferenze di aspetto. |
| Altre funzioni | Generazione di immagini con Stable Diffusion, trascrizione audio con Whisper e sintesi vocale con Kokoro, con relative impostazioni e risorse. |

Riferimenti nel repository. [Avvio Windows](windows.bat) · [Frontend](app/frontend/src/App.jsx) · [Chat](app/frontend/src/components/TextChat.jsx) · [Gestione modelli](app/frontend/src/components/ModelManager.jsx) · [Impostazioni](app/frontend/src/components/Settings.jsx) · [Server locale](scripts/server/serve.cjs)

## Perimetro didattico

### Prima versione studente

- **Chat e Modelli sono le due aree principali.** Il primo avvio guida dalla scelta del modello alla prima risposta, con messaggi in italiano per download, verifica, caricamento e generazione.
- **Modelli** presenta subito le due proposte iniziali. Per ogni modello mostra provenienza, formato, quantizzazione e peso del download. Distingue spazio su disco e memoria necessaria e spiega i termini nel punto in cui servono.
- **Chat** rende visibili modello attivo, stato della generazione, uso del contesto, token generati e token al secondo. Consente di aprire una nuova conversazione per ripetere una prova con lo stesso prompt. La cronologia resta locale.
- **Impostazioni** porta in primo piano temperatura, contesto e limite della risposta, con una spiegazione breve dell'effetto di ciascuno e la possibilità di ripristinare i valori di partenza. Prompt di sistema, seed, configurazione dei backend e diagnostica possono stare in impostazioni avanzate.
- **Confronto** riusa la chat esistente. Lo studente può ripetere un prompt in una nuova conversazione e variare un modello, una quantizzazione o un parametro alla volta. Il requisito iniziale è rendere il confronto leggibile con i controlli e le misure già disponibili o da completare.

### Funzioni ereditate fuori dal percorso iniziale

Generazione di immagini, trascrizione, sintesi vocale, ricerca web, allegati e visione multimodale restano fuori dalla prima esperienza studente. Anche importazione libera e download da URL escono dal percorso guidato, che usa il catalogo curato. Altre piattaforme e acceleratori restano fuori dalla prima validazione di laboratorio.

Questa è una scelta sul perimetro del prodotto. Rimozione del codice ereditato, eventuale accesso avanzato a tali funzioni ed estensione ad altre modalità di IA richiedono decisioni dedicate.

## Profilo di riferimento

- PC del laboratorio con Windows, CPU AMD, 8 GB di RAM e grafica integrata di fascia bassa. La sigla esatta della CPU è da rilevare.
- Chat locale tramite `llama.cpp` e modelli GGUF. Su un profilo nuovo la configurazione corrente usa CPU, contesto di 2.048 token e limite manuale di 512 token di risposta. Le installazioni esistenti possono avere impostazioni salvate diverse.
- Il setup e il download possono richiedere Internet. Dopo la preparazione, la chat con un modello installato deve funzionare con la rete disattivata.
- Circa 10 token/s è un ordine di grandezza di riferimento per le prove in laboratorio. La fluidità effettiva dipende anche dal tempo al primo token e dalla memoria disponibile.

## Catalogo di testo

| Visibilità | Modello | Uso previsto |
| --- | --- | --- |
| Proposta iniziale | LFM3-1.7B Q4_K_M | Prima scelta per la chat in italiano |
| Proposta iniziale | MiniCPM5-2B Q4_K_M | Seconda scelta compatta per confrontare le risposte |
| Mostra altri modelli | K2 Horizon 3.7B Q4_K_M | Opzione più capace, con un file da 3,16 GB e circa 5 miliardi di parametri totali |
| Mostra altri modelli | LFM3-1.7B Q8_0 | Confronto tra due quantizzazioni dello stesso modello |
| Mostra altri modelli | K2 Horizon 0.9B, Qwen3.5 2B, Granite 4.2 3B e Nemotron 3 Nano 4B, tutti in Q4_K_M | Ulteriori alternative del catalogo |

Il [catalogo JSON](scripts/config/school-text-models.json) contiene nomi dei file, dimensioni di download, URL fissati a una revisione e impronte SHA-256. Preferire pesi pubblicati dagli autori. Il catalogo corrente usa il GGUF di Unsloth per Qwen3.5 2B. Le dimensioni indicate riguardano il download. La RAM necessaria dipende anche dal backend e dalle impostazioni di esecuzione.

## Criteri di accettazione del primo percorso

Il launcher Windows, la preparazione iniziale e la scheda del browser mostrano il nome School AI Studio. All'avvio, il launcher aggiorna il frontend se la build installata contiene ancora il titolo precedente.

1. Avviando l'app su Windows, uno studente trova subito le due proposte iniziali e può aprire il resto del catalogo su richiesta.
2. Prima di scaricare vede autore, dimensione del download e una spiegazione breve della quantizzazione. Al completamento il file viene verificato tramite SHA-256 prima di risultare disponibile per il caricamento. Se download, verifica o caricamento falliscono, l'app mostra in quale fase si è verificato il problema e consente di riprovare.
3. Dopo la preparazione, con la rete disattivata, lo studente carica un modello installato sulla CPU, invia un prompt in italiano e riceve una risposta. In chat vede quale modello è attivo e la velocità di generazione.
4. Lo studente apre una nuova chat e ripete lo stesso prompt cambiando una sola scelta. Può leggere il modello attivo, le impostazioni usate e le misure mostrate dall'app.
5. Sul PC campione, a parità di prompt e impostazioni, la verifica tecnica registra per ogni modello iniziale l'esito del caricamento, il picco di RAM, il tempo al primo token e i token al secondo. Il benchmark esistente può aiutare la diagnosi. La prova in chat verifica il percorso effettivo dello studente.

## Stato e decisioni aperte

- Nella copia di lavoro sono presenti il catalogo scolastico e la configurazione iniziale di CPU e contesto. La verifica precedente del progetto ha riportato build riuscita e 38 test passati. MiniCPM5 ha risposto in italiano tramite le API dell'app a 19,3 token/s su un PC Intel da 32 GB.
- Il download completo di LFM3 è andato in timeout nella prova precedente. Restano da verificare la sua generazione, il percorso offline completo e le prestazioni sul PC AMD da 8 GB.
- Ordine di lavoro proposto. Prima validare entrambe le scelte iniziali sul PC campione, poi semplificare navigazione e impostazioni, infine completare le spiegazioni e verificare la ripetizione del confronto dalla chat.
- Restano da decidere l'eventuale accesso avanzato alle funzioni ereditate e quali modelli aggiuntivi risultano abbastanza pratici sul PC del laboratorio.

## Verifica automatizzata

Da `app/frontend`, `npm test` esegue i test unitari e di regressione Node, poi le prove Playwright. Per preparare un ambiente nuovo, eseguire `npm ci` e `npx playwright install chromium`. Con Chrome già installato, impostare `PLAYWRIGHT_CHROMIUM_CHANNEL=chrome` per usare quel browser.

Le prove nel browser coprono l'apertura del catalogo, le proposte iniziali e aggiuntive, il caricamento richiesto con il profilo CPU e la risposta della chat. Usano risposte API simulate. Avvio dei motori reali, integrità dei download e prestazioni richiedono le prove sul PC campione.
