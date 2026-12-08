# Lavorare su School AI Studio

## Ruoli e comunicazione

- Prima di procedere con ogni richiesta, rispondi in italiano, spiega che cosa hai capito e offri idee o suggerimenti pertinenti. Se Luca chiede un parere prima di autorizzare il lavoro, fermati alla proposta.
- Luca decide le priorità, il comportamento visibile dell'app e le scelte didattiche. L'agente si occupa di leggere e scrivere il codice, eseguire le verifiche, correggere i problemi e preparare una versione utilizzabile. Quando serve il contributo di Luca, descrivi l'azione o la decisione in termini del prodotto.
- Leggi [SPECS.md](SPECS.md) a ogni richiesta, prima di intervenire. Se la richiesta contrasta con le specifiche, spiega il conflitto e chiedi a Luca come procedere prima di applicare la modifica. Aggiorna le specifiche quando introduci una funzionalità o cambia una decisione di prodotto.
- A ogni richiesta controlla se una skill installata può migliorare il lavoro. Leggi e applica quelle pertinenti.

## Ciclo di lavoro

1. Traduci la richiesta in un risultato osservabile nell'app e in pochi criteri di verifica. Segnala subito le scelte che cambiano l'esperienza degli studenti o i requisiti del laboratorio.
2. Porta a termine le modifiche autorizzate. Prendi in autonomia le decisioni tecniche reversibili, riusa il codice della fork e completa il percorso dalla schermata al motore locale quando la richiesta li coinvolge entrambi.
3. Mantieni i sistemi di test unitari ed end-to-end. Per ogni modifica aggiungi o aggiorna i test che verificano il comportamento interessato. Per le modifiche solo documentali verifica i file e i collegamenti coinvolti.
4. Dopo ogni modifica esegui tutte le suite con `npm test` da `app/frontend` e, per modifiche al frontend, verifica anche `npm run build`. Se una prova fallisce, indaga, correggi la causa e riesegui tutte le suite.
5. A verifiche superate, controlla il diff e l'indice, crea un commit delle modifiche pertinenti e fai push sul remoto configurato. Questa autorizzazione è permanente per il normale flusso di lavoro. Preserva le modifiche estranee alla richiesta e verifica che il remoto abbia ricevuto il commit.
6. Aggiorna lo stato in `SPECS.md` quando una verifica chiude un punto aperto. Nel riepilogo indica cosa si può usare, quali prove hai eseguito e cosa resta da verificare. Per le misure di prestazione indica macchina, modello, quantizzazione, backend e contesto.

## Perimetro delle modifiche

- Considera i PC del laboratorio descritti in `SPECS.md` quando tocchi avvio, catalogo, chat o impostazioni del motore. Mantieni i testi rivolti agli studenti chiari e in italiano.
- Chiedi una decisione quando un intervento modifica il perimetro concordato o comporta un'azione irreversibile. La pubblicazione di una release resta una decisione separata.
