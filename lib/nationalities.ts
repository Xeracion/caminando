/** Latin American nationalities offered in the search. Values are ISO 3166-1 alpha-2 codes. */
export const NATIONALITIES: { code: string; name: string; plural: string }[] = [
  { code: "AR", name: "Argentina", plural: "argentinos" },
  { code: "BO", name: "Bolivia", plural: "bolivianos" },
  { code: "BR", name: "Brasil", plural: "brasileños" },
  { code: "CL", name: "Chile", plural: "chilenos" },
  { code: "CO", name: "Colombia", plural: "colombianos" },
  { code: "CR", name: "Costa Rica", plural: "costarricenses" },
  { code: "CU", name: "Cuba", plural: "cubanos" },
  { code: "EC", name: "Ecuador", plural: "ecuatorianos" },
  { code: "SV", name: "El Salvador", plural: "salvadoreños" },
  { code: "GT", name: "Guatemala", plural: "guatemaltecos" },
  { code: "HN", name: "Honduras", plural: "hondureños" },
  { code: "MX", name: "México", plural: "mexicanos" },
  { code: "NI", name: "Nicaragua", plural: "nicaragüenses" },
  { code: "PA", name: "Panamá", plural: "panameños" },
  { code: "PY", name: "Paraguay", plural: "paraguayos" },
  { code: "PE", name: "Perú", plural: "peruanos" },
  { code: "PR", name: "Puerto Rico", plural: "puertorriqueños" },
  { code: "DO", name: "República Dominicana", plural: "dominicanos" },
  { code: "UY", name: "Uruguay", plural: "uruguayos" },
  { code: "VE", name: "Venezuela", plural: "venezolanos" },
];

const NAME_BY_CODE = new Map(NATIONALITIES.map((n) => [n.code, n.name]));

export function nationalityName(code: string): string {
  return NAME_BY_CODE.get(code) ?? code;
}

export function nationalityPlural(code: string): string {
  return NATIONALITIES.find((n) => n.code === code)?.plural ?? "latinoamericanos";
}

/** Address of the "Becas para ecuatorianos" page of each nationality. */
export function nationalityPath(name: string): string {
  return `/becas/para/${nationalitySlug(name)}`;
}

export function nationalitySlug(name: string): string {
  return plain(name).replace(/ /g, "-");
}

/** Lower case and without accents, the way people type on a phone. */
const plain = (text: string) =>
  text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();

/** By code, or by name as someone would type it. */
export function findNationality(text: string) {
  return NATIONALITIES.find((n) => n.code === text || plain(n.name) === plain(text));
}

/** The countries that start with what has been typed, then those with another word that does ("s" → El Salvador). */
export function suggestNationalities(typed: string) {
  const start = plain(typed);
  const first = NATIONALITIES.filter((n) => plain(n.name).startsWith(start));
  const later = NATIONALITIES.filter((n) => !first.includes(n) && plain(n.name).includes(` ${start}`));
  return start ? [...first, ...later] : NATIONALITIES;
}
