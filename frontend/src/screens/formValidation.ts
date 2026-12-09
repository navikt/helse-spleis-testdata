const isNumerical = (value?: string): boolean =>
  value !== undefined && !isNaN(Number(value));

const isInteger = (value?: string): boolean =>
  isNumerical(value) && Number(value) === Number.parseInt(value ?? "");

export const isNaturalNumber = (value?: string): boolean =>
  value !== undefined && value.match(/^\d+$/) !== null;

export const validateFødselsnummer = (value?: string): boolean | string =>
  !isNaturalNumber(value)
    ? "Fødselsnummeret må være et positivt heltall"
    : value?.length !== 11
      ? "Fødselsnummeret må bestå av 11 siffere"
      : true;

export const validateInntekt = (value: string): boolean | string =>
  isNumerical(value) || "Inntekten må være numerisk";

export const validateOptionalInntekt = (value: string): boolean | string => {
  if (value === "") return true;
  return isNumerical(value) || "Inntekten må være numerisk";
};

export const validateRefusjonsbeløp = (value?: string): boolean | string =>
  !value || isNumerical(value) || "Refusjonsbeløp må være numerisk";

export const validateOrganisasjonsnummer = (value: string): boolean | string =>
  !isNumerical(value)
    ? "Organisasjonsnummeret må være numerisk"
    : value?.length !== 9
      ? "Organisasjonsnummeret må bestå av 9 siffere"
      : true;

export const validateOptionalOrganisasjonsnummer = (
  value: string,
): boolean | string =>
  value === ""
    ? true
    : !isNumerical(value)
      ? "Organisasjonsnummeret må være numerisk"
      : value?.length !== 9
        ? "Organisasjonsnummeret må bestå av 9 siffere"
        : true;

export const validateSykdomsgrad = (value?: string): boolean | string =>
  !isInteger(value)
    ? "Sykdomsgraden må være et heltall"
    : Number.parseInt(value!) > 100
      ? "Sykdomsgrad må være 100 eller lavere"
      : Number.parseInt(value!) < 0
        ? "Sykdomsgrad må være 0 eller høyere"
        : true;

export const validateArbeidsgrad = (value?: string): boolean | string =>
  !value ||
  value.length === 0 ||
  (!isInteger(value)
    ? "Arbeidsgraden må være et heltall"
    : Number.parseInt(value) > 100
      ? "Arbeidsgrad må være 100 eller lavere"
      : Number.parseInt(value) < 0
        ? "Arbeidsgrad må være 0 eller høyere"
        : true);

export const validateGruppeId = (value?: string): boolean | string =>
  isInteger(value) || "Gruppe-ID må være et heltall";

export const validateVedtaksperiodeId = (value?: string): boolean | string =>
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(
    value?.trim() ?? "",
  ) || "Vedtaksperiode-ID må være en UUID";

export const validateOptionalSøknadId = (value?: string): boolean | string =>
  !value?.trim() ||
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(
    value.trim(),
  ) ||
  "Søknad-ID må være en UUID";

export const validatePeriodeInnenforSøknadsperioden = ({
  dato,
  fom,
  tom,
  sykdomFom,
  sykdomTom,
  feilmeldingUtenfor,
}: {
  dato?: string;
  fom?: string;
  tom?: string;
  sykdomFom?: string;
  sykdomTom?: string;
  feilmeldingUtenfor: string;
}): boolean | string => {
  if (fom && tom && fom > tom) {
    return "F.o.m. kan ikke være etter t.o.m.";
  }

  if (!dato || !sykdomFom || !sykdomTom) return true;
  return (dato >= sykdomFom && dato <= sykdomTom) || feilmeldingUtenfor;
};
