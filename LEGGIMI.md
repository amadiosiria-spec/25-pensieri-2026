# 25 pensieri da avere sempre con te

## Pubblicare il sito con GitHub Pages (gratis, senza programmare)
Meglio farlo da computer.

1. **Estrai lo ZIP**: doppio clic (su Windows: tasto destro → «Estrai tutto»). Apri la cartella `calendario`.
2. **Crea un account** su https://github.com (pulsante «Sign up») e conferma l'email.
   Il nome utente comparirà nel link del sito.
3. **Crea il progetto**: in alto a destra premi **+** → **New repository**.
   - *Repository name*: `25-pensieri`
   - Scegli **Public** (con il piano gratuito serve per usare Pages)
   - Premi **Create repository**.
4. **Carica i file**: nella pagina appena aperta clicca il link **uploading an existing file**.
   Apri la cartella `calendario`, **seleziona tutto quello che c'è dentro** (`index.html`, `style.css`,
   `app.js`, `dati.js`, `LEGGIMI.md` e la cartella `assets`) e trascinalo nella pagina.
   - Trascina il *contenuto*, non la cartella `calendario`: `index.html` deve comparire senza cartelle davanti.
   - Aspetta la fine del caricamento, poi premi **Commit changes**.
5. **Attiva il sito**: apri **Settings** (in alto nel repository) → nel menu a sinistra **Pages**.
   - *Source*: **Deploy from a branch**
   - *Branch*: **main**, cartella **/(root)** → **Save**.
6. **Aspetta qualche minuto** e ricarica la pagina Pages: comparirà l'indirizzo, di solito
   `https://TUO-NOME-UTENTE.github.io/25-pensieri/`
7. Aprilo dal telefono per controllare, poi condividilo.

### Se qualcosa non va
- **Errore 404**: attendi 10 minuti; controlla che `index.html` sia nella prima schermata del repository.
- **Pagina senza grafica o senza biscotti**: la cartella `assets` (con dentro `img` e `font`) non è stata
  caricata correttamente. Ripeti il passo 4 con **Add file → Upload files**.
- **Vedi ancora la versione vecchia** dopo una modifica: attendi qualche minuto e ricarica.

## Modificare
Su GitHub apri il file, premi la matita, modifica e premi **Commit changes**.

| Cosa | Dove |
|---|---|
| Anno, giorni dorati, citazioni | `dati.js` |
| Colori | `style.css`, sezione «Palette» |
| Posizione, dimensione e rotazione dei biscotti | `app.js`, `FILE` e `FORME` |

Mantieni virgolette e virgole come le trovi: se ne manca una, la pagina non si carica.

**Per riusarlo l'anno prossimo** cambia `const ANNO = 2026;` in `dati.js`.

## Come funziona
- Il biscotto N si apre il N dicembre alla mezzanotte locale del dispositivo.
  Dopo il 25 (anche da gennaio in poi) restano tutti apribili.
- Biscotti dorati: **3, 10, 13, 19, 24**. I giorni 1 e 25 hanno una veste speciale.
- Le aperture sono salvate in quel browser e su quel dispositivo. Non si trasferiscono altrove
  e si perdono cancellando i dati di navigazione; in modalità privata durano poco.
  Anche il browser interno di app come Instagram o WhatsApp ha una memoria separata.
- Nessun suono, nessun tracciamento, nessun servizio esterno.
- Limite di un sito statico gratuito: chi cambia la data del dispositivo, o legge il file `dati.js`
  (visibile anche nel repository pubblico), può sbirciare in anticipo. Nell'uso normale
  i giorni futuri sono bloccati e le citazioni non compaiono nella pagina.

I caratteri Cormorant Garamond e Jost sono distribuiti con licenza libera (vedi `assets/font`).
