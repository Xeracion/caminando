import type { Opportunity } from "../../types";
import { plainTextToBlocks } from "../../portable-text";

const IBEROAMERICA = "AR BO BR CL CO CR CU EC SV GT HN MX NI PA PY PE DO UY VE".split(" ");

/**
 * International calls written from each programme's own page. Unlike the
 * embassy grants, these aren't in Sanity yet, so lib/data/opportunities.ts
 * publishes them from here until an entry with the same slug exists there.
 *
 * lastVerified is the date of the official page that was read.
 */
const grants: (Omit<Opportunity, "summary"> & { summary: string })[] = [
  {
    slug: "turkiye-burslari",
    category: "beca",
    countrySlug: "turquia",
    title: "Türkiye Bursları, becas del Gobierno de Turquía",
    summary:
      "Programa del Gobierno de Turquía para estudiantes internacionales de cualquier país. Además de la financiación, asigna la plaza en una universidad turca.",
    level: "Pregrado, maestría y doctorado",
    levels: ["pregrado", "maestria", "doctorado"],
    funding: "completa",
    fundingNote: "Matrícula, ayuda económica, alojamiento y seguro médico",
    openToLatam: true,
    manualStatus: "proxima",
    deadlineNote:
      "El calendario oficial sitúa la solicitud general del 10 de enero al 20 de febrero, sin indicar el año. Confírmalo cuando abra.",
    benefits: ["Matrícula.", "Ayuda económica.", "Alojamiento.", "Seguro médico."],
    applicationUrl: "https://www.turkiyeburslari.gov.tr/",
    officialUrl: "https://www.turkiyeburslari.gov.tr/calendar",
    sourceName: "Türkiye Bursları",
    sourceTier: "B",
    lastVerified: "2026-12-27",
  },
  {
    slug: "erasmus-mundus-maestrias-conjuntas",
    category: "beca",
    countrySlug: "varios-paises",
    title: "Maestrías conjuntas Erasmus Mundus",
    summary:
      "Maestrías impartidas por consorcios de universidades de varios países, con becas financiadas por la Unión Europea y abiertas a estudiantes de todo el mundo.",
    level: "Maestría",
    levels: ["maestria"],
    areas: ["todas"],
    funding: "completa",
    fundingNote: "1.400 € al mes durante todo el programa",
    openToLatam: true,
    deadlineNote:
      "Cada consorcio selecciona a sus estudiantes y fija su propio plazo. Consulta la web de la maestría que te interese.",
    benefits: ["1.400 € al mes, destinados a viaje, visado, instalación y manutención."],
    requirements: [
      "Tener un primer título de educación superior o equivalente reconocido.",
      "Matricularse a tiempo completo.",
      "No haber recibido antes una beca Erasmus Mundus de este tipo.",
    ],
    officialUrl: "https://erasmus-plus.ec.europa.eu/programme-guide/part-b/key-action-2/erasmus-mundus",
    sourceName: "Comisión Europea, Erasmus+",
    sourceTier: "B",
    lastVerified: "2026-12-15",
  },
  {
    slug: "colfuturo-programa-credito-beca-2027",
    category: "beca",
    countrySlug: "varios-paises",
    title: "COLFUTURO, Programa Crédito Beca 2027",
    summary:
      "Crédito para que profesionales colombianos cursen posgrados en el exterior. Una parte se condona como beca al terminar los estudios y volver a Colombia.",
    level: "Maestría, doctorado y especialización en salud",
    levels: ["maestria", "doctorado"],
    funding: "parcial",
    fundingNote: "Crédito de hasta 50.000 USD, con parte condonable",
    nationalities: ["CO"],
    manualStatus: "proxima",
    deadlineNote:
      "La prensa colombiana anuncia apertura el 4 de enero y cierre el 4 de marzo. Confírmalo en la web de COLFUTURO.",
    benefits: [
      "Hasta 50.000 USD, desembolsables en un máximo de dos años.",
      "Condonación del 25 % del capital al obtener el título y residir 36 meses en Colombia, según el reglamento de 2026.",
      "Es un crédito: la parte no condonada se devuelve.",
    ],
    requirements: ["Ser profesional colombiano o colombiana."],
    officialUrl: "https://sites.colfuturo.org/links/Reglamento_2026/20260618reglamentopcb2026v3.pdf",
    sourceName: "COLFUTURO, reglamento 2026",
    sourceTier: "B",
    lastVerified: "2026-12-26",
  },
  {
    slug: "knight-hennessy-scholars-2027",
    category: "beca",
    countrySlug: "estados-unidos",
    title: "Knight-Hennessy Scholars, Universidad de Stanford",
    summary:
      "Beca para cursar cualquier posgrado a tiempo completo en Stanford. La solicitud a la beca se presenta en paralelo a la admisión en el programa elegido.",
    level: "Maestría y doctorado",
    levels: ["maestria", "doctorado"],
    areas: ["todas"],
    funding: "completa",
    fundingNote: "Matrícula hasta tres años, manutención y un viaje al año",
    openToLatam: true,
    closingDate: "2026-10-06",
    deadlineNote: "La convocatoria para la promoción de 2028 abre en verano de 2027.",
    benefits: [
      "Matrícula durante un máximo de tres años, según la duración del título.",
      "Estipendio para gastos de vida y académicos.",
      "Un viaje de ida y vuelta a Stanford al año.",
    ],
    requirements: [
      "Solicitar por separado, y ser admitido, en un posgrado a tiempo completo de Stanford.",
      "Para la promoción de 2027: título de grado obtenido en enero de 2020 o después.",
    ],
    applicationUrl: "https://knight-hennessy.stanford.edu/admission",
    officialUrl: "https://knight-hennessy.stanford.edu/admission/before-you-apply/dates-and-deadlines",
    sourceName: "Knight-Hennessy Scholars, Stanford",
    sourceTier: "B",
    lastVerified: "2026-12-27",
  },
  {
    slug: "fundacion-carolina-2026-2027",
    category: "beca",
    countrySlug: "espana",
    title: "Becas Fundación Carolina 2026-2027",
    summary:
      "Convocatoria con 736 becas para estudiar o investigar en España: posgrado, doctorado, estancias cortas posdoctorales, movilidad de profesorado y estudios institucionales.",
    level: "Maestría, doctorado e investigación",
    levels: ["maestria", "doctorado", "investigacion"],
    areas: ["todas"],
    nationalities: IBEROAMERICA,
    closingDate: "2026-04-09",
    deadlineNote: "Posgrado cerró el 2 de marzo; doctorado, estancias cortas y movilidad, el 9 de abril de 2026.",
    benefits: [
      "En doctorado: 1.200 € al mes antes de impuestos, matrícula, seguro médico y cuatro viajes de ida y vuelta.",
      "Las condiciones de las demás modalidades se publican en cada programa.",
    ],
    officialUrl: "https://www.fundacioncarolina.es/wp-content/uploads/2026/01/NDP-Convocatoria-Becas-26-27.pdf",
    applicationUrl: "https://www.fundacioncarolina.es/",
    sourceName: "Fundación Carolina",
    sourceTier: "B",
    lastVerified: "2026-12-27",
  },
  {
    slug: "fulbright-garcia-robles-posgrado-2027",
    category: "beca",
    countrySlug: "estados-unidos",
    title: "Fulbright-García Robles para posgrado en Estados Unidos",
    summary:
      "Beca de COMEXUS para que ciudadanos mexicanos cursen una maestría o un doctorado en Estados Unidos a partir de agosto de 2027.",
    level: "Maestría y doctorado",
    levels: ["maestria", "doctorado"],
    fundingNote: "Hasta 37.000 USD al año en maestría y 25.000 USD en doctorado",
    nationalities: ["MX"],
    closingDate: "2026-01-31",
    benefits: [
      "Hasta 37.000 USD al año en maestría o 25.000 USD al año en doctorado.",
      "Acompañamiento y cuotas de solicitud a cuatro o cinco universidades.",
      "Seguro médico Fulbright y trámite de la visa J-1.",
    ],
    requirements: [
      "Tener nacionalidad mexicana y no ser ciudadano ni residente de Estados Unidos.",
      "Promedio mínimo de 8 en el último grado obtenido.",
      "TOEFL iBT 80, IELTS Academic 6.5 o Duolingo 120.",
      "GRE.",
    ],
    documents: [
      "Tres cartas de recomendación en inglés.",
      "Historial académico oficial.",
      "Título, o compromiso de obtenerlo a más tardar en marzo de 2027.",
      "Ensayo personal, objetivos de estudio y currículum en inglés.",
    ],
    officialUrl:
      "https://comexus.org.mx/documentos/becas/ConvocatoriaPosgradoRegular_sitioweb_2026-08-06_H_22-32-12.pdf",
    sourceName: "COMEXUS",
    sourceTier: "B",
    lastVerified: "2026-12-27",
  },
  {
    slug: "daad-helmut-schmidt-2027",
    category: "beca",
    countrySlug: "alemania",
    title: "DAAD Helmut-Schmidt, Brandt School de Erfurt",
    summary:
      "Beca del DAAD para una maestría en políticas públicas en la Universidad de Erfurt, una de las que participan en el programa Helmut-Schmidt.",
    level: "Maestría",
    levels: ["maestria"],
    areas: ["sociales", "derecho"],
    funding: "completa",
    fundingNote: "Estipendio de manutención y exención de matrícula",
    manualStatus: "cerrada",
    deadlineNote: "El plazo para comenzar en 2027 ya terminó.",
    benefits: [
      "Estipendio para gastos de vida.",
      "Exención de la matrícula.",
      "Curso de alemán de cuatro meses en Alemania antes de empezar.",
    ],
    requirements: [
      "Proceder de un país de la lista del DAAD, que incluye países de América Latina.",
      "Título en ciencias sociales o políticas, derecho, economía o políticas públicas, con notas del tercio superior.",
      "Al menos un año de experiencia profesional relevante.",
      "Inglés: IELTS Academic 6.5 o equivalente.",
    ],
    documents: [
      "Formulario del DAAD y su lista de comprobación firmada a mano.",
      "Carta de motivación de dos páginas como máximo.",
      "Currículum en formato Europass.",
      "Títulos y expedientes certificados.",
      "Prueba de experiencia profesional y carta de referencia.",
      "Certificado de inglés y copia del pasaporte.",
    ],
    officialUrl: "https://www.uni-erfurt.de/en/brandtschool/studies/admissions/scholarships/helmut-schmidt-programme",
    sourceName: "Willy Brandt School, Universidad de Erfurt",
    sourceTier: "B",
    lastVerified: "2026-10-27",
  },
];

export const researchedGrants: Opportunity[] = grants.map((g) => ({ ...g, summary: plainTextToBlocks(g.summary) }));
