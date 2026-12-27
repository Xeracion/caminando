import type { Guide, PortableTextBlock } from "../../types";

type Line = { h: string } | { p: string } | { li: string };

function toBlocks(lines: Line[]): PortableTextBlock[] {
  return lines.map((line, i) => ({
    _type: "block",
    _key: `b${i}`,
    style: "h" in line ? "h2" : "normal",
    ...("li" in line ? { listItem: "bullet", level: 1 } : {}),
    markDefs: [],
    children: [
      { _type: "span", _key: `s${i}`, marks: [], text: "h" in line ? line.h : "p" in line ? line.p : line.li },
    ],
  }));
}

/** General advice only: no figures or claims that would need a source. Set reviewedByPam only when Pam has said so. */
export const guides: Guide[] = [
  {
    slug: "como-elegir-a-que-becas-postular",
    title: "Cómo elegir a qué becas postular",
    dek: "Un método para pasar de una lista interminable a tres o cuatro solicitudes bien hechas.",
    updated: "2026-12-27",
    body: toBlocks([
      { p: "Una solicitud seria exige semanas: cartas, traducciones, exámenes. Por eso conviene descartar pronto. Lee las bases con una sola pregunta en mente: ¿cumplo hoy todo lo obligatorio?" },
      { h: "Descarta por lo que no se negocia" },
      { li: "Nacionalidad y país de residencia. Algunas becas exigen vivir en tu país y otras, vivir ya en el de destino." },
      { li: "Título previo y fecha en que lo obtuviste." },
      { li: "Años de experiencia, y si cuentan solo los posteriores al grado." },
      { li: "Nivel de idioma y certificados aceptados." },
      { h: "Calcula lo que no cubre" },
      { p: "«Beca completa» no significa lo mismo en todas partes. Apunta matrícula, manutención, vuelos, seguro, visado y tasas, y marca qué paga la beca. Lo que quede sin marcar es tu presupuesto. Si es un crédito, pregunta qué parte se devuelve y en qué condiciones." },
      { h: "Averigua quién presenta la solicitud" },
      { p: "En unas becas postulas tú. En otras te nomina una entidad de tu país o te presenta la universidad, que suele cerrar su plazo interno mucho antes que el oficial. Es el detalle que más solicitudes deja fuera de tiempo." },
      { h: "Quédate con pocas" },
      { p: "Elige tres o cuatro: una muy competitiva, una o dos en las que encajes con claridad y una parcial que puedas completar. Ordénalas por fecha límite y trabaja hacia atrás." },
    ]),
  },
  {
    slug: "carta-de-motivacion-para-una-beca",
    title: "La carta de motivación: qué tiene que responder",
    dek: "Cuatro preguntas que busca quien la lee y los errores que la vuelven intercambiable.",
    updated: "2026-12-27",
    body: toBlocks([
      { p: "Quien evalúa ya tiene tu currículum. La carta sirve para lo que el currículum no dice: por qué este programa, por qué ahora y qué harás después." },
      { h: "Las cuatro preguntas" },
      { li: "¿Qué problema concreto quieres trabajar? Uno que conozcas de cerca convence más que uno enorme." },
      { li: "¿Qué has hecho ya al respecto? Un ejemplo con resultado vale más que cinco adjetivos." },
      { li: "¿Por qué este programa? Nombra asignaturas, grupos o métodos que no encontrarías igual en otro sitio." },
      { li: "¿Qué pasará cuando vuelvas o termines? Conecta tu plan con lo que la beca dice buscar." },
      { h: "Errores frecuentes" },
      { li: "Empezar por la infancia o por una cita célebre." },
      { li: "Enviar la misma carta a todas las becas. Si puedes cambiar el nombre del programa y sigue funcionando, es demasiado general." },
      { li: "Explicar cuánto necesitas la beca sin explicar qué harás con ella." },
      { li: "Pasarse de la extensión indicada en las bases." },
      { h: "Antes de enviarla" },
      { p: "Léela en voz alta y pide a alguien ajeno a tu campo que te diga, sin mirarla, qué quieres hacer y por qué. Si no puede, todavía no está." },
    ]),
  },
  {
    slug: "documentos-para-postular-a-una-beca",
    title: "Los documentos: en qué orden pedirlos",
    dek: "Empieza por lo que no depende de ti. Un orden de trabajo para llegar a tiempo.",
    updated: "2026-12-27",
    body: toBlocks([
      { p: "Los trámites más lentos son los que hacen otras personas. Pídelos primero, aunque todavía no hayas elegido la beca definitiva." },
      { h: "Primero, lo que depende de otros" },
      { li: "Pasaporte con vigencia suficiente para toda la estancia." },
      { li: "Títulos y expediente académico oficiales." },
      { li: "Apostilla o legalización, si las bases la piden. Comprueba qué exige el país de destino." },
      { li: "Examen de idioma: reserva fecha con margen para repetirlo." },
      { li: "Cartas de recomendación." },
      { h: "Después, lo que escribes tú" },
      { li: "Currículum en el formato que pidan." },
      { li: "Carta de motivación." },
      { li: "Plan de estudios o proyecto de investigación, si corresponde." },
      { h: "Cuidado con las traducciones" },
      { p: "Algunas convocatorias exigen traducción jurada y otras aceptan una simple. Confírmalo antes de pagar. Pregunta también si la apostilla debe traducirse." },
      { h: "La última semana" },
      { p: "Revisa el peso y el nombre de cada archivo, envía la solicitud unos días antes del cierre y guarda el comprobante. Las plataformas suelen saturarse el último día." },
    ]),
  },
  {
    slug: "como-reconocer-una-beca-falsa",
    title: "Cómo reconocer una beca falsa",
    dek: "Señales de alarma y una comprobación de cinco minutos antes de dar tus datos.",
    updated: "2026-12-27",
    body: toBlocks([
      { p: "Los fraudes copian nombres y logotipos de programas reales. El Gobierno suizo, por ejemplo, advierte en su página de becas de correos y mensajes que la suplantan, y recuerda que nunca hay que enviar dinero." },
      { h: "Señales de alarma" },
      { li: "Te piden un pago para «reservar» o «liberar» la beca." },
      { li: "Te la conceden sin haberla solicitado." },
      { li: "Solo hay contacto por mensajería y no existe una página institucional." },
      { li: "Te apuran para que envíes el pasaporte o datos bancarios." },
      { h: "Comprobación de cinco minutos" },
      { li: "Busca la convocatoria en la web de la institución, escribiendo tú la dirección." },
      { li: "Compara el dominio del correo con el de esa web." },
      { li: "Llama o escribe a la embajada o universidad con el contacto que figura en su página." },
      { p: "Algunas universidades cobran tasas de admisión legítimas. La diferencia es que aparecen en su web y se pagan en su plataforma, no a una persona." },
    ]),
  },
];
