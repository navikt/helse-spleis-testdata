import { differenceInCalendarDays } from "date-fns";

export const ANTALL_LUKER = 24;

export const dagerTilJulaften = (idag: Date): number => {
  const år = idag.getFullYear();
  const julaftenIår = new Date(år, 11, 24);
  const dager = differenceInCalendarDays(julaftenIår, idag);
  return dager >= 0
    ? dager
    : differenceInCalendarDays(new Date(år + 1, 11, 24), idag);
};

export const kanÅpneLuke = (luke: number, idag: Date): boolean =>
  idag.getMonth() === 11 && luke <= idag.getDate();

export const nedtelling = (idag: Date): string => {
  const dager = dagerTilJulaften(idag);
  if (dager === 0) return "Det er julaften! God jul 🎅🎄";
  if (dager === 1) return "Bare 1 dag til julaften! 🎁";
  return `${dager} dager til julaften ⏳`;
};

export const LUKER: readonly { emoji: string; tekst: string }[] = [
  { emoji: "🕯️", tekst: "Første luke! Tenn et lys og en ny testperson." },
  {
    emoji: "🦌",
    tekst: "Rudolf har rød nese fordi han debugget i produksjon.",
  },
  {
    emoji: "🍪",
    tekst: "Pepperkaker er som sykmeldinger: best med riktig fom og tom.",
  },
  {
    emoji: "🧦",
    tekst:
      "Hva sa nissen til utvikleren? «Du har vært snill, men loggene dine lyver.»",
  },
  {
    emoji: "⛄",
    tekst:
      "Snømannen nektet å deploye. Han var redd for å smelte i produksjon.",
  },
  {
    emoji: "🔔",
    tekst: "Bjelleklang! Husk å sende inntektsmeldingen før jul.",
  },
  {
    emoji: "🌟",
    tekst:
      "Visste du at stjernen i toppen av treet er en tidlig form for health check?",
  },
  {
    emoji: "🎄",
    tekst: "Juletreet er bare en binærtre-implementasjon med pynt.",
  },
  {
    emoji: "🍬",
    tekst:
      "Dagens tips: Testdata er som julegodt. Lag mer enn du tror du trenger.",
  },
  {
    emoji: "🎅",
    tekst:
      "Nissen bruker også arbeidsgiverperioder. Han jobber bare én natt i året.",
  },
  {
    emoji: "🥣",
    tekst:
      "Den som får mandelen i grøten, får rettighetene til å merge på fredag.",
  },
  {
    emoji: "❄️",
    tekst:
      "Ingen snøfnugg er like. Det samme gjelder fødselsnumrene du lager her.",
  },
  {
    emoji: "🕯️",
    tekst: "Luciadagen! Lyset vinner alltid over mørk modus. Eller gjør det?",
  },
  {
    emoji: "🦉",
    tekst: "Hvorfor blander utviklere jul og halloween? Fordi OCT 31 = DEC 25.",
  },
  {
    emoji: "🎶",
    tekst:
      "Nå er det jul igjen, og nå er det jul igjen, og pipelinen er grønn igjen.",
  },
  {
    emoji: "📦",
    tekst: "Nissen pakker gaver med Docker. Alt kjører likt under alle trær.",
  },
  {
    emoji: "🧝",
    tekst:
      "Nissens verksted har null nedetid. De har nemlig et eget Nais-cluster på Nordpolen.",
  },
  { emoji: "🍊", tekst: "En klementin om dagen holder feilmeldingene borte." },
  {
    emoji: "🛷",
    tekst: "Prøv å trykke ↑ ↑ ↓ ↓ ← → ← → B A et sted i appen 🤫",
  },
  {
    emoji: "👀",
    tekst: "Hold øye med nedre venstre hjørne. Noen titter frem av og til.",
  },
  {
    emoji: "🌨️",
    tekst: "Vintersolverv! Herfra blir dagene lengre og testene raskere.",
  },
  {
    emoji: "🧁",
    tekst: "Bare to dager igjen! Har du husket gaven til produkteieren?",
  },
  {
    emoji: "🎁",
    tekst:
      "Lillejulaften! Én luke igjen. Har du vært snill mot vedtaksperiodene?",
  },
  {
    emoji: "🎄",
    tekst: "God jul! Takk for at du lager testdata med oss i år. 🎅❤️",
  },
];
