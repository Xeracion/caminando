import type { Opportunity } from "../../types";
import { plainTextToBlocks } from "../../portable-text";
import { researchedGrants } from "./researched-grants";

const VERIFIED = "2026-12-27";

/** Shared by the calls whose official page doesn't publish a deadline. */
const UNCONFIRMED_DEADLINE =
  "La página oficial no publica una fecha de cierre. Confírmala con la institución antes de preparar tu solicitud.";

/**
 * Grants agreed with the Embassy of Ecuador in Spain, checked field by field
 * against each institution's own page. They serve two purposes (see
 * lib/data/opportunities.ts): fallback content while Sanity is unreachable,
 * and the source of the structured fields a CMS entry with the same slug
 * hasn't filled in yet. Whatever is typed in /studio always wins.
 *
 * Never add an entry, amount or date here without an official source.
 */
const embassyGrants: (Omit<Opportunity, "summary"> & { summary: string })[] = [
  {
    slug: "500-becas-umet-para-ecuatorianos-as-en-espana",
    category: "beca",
    countrySlug: "espana",
    title: "500 Becas UMET para ecuatorianos/as en España",
    summary: "La Universidad Metropolitana del Ecuador (UMET) ofrece 500 becas a la comunidad ecuatoriana residente en España para cursar pregrados, maestrías, un diplomado en inteligencia artificial o programas de reconocimiento de la experiencia profesional.",
    level: "Pregrado, Maestría, Diplomado y formación por experiencia profesional",
    levels: ["pregrado", "maestria", "curso"],
    areas: ["ingenieria", "sociales", "negocios", "artes", "derecho"],
    fundingNote: "Porcentaje de cobertura no especificado",
    closingDate: "2027-03-30",
    deadlineNote: UNCONFIRMED_DEADLINE,
    requirements: ["Ser parte de la comunidad ecuatoriana residente en España."],
    documents: [
      "Cédula o pasaporte ecuatoriano vigente.",
      "Documento de residencia vigente: DNI, NIE, tarjeta de residencia, certificado de empadronamiento o certificado consular.",
      "Hoja de vida actualizada.",
      "Carta de motivación.",
      "Declaración de compromiso con las actividades y obligaciones académicas.",
    ],
    applicationUrl: "https://umet.edu.ec/convocatoria-de-becas-convenio-espana-ecuador",
    officialUrl: "https://umet.edu.ec/convocatoria-de-becas-convenio-espana-ecuador",
    sourceName: "Universidad Metropolitana del Ecuador (UMET)",
    nationalities: ["EC"],
    sourceTier: "B",
    lastVerified: VERIFIED,
  },
  {
    slug: "beca-del-82-para-maestrias-virtuales-para-mujeres-ecuatorianas",
    category: "beca",
    countrySlug: "espana",
    title: "Beca del 82 % para Maestrías Virtuales para Mujeres Ecuatorianas",
    summary:
      "Formato Educativo Escuela de Negocios y la Embajada del Ecuador en España ofrecen 200 becas a mujeres ecuatorianas residentes en España para cursar maestrías en línea en áreas como administración, marketing, comercio exterior, energía o inteligencia artificial.",
    level: "Maestría",
    levels: ["maestria"],
    areas: ["negocios", "ingenieria"],
    funding: "parcial",
    fundingNote: "Hasta el 82 % del coste del programa",
    closingDate: "2027-03-30",
    deadlineNote: UNCONFIRMED_DEADLINE,
    benefits: ["Hasta el 82 % del coste del programa.", "Precio final aproximado para la estudiante: 700 €."],
    requirements: [
      "Ser mujer ecuatoriana residente en España.",
      "Tener una cuenta bancaria a su nombre.",
      "Contar con titulación superior o acreditar experiencia profesional relevante.",
    ],
    applicationUrl: "https://www.formatoedu.com/inscripciones-beca-ecuador-mujer/",
    officialUrl:
      "https://www.cancilleria.gob.ec/espana/2026/03/30/formato-educativo-y-la-embajada-del-ecuador-lanzaron-200-becas-para-ecuatorianas-en-espana/",
    nationalities: ["EC"],
    sourceName: "Embajada del Ecuador en España",
    sourceTier: "B",
    lastVerified: VERIFIED,
  },
  {
    slug: "1-000-becas-unemi-posgrados-para-ecuatorianos-as-en-espana",
    category: "beca",
    countrySlug: "espana",
    title: "1.000 Becas UNEMI Posgrados para ecuatorianos/as en España",
    summary: "El Plan 1.000 Becas de UNEMI Posgrados ofrece maestrías en comunicación, derecho, economía, educación, finanzas, marketing y tecnologías de la información a personas que residen en España.",
    level: "Maestría",
    levels: ["maestria"],
    areas: ["ingenieria", "sociales", "negocios", "derecho", "educacion"],
    fundingNote: "25 %, 50 % y hasta 100 % de la matrícula",
    closingDate: "2027-03-30",
    deadlineNote: UNCONFIRMED_DEADLINE,
    requirements: [
      "Título de tercer nivel registrado en la SENESCYT. Si es extranjero, apostillado o legalizado por vía consular.",
      "Que ese título sea afín a la maestría elegida.",
      "Residir en España. El formulario también admite Alemania, Italia y Portugal.",
    ],
    documents: [
      "Título de tercer nivel.",
      "Certificado de empadronamiento vigente o equivalente.",
      "Documento de identidad o pasaporte vigente.",
    ],
    applicationUrl: "https://posgrados.unemi.edu.ec/becas/spain",
    officialUrl: "https://posgrados.unemi.edu.ec/becas/spain",
    sourceName: "UNEMI Posgrados",
    nationalities: ["EC"],
    sourceTier: "B",
    lastVerified: VERIFIED,
  },
  {
    slug: "mas-de-2-000-becas-uees-para-ecuatorianos-as-en-espana",
    category: "beca",
    countrySlug: "espana",
    title: "Más de 2.000 becas UEES para ecuatorianos/as en España",
    summary: "La Universidad Espíritu Santo (UEES) ofrece más de 2.000 becas a ecuatorianos que residen en España para cursos de formación continua, carreras en línea y maestrías.",
    level: "Formación continua, Pregrado y Maestría",
    levels: ["curso", "pregrado", "maestria"],
    fundingNote: "Hasta el 80 %, según el programa",
    closingDate: "2027-03-30",
    deadlineNote: UNCONFIRMED_DEADLINE,
    requirements: ["Ser ecuatoriano o ecuatoriana y residir en España."],
    applicationUrl: "https://online.uees.edu.ec/espana/becas-embajada-ecuador-espana",
    officialUrl: "https://online.uees.edu.ec/espana/becas-embajada-ecuador-espana",
    sourceName: "Universidad Espíritu Santo (UEES)",
    nationalities: ["EC"],
    sourceTier: "B",
    lastVerified: VERIFIED,
  },
  {
    slug: "100-becas-next-ibs-para-ecuatorianos-as",
    category: "beca",
    countrySlug: "espana",
    title: "100 Becas Next IBS para ecuatorianos/as",
    summary: "Next International Business School y la Embajada del Ecuador en España ofrecen 100 becas para cualquiera de sus másteres, posgrados y programas de experto, en todas sus modalidades.",
    level: "Maestría, Posgrado y Formación de Experto",
    levels: ["maestria", "curso"],
    areas: ["negocios"],
    funding: "parcial",
    fundingNote: "Hasta el 50 % de la matrícula",
    closingDate: "2027-03-30",
    deadlineNote: UNCONFIRMED_DEADLINE,
    benefits: [
      "Hasta el 50 % de la matrícula.",
      "No incluye alojamiento, manutención ni billetes de avión.",
    ],
    requirements: ["Tener nacionalidad ecuatoriana."],
    applicationUrl: "https://www.nextibs.com/becas-international-business-school",
    officialUrl: "https://www.nextibs.com/becas-international-business-school",
    sourceName: "Next International Business School",
    nationalities: ["EC"],
    sourceTier: "B",
    lastVerified: VERIFIED,
  },
  {
    slug: "becas-de-la-embajada-del-ecuador-en-espana-universidad-nebrija",
    category: "beca",
    countrySlug: "espana",
    title: "Becas de la Embajada del Ecuador en España – Universidad Nebrija",
    summary: "Descuentos sobre la matrícula de grados y másteres de la Universidad Nebrija para ciudadanos ecuatorianos residentes en España, con plazas asignadas según la modalidad y la nota media.",
    level: "Pregrado y Maestría",
    levels: ["pregrado", "maestria"],
    funding: "parcial",
    fundingNote: "Entre el 10 % y el 50 % de la matrícula",
    deadlineNote: UNCONFIRMED_DEADLINE,
    benefits: [
      "Grado presencial: 10 % con nota media de 8, 15 % con 9 y 30 % con 9,5.",
      "Grado en línea: 20 % (30 plazas) o 50 % (50 plazas).",
      "Posgrado presencial: 20 % con nota media de 7,5 y 30 % con 8,5.",
    ],
    requirements: [
      "Tener nacionalidad ecuatoriana y residir en España.",
      "Alcanzar la nota media que pide cada tipo de estudio.",
    ],
    applicationUrl: "https://www.nebrija.com/becas/solicita-informacion-de-becas/",
    officialUrl: "https://www.nebrija.com/becas/becas-alumnos-internacionales/becas-de-la-embajada-del-ecuador-en-espana",
    sourceName: "Universidad Nebrija",
    nationalities: ["EC"],
    sourceTier: "B",
    lastVerified: VERIFIED,
  },
];

const migrationGuides: (Omit<Opportunity, "summary"> & { summary: string })[] = [
  {
    slug: "alemania-migracion-tarjeta-azul-ue",
    category: "migracion",
    countrySlug: "alemania",
    title: "Ruta: de oferta de trabajo a Tarjeta Azul de la UE",
    summary:
      "Guía paso a paso de cómo un profesional latinoamericano con oferta de empleo calificado puede tramitar la Tarjeta Azul y, con el tiempo, la residencia permanente.",
    lastReviewed: "2026-07-01",
    route: "trabajo-residencia",
    sourceName: "Guía editorial Caminando.lat",
    sourceTier: "B",
  },
  {
    slug: "canada-migracion-express-entry-desde-estudio",
    category: "migracion",
    countrySlug: "canada",
    title: "Ruta: de estudiante internacional a residencia permanente",
    summary:
      "Cómo encadenar un permiso de estudios, un permiso de trabajo postgraduación y el sistema Express Entry para llegar a la residencia permanente en Canadá.",
    lastReviewed: "2026-06-15",
    route: "estudio-residencia",
    sourceName: "Guía editorial Caminando.lat",
    sourceTier: "B",
  },
  {
    slug: "portugal-migracion-visado-d7-rentas-pasivas",
    category: "migracion",
    countrySlug: "portugal",
    title: "Ruta: visado D7 para quienes viven de rentas o ahorros",
    summary:
      "Qué se necesita demostrar en ingresos pasivos o ahorro para solicitar el visado D7 y mudarse a Portugal sin depender de un empleador.",
    lastReviewed: "2026-05-20",
    route: "rentas-pasivas",
    sourceName: "Guía editorial Caminando.lat",
    sourceTier: "B",
  },
  {
    slug: "espana-migracion-reagrupacion-familiar",
    category: "migracion",
    countrySlug: "espana",
    title: "Ruta: reagrupación familiar en España",
    summary:
      "Qué vínculo familiar califica, qué documentos pide consulado y cuánto suele tardar el proceso de reagrupación hacia España.",
    lastReviewed: "2026-04-10",
    route: "reunificacion-familiar",
    sourceName: "Guía editorial Caminando.lat",
    sourceTier: "B",
  },
];

export const seedOpportunities: Opportunity[] = [
  ...[...embassyGrants, ...migrationGuides].map((o) => ({ ...o, summary: plainTextToBlocks(o.summary) })),
  ...researchedGrants,
];
