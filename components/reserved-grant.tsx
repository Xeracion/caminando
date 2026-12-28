"use client";

import { useEffect, useEffectEvent, useState } from "react";
import { getAccessibleExternalLinkProps } from "@/lib/a11y";
import { useIsSubscriber } from "@/lib/subscription";
import type { ReservedDetails } from "@/lib/types";
import { ListSection } from "./list-section";
import { NewsletterForm } from "./newsletter-form";

/** Filler with the shape of the real sections, which are never sent to a reader who hasn't subscribed. */
const FILLER = [
  { title: "Qué cubre", lines: ["Aquí va todo lo que paga esta beca", "Se abre al confirmar la suscripción"] },
  { title: "Requisitos", lines: ["Aquí va lo que pide la institución", "Con el enlace a la página oficial", "Se abre al confirmar la suscripción"] },
];

/** Everything needed to apply for a reserved grant: the form for new readers, the details for subscribers. */
export function ReservedGrant({ slug }: { slug: string }) {
  const subscribed = useIsSubscriber();
  const [refused, setRefused] = useState(false);
  return (
    <div id="ventanilla" className="scroll-mt-24">
      {subscribed && !refused ? <Details slug={slug} onRefused={() => setRefused(true)} /> : <Invitation />}
    </div>
  );
}

function Invitation() {
  return (
    <>
      <section className="mt-10 bg-surface-2 p-6 sm:p-8">
        <h2 className="text-3xl font-medium">Esta es una beca de ventanilla</h2>
        <p className="mb-5 mt-3 text-lg">
          La reservo para mis caminantes, la gente de mi lista. Suscríbete gratis y, al confirmar tu correo, verás qué
          cubre, qué piden y el enlace oficial para solicitarla.
        </p>
        <NewsletterForm className="" />
        <p className="mt-4 text-sm text-ink-muted">¿Ya te suscribiste? Entra en este dispositivo con el enlace de cualquiera de mis correos.</p>
      </section>
      <div aria-hidden="true" className="select-none blur-[6px]">
        {FILLER.map((section) => (
          <ListSection key={section.title} title={section.title} items={section.lines} />
        ))}
      </div>
    </>
  );
}

function Details({ slug, onRefused }: { slug: string; onRefused: () => void }) {
  const [details, setDetails] = useState<ReservedDetails | "error" | null>(null);

  const refused = useEffectEvent(onRefused);

  useEffect(() => {
    fetch(`/api/ventanilla/${slug}`)
      .then(async (response) => {
        if (response.status === 401) refused();
        else setDetails(response.ok ? await response.json() : "error");
      })
      .catch(() => setDetails("error"));
  }, [slug]);

  if (details === "error") {
    return (
      <p role="alert" className="mt-10 text-lg">
        No he podido abrir los detalles. Recarga la página para intentarlo de nuevo.
      </p>
    );
  }
  if (!details) return <p className="mt-10 text-lg text-ink-muted">Abriendo la ventanilla…</p>;

  return (
    <>
      {details.fundingNote ? <p className="mt-6 text-xl leading-relaxed">Financiación: {details.fundingNote}.</p> : null}
      {details.pamNote ? (
        <section className="mt-12 border-y border-navy-light py-7">
          <h2 className="text-2xl font-medium">Mi consejo</h2>
          <p className="mt-2 whitespace-pre-line text-lg leading-relaxed">{details.pamNote}</p>
        </section>
      ) : null}
      <ListSection title="Qué cubre" items={details.benefits} />
      <ListSection title="Requisitos" items={details.requirements} />
      <ListSection title="Documentos" items={details.documents} />
      {details.applyUrl ? (
        <a
          href={details.applyUrl}
          data-official={slug}
          {...getAccessibleExternalLinkProps("Solicitar esta beca (se abre en una pestaña nueva)")}
          className="mt-10 inline-block bg-sun px-7 py-4 font-semibold text-navy-deep hover:bg-sun-deep"
        >
          Solicitar esta beca
        </a>
      ) : null}
      {details.officialUrl && details.officialUrl !== details.applyUrl ? (
        <p className="mt-4">
          Fuente:{" "}
          <a
            href={details.officialUrl}
            data-official={slug}
            {...getAccessibleExternalLinkProps(`${details.sourceName}, fuente oficial (se abre en una pestaña nueva)`)}
            className="text-navy-light underline underline-offset-4"
          >
            {details.sourceName}
          </a>
        </p>
      ) : null}
    </>
  );
}
