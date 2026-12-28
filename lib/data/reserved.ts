/**
 * Grants whose details only open for subscribers. The rule: fully funded, run by one institution
 * (the big general programmes stay open) and with time left to apply. An entry with a closing date
 * opens to everyone by itself 20 days before it; one without needs taking out by hand when its call is about to end.
 */
export const RESERVED_SLUGS = new Set([
  "abel-visiting-scholar",
  "anso-maestria-doctorado-china-2027",
  "beca-universidad-de-xiamen-2027",
  "becas-danesas-universidad-de-roskilde",
  "becas-universidad-de-calabria-2027-2028",
  "brunel-mujeres-stem-2027",
  "csc-universidad-de-hohai-2027",
  "eth-fellowships-posdoctorado",
  "kaust-pasantias-investigacion",
  "oist-research-internship-okinawa",
  "ssp-doctorado-kochi-2028",
  "wellington-doctorado",
]);
