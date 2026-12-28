import { NATIONALITIES } from "./nationalities";
import type { FundingType, StudyArea, StudyLevel } from "./types";

/**
 * One thing asked for in the search box. An entry meets it by mentioning one of
 * the words or, failing that, through what it states in the matching facet.
 */
export interface Criterion {
  words: string[];
  areas?: StudyArea[];
  levels?: StudyLevel[];
  funding?: FundingType;
  nationality?: string;
}

/** Lowercase, without accents or punctuation: "Psicología, online" → "psicologia online". */
export function normalizeText(text: string): string {
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

// "beca de maestría en Alemania" should search for "maestria" and "alemania".
const STOPWORDS = new Set(
  "a al con de del el en la las los para por un una y o beca becas busco carrera estudiar estudio estudios necesito quiero soy".split(" "),
);

/** Different ways of asking for the same thing, tried in order against the whole query. */
const SYNONYMS: [pattern: string, criterion: Criterion][] = [
  ["estados unidos|ee uu|e e u u|eeuu|usa|eua", { words: ["estados unidos"] }],
  ["reino unido|gran bretana|inglaterra|uk", { words: ["reino unido"] }],
  ["paises bajos|holanda", { words: ["holanda"] }],
  ["emiratos arabes|emiratos|dubai|eau", { words: ["emiratos"] }],
  ["online|on line|virtual|virtuales|a distancia|en linea", { words: ["online", "virtual", "a distancia", "en linea"] }],
  [
    "(?:beca |becas )?(?:todo pagado|todo incluido|completas?|cubre todo|full|100)",
    { words: ["beca completa", "becas completas"], funding: "completa" },
  ],
  ["posgrados?|postgrados?", { words: ["posgrado"], levels: ["maestria", "doctorado"] }],
  ["maestrias?|masters?|masteres|magister", { words: ["maestria", "master"], levels: ["maestria"] }],
  ["doctorados?|phd|ph d", { words: ["doctorado"], levels: ["doctorado"] }],
  ["pregrados?|grado|licenciaturas?", { words: ["pregrado", "licenciatura"], levels: ["pregrado"] }],
  ["idiomas?|lenguas?", { words: ["idioma", "lengua", "curso de ingles"] }],
  ["inteligencia artificial|ia", { words: ["inteligencia artificial"], areas: ["ingenieria"] }],
  ["ciencias? de datos|data science", { words: ["ciencia de datos", "data science"], areas: ["ingenieria", "ciencias"] }],
  ["relaciones internacionales", { words: ["relaciones internacionales"], areas: ["sociales", "derecho"] }],
  ["trabajo social", { words: ["trabajo social"], areas: ["sociales"] }],
  ["medio ambiente", { words: ["medio ambiente", "ambiental"], areas: ["ambiente"] }],
  ["leyes|abogacia", { words: ["derecho"], areas: ["derecho"] }],
];

/** How each field of study begins, and the areas it belongs to. */
const FIELDS: [stems: string, areas: StudyArea[]][] = [
  ["psicolog", ["salud", "sociales"]],
  ["medicin enfermer odontolog farmac nutricion fisioterap veterinari salud", ["salud"]],
  ["sociolog antropolog historia periodis comunicacion filosof linguistic literatura humanidades turismo", ["sociales"]],
  ["biolog bioquimic quimic fisica matematic geolog astronom estadistic", ["ciencias"]],
  ["ingenier informatic computacion sistemas software programacion robotic mecatronic electronic telecomunicac tecnolog", ["ingenieria"]],
  ["administracion negocio economi finanza contabil contadur marketing comercio logistic mba", ["negocios"]],
  ["derecho politic", ["derecho"]],
  ["arte diseno musica cine danza moda", ["artes"]],
  ["arquitect", ["artes", "ingenieria"]],
  ["educacion pedagog docen", ["educacion"]],
  ["ambient sostenib ecolog forestal agronom clima", ["ambiente"]],
];

const AREAS_BY_STEM = FIELDS.flatMap(([stems, areas]) => stems.split(" ").map((stem) => ({ stem, areas })));

/** "Colombia", "colombiano" and "colombianas" all ask for grants open to Colombians. */
const NATIONALITY_SYNONYMS = NATIONALITIES.map((n): [string, Criterion] => {
  const name = normalizeText(n.name);
  return [`${name}|${normalizeText(n.plural).replace(/[oe]s$/, "")}[a-z]*`, { words: [name], nationality: n.code }];
});

const PATTERNS = [...SYNONYMS, ...NATIONALITY_SYNONYMS].map(([pattern, criterion]) => ({
  regex: new RegExp(`(?<= )(?:${pattern})(?= )`),
  criterion,
}));

/** Whether the query names a field of study, which also finds grants for its whole area. */
export const asksForField = (query = "") => parseQuery(query).some((c) => c.areas);

export function parseQuery(query: string): Criterion[] {
  const criteria: Criterion[] = [];
  let rest = ` ${normalizeText(query)} `;
  for (const { regex, criterion } of PATTERNS) {
    if (!regex.test(rest)) continue;
    criteria.push(criterion);
    rest = rest.replace(regex, "");
  }
  for (const token of rest.split(" ")) {
    if (!token || STOPWORDS.has(token)) continue;
    const word = token.length > 4 ? token.replace(/s$/, "") : token;
    criteria.push({ words: [word], areas: AREAS_BY_STEM.find(({ stem }) => word.startsWith(stem))?.areas });
  }
  return criteria;
}
