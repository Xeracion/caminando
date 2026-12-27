import type { ReactNode } from "react";
import { PageHeader } from "@/components/page-header";
import { formatClosingDate } from "@/lib/dates";
import { LEGAL_OWNER, LEGAL_UPDATED } from "@/lib/legal";

/** Shared frame of /privacidad and /aviso-legal. */
export function LegalPage({ title, dek, children }: { title: string; dek: string; children: ReactNode }) {
  return (
    <main>
      <PageHeader title={title} dek={dek} />
      <div className="mx-auto max-w-page px-6 pb-24">
        <p className="text-ink-muted">Última actualización: {formatClosingDate(LEGAL_UPDATED)}</p>
        <div className="prose-story mt-8 max-w-2xl [&_li+li]:mt-2 [&_ul]:list-disc">{children}</div>
      </div>
    </main>
  );
}

export function OwnerDetails() {
  return (
    <ul>
      <li>Titular: {LEGAL_OWNER.name}</li>
      <li>NIF: {LEGAL_OWNER.taxId}</li>
      <li>Domicilio: {LEGAL_OWNER.address}</li>
      <li>
        Correo: <a href={`mailto:${LEGAL_OWNER.email}`}>{LEGAL_OWNER.email}</a>
      </li>
    </ul>
  );
}
