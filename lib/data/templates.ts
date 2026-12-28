/** Complete texts for subscribers, shown in /maleta. /recursos only shows how each one begins. */
export const TEMPLATES = [
  {
    id: "carta",
    title: "Carta de motivación",
    use: "Una estructura de cinco párrafos. Sustituye los corchetes y borra lo que no aplique.",
    preview: `Quiero trabajar en [problema concreto], que conozco por [experiencia directa].

En [lugar o proyecto] hice [acción]. El resultado fue [dato o cambio comprobable].`,
    text: `[Nombre del programa y de la beca]

Quiero trabajar en [problema concreto], que conozco por [experiencia directa].

En [lugar o proyecto] hice [acción]. El resultado fue [dato o cambio comprobable]. Ahí entendí que me falta [conocimiento o método].

Elijo este programa porque [asignatura, grupo o enfoque específico] me permite aprender justo eso. También me interesa [segundo motivo propio de esta universidad].

Al terminar, voy a [plan concreto, lugar y plazo]. Esto encaja con [objetivo que declara la beca] porque [relación].

Cumplo los requisitos de [título], [experiencia] e [idioma], y puedo empezar en [fecha].

[Nombre completo]`,
  },
  {
    id: "recomendacion",
    title: "Correo para pedir una carta de recomendación",
    use: "Envíalo con semanas de margen y adjunta tu currículum y las bases.",
    preview: `Asunto: Carta de recomendación para [beca], antes del [fecha]

Voy a postular a [beca] para estudiar [programa] en [universidad]. ¿Podría escribirme una carta de recomendación?`,
    text: `Asunto: Carta de recomendación para [beca], antes del [fecha]

Estimado/a [nombre]:

Voy a postular a [beca] para estudiar [programa] en [universidad]. ¿Podría escribirme una carta de recomendación?

Pienso en usted porque dirigió/evaluó [trabajo o asignatura], y la convocatoria valora [criterio].

Fecha límite: [fecha].
Cómo se envía: [plataforma, correo o carta firmada].
Idioma: [idioma].

Le adjunto mi currículum, las bases y un resumen de lo que hicimos juntos. Si no le es posible, le agradecería que me lo dijera para buscar otra opción a tiempo.

Muchas gracias,
[Nombre y teléfono]`,
  },
  {
    id: "documentos",
    title: "Lista de documentos",
    use: "Una por cada beca. Comprueba siempre las bases: no todas piden lo mismo.",
    preview: `Beca:
Fecha límite (y zona horaria):

[ ] Pasaporte vigente
[ ] Título (¿apostilla? ¿traducción jurada?)`,
    text: `Beca:
Fecha límite (y zona horaria):
Plazo interno de la universidad o entidad de mi país:

[ ] Pasaporte vigente
[ ] Título (¿apostilla? ¿traducción jurada?)
[ ] Expediente académico
[ ] Certificado de idioma (¿vigente en la fecha de cierre?)
[ ] Currículum en el formato pedido
[ ] Carta de motivación (extensión máxima: )
[ ] Recomendación 1 (pedida el: )
[ ] Recomendación 2 (pedida el: )
[ ] Prueba de experiencia laboral
[ ] Prueba de residencia
[ ] Comprobante de envío guardado`,
  },
];

/** Counted back from the closing date. General advice only: each call sets its own requirements. */
export const TWELVE_WEEKS = [
  { when: "Semanas 12 y 11", title: "Elige", text: "Lee las bases completas de tres o cuatro becas y quédate con aquellas en las que cumples todo lo obligatorio. Apunta también el plazo interno, si te presenta una universidad o una entidad de tu país." },
  { when: "Semanas 10 y 9", title: "Pide lo que depende de otros", text: "Títulos, expediente, apostillas, examen de idioma y cartas de recomendación. Son los trámites más lentos y los que no puedes acelerar." },
  { when: "Semanas 8 y 7", title: "Primer borrador de la carta", text: "Escríbelo sin corregir. Después comprueba que cada párrafo responde a una pregunta de quien evalúa." },
  { when: "Semanas 6 y 5", title: "Currículum y proyecto", text: "Adáptalos al formato que piden. Quita lo que no ayuda a esta beca, aunque te haya costado mucho conseguirlo." },
  { when: "Semana 4", title: "Que te lean", text: "Pide a dos personas que lean la carta: una de tu campo y otra que no lo conozca. Recuerda a quienes te recomiendan la fecha y cómo se envía." },
  { when: "Semana 3", title: "Traducciones y versión final", text: "Confirma si piden traducción jurada antes de pagarla. Cierra la carta y el currículum." },
  { when: "Semana 2", title: "Abre la solicitud", text: "Crea tu usuario en la plataforma y rellena todo menos el envío. Así descubres a tiempo los campos y formatos que no esperabas." },
  { when: "Semana 1", title: "Envía", text: "Hazlo unos días antes del cierre y guarda el comprobante. El último día las plataformas suelen saturarse." },
];

/** Each sentence of the letter, first vague and then concrete. The examples are invented, and the page says so. */
export const LETTER_NOTES = [
  {
    title: "El problema",
    weak: "Siempre me ha apasionado el medio ambiente.",
    strong: "En mi barrio el agua llega tres días por semana. Quiero aprender a planificar redes que no dejen fuera a las zonas altas.",
    why: "Un problema que conoces de cerca se recuerda. Una pasión la tiene cualquiera.",
  },
  {
    title: "Lo que ya hiciste",
    weak: "Soy una persona proactiva, responsable y con liderazgo.",
    strong: "Organicé con doce familias un registro diario de cortes. Con esos datos, el municipio cambió los turnos.",
    why: "Un hecho con resultado demuestra lo que tres adjetivos solo afirman.",
  },
  {
    title: "Por qué este programa",
    weak: "Su universidad es una de las más prestigiosas del mundo.",
    strong: "La asignatura de gestión de la demanda trabaja con ciudades de suministro intermitente, que es justo mi caso.",
    why: "Si puedes cambiar el nombre de la universidad y la frase sigue sirviendo, todavía es general.",
  },
  {
    title: "Qué harás después",
    weak: "Quiero volver y ayudar a mi país.",
    strong: "Al volver, llevaré el registro a los otros cuatro barrios altos junto con la empresa municipal de agua.",
    why: "Un plan con lugar y primeros pasos se puede creer.",
  },
];

export const FINAL_CHECK = [
  "El nombre de la beca y de la universidad es el correcto en todos los documentos.",
  "La carta respeta la extensión máxima.",
  "Cada archivo tiene el formato, el peso y el nombre que piden.",
  "Mi nombre aparece igual que en el pasaporte.",
  "Quienes me recomiendan han confirmado el envío.",
  "He comprobado la hora de cierre en la zona horaria de la convocatoria.",
  "He guardado el comprobante.",
];
