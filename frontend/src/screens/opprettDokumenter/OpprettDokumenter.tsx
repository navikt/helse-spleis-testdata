import React, {useState} from "react";
import {FormProvider, useForm} from "react-hook-form";
import {HStack, VStack} from "@navikt/ds-react";

import {post} from "../../io/api";
import {useSubscribe} from "../../io/subscription";

import {DiverseCard, IKKE_SEND} from "./DiverseCard";
import {PersonCard} from "./PersonCard";
import {SøknadCard} from "./SøknadCard";
import {Ferieperioder} from "./Ferieperioder";
import { Utenlandsperioder } from "./Utenlandsperioder";
import {EndringRefusjon} from "./EndringRefusjon";
import {InntektsmeldingCard} from "./InntektsmeldingCard";
import {Arbeidsgiverperioder} from "./Arbeidsgiverperioder";
import {Forsikring} from "../forsikring/Forsikring";

import type {ArbeidsgiveropplysningerDTO, FellesDTO, PersonDTO, SykmeldingDTO, SøknadDTO,} from "../../io/api.d";
import {Egenmeldingsdager} from "./Egenmeldingsdager";
import {InntektFraNyttArbeidsforhold} from "./InntektFraNyttArbeidsforhold";
import {nanoid} from "nanoid";
import {useAddSystemMessage} from "../../state/useSystemMessages";
import {søknadIdFra, Tracelenke, traceUrlFra} from "../../components/Tracelenker";

type OpprettVedtaksperiodePayload = PersonDTO &
  FellesDTO & {
    sykmelding?: SykmeldingDTO;
    søknad?: SøknadDTO;
    medlemskapVerdi: string;
    medlemskapAarsaker: MedlemskapAarsakDTO[];
    forhåndsvurdering?: ForhåndsvurderingDTO;
  };

type ForhåndsvurderingDTO = {
  svar: string;
  aarsaker: MedlemskapAarsakDTO[];
};

type MedlemskapAarsakDTO = {
  regelId: string;
  forklaringPaaUavklart: string;
};

type ArbeidsgiverSvarerPayload = PersonDTO &
  FellesDTO & {
    arbeidsgiveropplysninger: ArbeidsgiveropplysningerDTO;
  };

const createOpprettVedtaksperiodePayload = (
  values: Record<string, any>,
): OpprettVedtaksperiodePayload => {
  const sykmelding = (): SykmeldingDTO => ({
    sykmeldingsgrad: values.sykmeldingsgrad,
  });

  const søknad = (): SøknadDTO => {
    return {
      sykmeldingsgrad: values.sykmeldingsgrad ?? values.søknad.sykmeldingsgrad,
      harAndreInntektskilder: values.søknad.harAndreInntektskilder ?? false,
      ferieperioder:
        values.søknad.ferieperioder?.map(
          (it: { fom: string; tom: string }) => ({ fom: it.fom, tom: it.tom }),
        ) ?? [],
      utenlandsperioder:
        values.søknad.utenlandsperioder?.map(
          (it: { fom: string; tom: string }) => ({ fom: it.fom, tom: it.tom }),
        ) ?? [],
      egenmeldingsdagerFraSykmelding: values.søknad.egenmeldingsdager,
      faktiskgrad: values.søknad.faktiskgrad || undefined,
      sendtNav: values.søknad.sendtNav || undefined,
      sendtArbeidsgiver: values.søknad.sendtArbeidsgiver || undefined,
      arbeidGjenopptatt: values.søknad.arbeidGjenopptatt || undefined,
      inntektFraNyttArbeidsforhold:
        values.søknad.inntektFraNyttArbeidsforhold || undefined,
      tidligereArbeidsgiverOrgnummer:
        values.søknad.tidligereArbeidsgiverOrgnummer || null,
      inntektFraSigrun: values.søknad.inntektFraSigrun || null,
      harBrukerOppgittForsikring:
        values.søknad.harBrukerOppgittForsikring || null,
      meldingTilNavDagerFraSykmelding:
        values.søknad.meldingTilNavDagerFraSykmeldingFom &&
        values.søknad.meldingTilNavDagerFraSykmeldingTom
          ? {
              fom: values.søknad.meldingTilNavDagerFraSykmeldingFom,
              tom: values.søknad.meldingTilNavDagerFraSykmeldingTom,
            }
          : null,
      korrigerer: values.søknad.korrigerer?.trim() || null,
    };
  };

  return {
    fnr: values.fnr,
    orgnummer: values.orgnummer || null,
    sykdomFom: values.sykdomFom,
    sykdomTom: values.sykdomTom,
    arbeidssituasjon:
      values.skalSendeSykmelding || values.skalSendeSøknad
        ? values.arbeidssituasjon
        : undefined,
    sykmelding: values.skalSendeSykmelding ? sykmelding() : undefined,
    søknad: values.skalSendeSøknad ? søknad() : undefined,
    medlemskapVerdi: values.medlemskapVerdi ?? "JA",
    medlemskapAarsaker:
      values.medlemskapVerdi && values.medlemskapVerdi !== "JA"
        ? (values.medlemskapAarsaker ?? [])
        : [],
    forhåndsvurdering:
      values.skalSendeSøknad && values.forhandsvurderingSvar !== IKKE_SEND
        ? {
            svar: values.forhandsvurderingSvar ?? "JA",
            aarsaker:
              values.forhandsvurderingSvar &&
              values.forhandsvurderingSvar !== "JA"
                ? (values.forhandsvurderingAarsaker ?? [])
                : [],
          }
        : undefined,
  };
};

const createArbeidsgiverSvarerPayload = (
  values: Record<string, any>,
  vedtaksperiodeId: string,
  organisasjonsnummer: string,
  forespurt: boolean,
  aarsakTilEndring: string,
): ArbeidsgiverSvarerPayload | undefined => {
  const arbeidsgiveropplysninger = (): ArbeidsgiveropplysningerDTO => ({
    inntekt: values.inntektsmelding.inntekt,
    refusjon: {
      opphørRefusjon: values.inntektsmelding.opphørRefusjon || null,
      refusjonsbeløp: values.inntektsmelding.refusjonsbeløp || null,
    },
    arbeidsgiverperiode:
      values.inntektsmelding.arbeidsgiverperiode?.map(
        (it: { fom: string; tom: string }) => ({ fom: it.fom, tom: it.tom }),
      ) ?? [],
    endringRefusjon:
      values.inntektsmelding.endringIRefusjon?.map(
        (it: { endringsdato: string; endringsbeløp: number }) => ({
          endringsdato: it.endringsdato,
          beløp: it.endringsbeløp as number,
        }),
      ) ?? [],
    begrunnelseForReduksjonEllerIkkeUtbetalt:
      values.inntektsmelding.begrunnelseForReduksjonEllerIkkeUtbetalt,
    harOpphørAvNaturalytelser:
      values.inntektsmelding.harOpphørAvNaturalytelser ?? false,
    vedtaksperiodeId: vedtaksperiodeId,
    forespurt: forespurt,
    arsakTilInnsending: aarsakTilEndring,
  });

  if (
    values.arbeidssituasjon !== "ARBEIDSTAKER" ||
    !values.skalSendeInntektsmelding
  )
    return undefined;

  return {
    fnr: values.fnr,
    orgnummer: organisasjonsnummer,
    sykdomFom: values.sykdomFom,
    sykdomTom: values.sykdomTom,
    arbeidssituasjon: values.arbeidssituasjon,
    arbeidsgiveropplysninger: arbeidsgiveropplysninger(),
  };
};

export const OpprettDokumenter = React.memo(() => {
  const form = useForm({
    defaultValues: {
      skalSendeSykmelding: true,
      skalSendeSøknad: true,
      skalSendeInntektsmelding: true,
      medlemskapVerdi: "JA",
      forhandsvurderingSvar: "JA",
    },
    shouldUnregister: true,
  });

  const [erArbeidstaker, setErArbeidstaker] = useState<boolean>(true);
  const [personIkkeFunnet, setPersonIkkeFunnet] = useState<boolean>(false);

  const skalSendeSøknad = form.watch("skalSendeSøknad");

  const [status, setStatus] = useState<number>();
  const [errorBody, setErrorBody] = useState<string>();
  const [isFetching, setIsFetching] = useState<boolean>(false);
  const [tracelenker, setTracelenker] = useState<Tracelenke[]>([]);
  const [sendtSøknadId, setSendtSøknadId] = useState<string>();

  const leggTilTracelenke = (tekst: string, body: unknown) => {
    const url = traceUrlFra(body);
    if (url) setTracelenker((lenker) => [...lenker, { tekst, url }]);
  };

  const [subscribe] = useSubscribe();
  const addMessage = useAddSystemMessage();

  const postOpprettVedtaksperiode = async (
    data: Record<string, any>,
  ): Promise<Response> => {
    return post(
      "/vedtaksperiode",
      createOpprettVedtaksperiodePayload(data),
    ).finally(() => setIsFetching(false));
  };

  const postArbeidsgiverSvarer = async (
    payload: ArbeidsgiverSvarerPayload,
  ): Promise<Response> => {
    return post("/vedtaksperiode", payload).finally(() => setIsFetching(false));
  };

  const sendKunArbeidsgiveropplysninger = async (
    data: Record<string, any>,
  ) => {
    const payload = createArbeidsgiverSvarerPayload(
      data,
      data.inntektsmelding.vedtaksperiodeId.trim(),
      data.orgnummer,
      true,
      data.inntektsmelding.arsakTilInnsending ?? "Ny",
    );
    if (payload == undefined) return;
    setTracelenker([]);
    setIsFetching(true);
    const response = await postArbeidsgiverSvarer(payload);
    const { status } = response;
    setStatus(status);
    const body = await response.text();
    setErrorBody(body);
    if (status < 400) {
      leggTilTracelenke("Arbeidsgiveropplysninger", body);
      addMessage({
        id: nanoid(),
        text: "🦇 Arbeidsgiveropplysninger er sendt.",
        timeToLiveMs: 4000,
      });
    }
  };

  const onSubmit = async (data: Record<string, any>) => {
    if (!data.skalSendeSykmelding && !data.skalSendeSøknad) {
      await sendKunArbeidsgiveropplysninger(data);
      return;
    }
    setTracelenker([]);
    setSendtSøknadId(undefined);
    setIsFetching(true);
    const response = await postOpprettVedtaksperiode(data);
    const { status } = response;
    setStatus(status);
    const errorBody = await response.text();
    setErrorBody(errorBody);

    if (status < 400) {
      leggTilTracelenke("Dokumenter", errorBody);
      setSendtSøknadId(søknadIdFra(errorBody));
      addMessage({
        id: nanoid(),
        text: "Dokumenter er sendt.",
        timeToLiveMs: 4000,
      });
      subscribe(
        data.fnr,
        async (vedtaksperiodeId: string, organisasjonsnummer: string) => {
          if (!organisasjonsnummer) {
            addMessage({
              id: nanoid(),
              text: "Mottok forespørsel uten organisasjonsnummer, kan ikke sende arbeidsgiveropplysninger.",
              dismissable: true,
              timeToLiveMs: 5000,
            });
            return;
          }
          // Når det er svar på forespørsel er det alltid forespurt true og årsakTilEndring er "Ny"
          const payload = createArbeidsgiverSvarerPayload(
            data,
            vedtaksperiodeId,
            organisasjonsnummer,
            true,
            "Ny",
          );
          if (payload == undefined) return;
          setIsFetching(true);
          const response = await postArbeidsgiverSvarer(payload);
          const { status } = response;
          setStatus(status);
          const errorBody = await response.text();
          setErrorBody(errorBody);
          if (status < 400) {
            leggTilTracelenke("Arbeidsgiveropplysninger", errorBody);
            addMessage({
              id: nanoid(),
              text: "Arbeidsgiveropplysninger er sendt.",
              timeToLiveMs: 4000,
            });
          }
        },
      );
    }
  };

  return (
    <FormProvider {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)}>
        <VStack gap="space-32" padding="space-32" align="start">
          <HStack gap="space-16" align="start">
            <PersonCard
              setErArbeidstaker={setErArbeidstaker}
              setPersonIkkeFunnet={setPersonIkkeFunnet}
              status={status}
              isFetching={isFetching}
              isPersonNotFound={personIkkeFunnet}
              errorBody={errorBody}
              tracelenker={tracelenker}
              sendtSøknadId={sendtSøknadId}
            />
            {skalSendeSøknad && <SøknadCard />}
            {erArbeidstaker && <InntektsmeldingCard />}
            <DiverseCard />
          </HStack>
          <Forsikring />
          {erArbeidstaker && (
            <>
              <Arbeidsgiverperioder />
              <EndringRefusjon />
            </>
          )}
          {skalSendeSøknad && <Ferieperioder />}
          {skalSendeSøknad && <Utenlandsperioder />}
          {skalSendeSøknad && <Egenmeldingsdager />}
          {skalSendeSøknad && <InntektFraNyttArbeidsforhold />}
        </VStack>
      </form>
    </FormProvider>
  );
});
