import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/page-header";
import { formatClosingDate } from "@/lib/dates";
import { displayedOwner, isLegalPublished, LEGAL_UPDATED, showsLegalDraft } from "@/lib/legal";

/** Shared frame of /privacidad and /aviso-legal. See lib/legal.ts for when they are public. */
export function LegalPage({ title, dek, children }: { title: string; dek: string; children: ReactNode }) {
  if (!isLegalPublished && !showsLegalDraft) notFound();

  return (
    <main>
      <PageHeader title={title} dek={dek} />
      <div className="mx-auto max-w-page px-6 pb-24">
        {showsLegalDraft ? (
          <p className="mb-8 max-w-2xl border-l-4 border-sun pl-4 font-semibold">
            Borrador sin publicar. Faltan los datos entre corchetes y la revisión de un profesional.
          </p>
        ) : null}
        <p className="text-ink-muted">Última actualización: {formatClosingDate(LEGAL_UPDATED)}</p>
        <div className="prose-story mt-8 max-w-2xl [&_li+li]:mt-2 [&_ul]:list-disc">{children}</div>
      </div>
    </main>
  );
}

export function OwnerDetails() {
  const { name, taxId, address, email } = displayedOwner;
  return (
    <ul>
      <li>Titular: {name}</li>
      {taxId ? <li>NIF: {taxId}</li> : null}
      {address ? <li>Domicilio: {address}</li> : null}
      <li>
        Correo: <a href={`mailto:${email}`}>{email}</a>
      </li>
    </ul>
  );
}
