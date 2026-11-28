# <div style="display:flex;align-items:center"><img style="margin-right:16px;" src="https://raw.githubusercontent.com/navikt/helse-spleis-testdata/main/frontend/src/assets/logo.png" width="35" height="35">Spleis-testdata</div>

## Beskrivelse

Oppretter og manipulerer testdata for [spleis](https://www.github.com/navikt/helse-spleis). Appen kjører bare i dev, og har en frontend der utviklere og testere kan lage testpersoner og følge med på hva som skjer med dem.

## Hva appen gjør

- Lager sykmeldinger, søknader og arbeidsgiveropplysninger for en testperson og sender dem til Spleis.
- Kan styre hva medlemskapsvurderingen skal svare for testpersonen.
- Slår opp person, arbeidsforhold, organisasjoner og inntekter, slik at det er lettere å lage testdata som passer.
- Sletter testpersoner fra Spleis og appene rundt.
- Viser endringer i vedtaksperiodene til en testperson mens de skjer.
- Har testdata for forsikringer i en egen database, som sp-forsikring leser i dev.

## Integrasjoner

- **Sender** dokumenter, behov og sletting av personer på rapiden.
- **Mottar** endringer i vedtaksperioder, forespørsler til arbeidsgiver og bekreftelser på slettede personer fra rapiden.
- **Henter** personopplysninger fra Speed, arbeidsforhold fra Aa-registeret, organisasjoner fra Enhetsregisteret og inntekter fra Inntektskomponenten.

## Kjøre lokalt

### Frontend

Frontenden er skrevet i [React](https://reactjs.org) og bygges med [Vite](https://vitejs.dev), og startes fra `frontend`-mappen slik:

```shell script
# Installer avhengigheter i package.json:
pnpm install

# Bygg frontenden og start dev-server:
pnpm run start
```

Skal du teste frontenden sammen med backenden må du først bygge appen slik at de bundlede filene kan serves av backenden fra `public`-mappen:

```shell script
# Kjøres fra frontend/:
pnpm run build

# Evt watch mode dersom du ønsker å bygge mens du skriver kode:
pnpm run watch
```

Deretter starte backend (se nedenfor) og navigere til `localhost:8080`

```shell script
# Kjøre tester
pnpm run test
```

### Backend

Lokal app med mocket rapids-and-rivers og embedded postgres-db kan kjøres ved å starte main-funksjonen i `LocalApp.kt`. Serveren svarer på `0.0.0.0:8080` og server filer fra `public`-mappen hvis du har bygd frontend-appen på forhånd.

Husk at working directory må være satt til spleis-testdata-mappen, ellers finner ikke backenden ressursfilene.

## Henvendelser

Spørsmål knyttet til koden eller prosjektet kan stilles som issues her på GitHub.

Interne henvendelser kan sendes via Slack i kanalen [#sykepenger-værsågod](https://nav-it.slack.com/archives/C019637N90X).
