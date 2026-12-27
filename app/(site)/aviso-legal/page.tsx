import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage, OwnerDetails } from "@/components/legal-page";
import { displayedOwner } from "@/lib/legal";

export const metadata: Metadata = {
  title: "Aviso legal",
  description: "Quién está detrás de Caminando.lat y en qué condiciones puedes usar su información.",
  alternates: { canonical: "/aviso-legal" },
};

export default function AvisoLegalPage() {
  return (
    <LegalPage title="Aviso legal" dek="Quién está detrás de Caminando.lat y en qué condiciones puedes usar su información.">
      <h2>Titular de la web</h2>
      <OwnerDetails />

      <h2>Qué es Caminando.lat</h2>
      <p>
        Caminando.lat reúne información sobre becas, trabajo y migración para latinoamericanos. Consultarla es gratis y
        no exige registrarse.
      </p>
      <p>
        No concedemos becas ni empleos, no tramitamos solicitudes ni visados y no representamos a las entidades que
        aparecen en las fichas, salvo que se indique lo contrario. Cada convocatoria pertenece a la entidad que la
        publica.
      </p>

      <h2>Exactitud de la información</h2>
      <p>
        Cada ficha enlaza la fuente de la que salen los datos. Procuramos mantenerlos al día, pero una entidad puede
        cambiar fechas, requisitos o importes sin avisar. Antes de postular, comprueba siempre la convocatoria oficial:
        es la única que vale. Si encuentras un error, <Link href="/contacto">avísanos</Link>.
      </p>
      <p>
        Las guías y los contenidos sobre migración son orientativos. No sustituyen el consejo de un abogado ni la
        información del consulado que corresponda.
      </p>

      <h2>Responsabilidad</h2>
      <p>
        No respondemos de las decisiones que tomen las entidades convocantes, ni del contenido o la disponibilidad de las
        webs ajenas que enlazamos. Tampoco podemos garantizar que esta web funcione sin interrupciones. Nada de esto
        limita la responsabilidad que la ley no permite excluir.
      </p>

      <h2>Uso de los contenidos</h2>
      <p>
        Los textos propios, el diseño y la marca Caminando.lat pertenecen a su titular. Puedes enlazar cualquier página y
        citar fragmentos si mencionas la fuente. Para reproducir contenidos completos o usarlos con fines comerciales,
        pide permiso en <a href={`mailto:${displayedOwner.email}`}>{displayedOwner.email}</a>. Los nombres, logotipos y
        fotografías de terceros pertenecen a sus dueños.
      </p>

      <h2>Datos personales</h2>
      <p>
        La <Link href="/privacidad">política de privacidad</Link> explica qué datos se tratan y cómo ejercer tus derechos.
      </p>

      <h2>Ley aplicable</h2>
      <p>
        Este aviso se rige por la ley española. Si eres consumidor, conservas la protección y los tribunales que te
        reconozca la ley del país donde vives.
      </p>
    </LegalPage>
  );
}
