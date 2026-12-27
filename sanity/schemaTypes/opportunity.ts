import { defineField, defineType } from "sanity";
import { NATIONALITIES } from "../../lib/nationalities";
import { AREA_LABEL, FUNDING_LABEL, LEVEL_LABEL } from "../../lib/types";

const toOptions = (labels: Record<string, string>) =>
  Object.entries(labels).map(([value, title]) => ({ title, value }));

const isMigracion = ({ document }: { document?: Record<string, unknown> }) => document?.category === "migracion";
const isNotBeca = ({ document }: { document?: Record<string, unknown> }) => document?.category !== "beca";
const isTrabajo = ({ document }: { document?: Record<string, unknown> }) => document?.category === "trabajo";

export const opportunity = defineType({
  name: "opportunity",
  title: "Oportunidad",
  type: "document",
  groups: [
    { name: "contenido", title: "Contenido", default: true },
    { name: "filtros", title: "Filtros" },
    { name: "plazos", title: "Plazos y estado" },
    { name: "detalle", title: "Ficha" },
    { name: "fuente", title: "Fuente y verificación" },
  ],
  fields: [
    defineField({
      name: "title",
      title: "Título",
      type: "string",
      group: "contenido",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "slug",
      title: "Slug (URL)",
      type: "slug",
      group: "contenido",
      description: "Ideal: país-programa-nivel-año, por ejemplo espana-beca-excelencia-maestria-2026.",
      options: { source: "title" },
      validation: (rule) =>
        rule.required().custom((value) =>
          !value?.current || /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value.current)
            ? true
            : "Solo minúsculas, números y guiones. Pulsa «Generar». El enlace oficial va en la pestaña «Fuente y verificación».",
        ),
    }),
    defineField({
      name: "category",
      title: "Categoría",
      type: "string",
      group: "contenido",
      options: {
        list: [
          { title: "Beca", value: "beca" },
          { title: "Trabajo", value: "trabajo" },
          { title: "Migración", value: "migracion" },
        ],
        layout: "radio",
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "country",
      title: "País",
      type: "reference",
      group: "contenido",
      to: [{ type: "country" }],
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "summary",
      title: "Resumen",
      description:
        "Hasta 1500 caracteres. Admite negrita, párrafos justificados y listas — pega el texto ya formateado y se conserva. En la tarjeta se recorta a unas líneas, pero el texto completo se muestra siempre en la página de detalle de la oportunidad.",
      type: "array",
      group: "contenido",
      of: [
        {
          type: "block",
          styles: [
            { title: "Normal", value: "normal" },
            { title: "Justificado", value: "justify" },
          ],
          lists: [
            { title: "Viñetas", value: "bullet" },
            { title: "Numerada", value: "number" },
          ],
          marks: {
            decorators: [{ title: "Negrita", value: "strong" }],
            annotations: [],
          },
        },
      ],
      validation: (rule) =>
        rule.required().custom((value) => {
          const blocks = (value ?? []) as { _type: string; children?: { text?: string }[] }[];
          const length = blocks
            .map((block) => (block._type === "block" ? (block.children ?? []).map((c) => c.text ?? "").join("") : ""))
            .join("\n").length;
          return length <= 1500 ? true : "Máximo 1500 caracteres.";
        }),
    }),
    defineField({
      name: "level",
      title: "Nivel",
      description: "Por ejemplo: Pregrado, Maestría, Doctorado, o el perfil de experiencia que pide un empleo.",
      type: "string",
      group: "contenido",
      hidden: isMigracion,
    }),
    defineField({
      name: "fundingNote",
      title: "Qué cubre",
      description: "Por ejemplo: \"Matrícula + manutención\", \"Patrocina visa\", \"100% remoto\".",
      type: "string",
      group: "contenido",
      hidden: isMigracion,
    }),
    defineField({
      name: "applicationUrl",
      title: "Enlace para solicitar",
      description:
        "La página oficial donde se postula (o, en guías de migración, la fuente oficial). Si se deja vacío, la tarjeta no muestra botón.",
      type: "url",
      group: "contenido",
      validation: (rule) => rule.uri({ scheme: ["http", "https"] }),
    }),
    defineField({
      name: "visaSponsorship",
      title: "Patrocina visa de trabajo",
      type: "boolean",
      group: "contenido",
      initialValue: false,
      hidden: ({ document }) => !isTrabajo({ document }),
    }),
    defineField({
      name: "remote",
      title: "Puesto 100% remoto",
      type: "boolean",
      group: "contenido",
      initialValue: false,
      hidden: ({ document }) => !isTrabajo({ document }),
    }),
    defineField({
      name: "route",
      title: "Ruta migratoria",
      description: "Cómo se agrupa esta guía en la página de Migración.",
      type: "string",
      group: "contenido",
      options: {
        list: [
          { title: "De estudio a residencia", value: "estudio-residencia" },
          { title: "De trabajo a residencia", value: "trabajo-residencia" },
          { title: "Por rentas pasivas o inversión", value: "rentas-pasivas" },
          { title: "Reunificación familiar", value: "reunificacion-familiar" },
        ],
      },
      hidden: ({ document }) => !isMigracion({ document }),
      validation: (rule) => rule.custom((value, context) => {
        const doc = context.document as Record<string, unknown> | undefined;
        if (doc?.category === "migracion" && !value) return "Obligatorio para guías de migración.";
        return true;
      }),
    }),
    defineField({
      name: "openingDate",
      title: "Fecha de apertura",
      description: "Mientras no llegue, la convocatoria aparece como «Próxima».",
      type: "date",
      group: "plazos",
      hidden: isMigracion,
    }),
    defineField({
      name: "closingDate",
      title: "Fecha de cierre",
      description: "El sitio calcula el estado solo: abierta, cierra pronto o cerrada.",
      type: "date",
      group: "plazos",
      hidden: isMigracion,
      validation: (rule) => rule.custom((value, context) => {
        const doc = context.document as Record<string, unknown> | undefined;
        if (doc?.category === "migracion" || value || doc?.manualStatus || doc?.deadlineNote) return true;
        return "Indica la fecha de cierre o, si no hay una única fecha, el estado o la nota sobre el plazo.";
      }),
    }),
    defineField({
      name: "manualStatus",
      title: "Estado (solo si no hay fechas)",
      description: "Las fechas de arriba siempre mandan sobre este campo.",
      type: "string",
      group: "plazos",
      options: {
        list: [
          { title: "Abierta", value: "abierta" },
          { title: "Próxima", value: "proxima" },
          { title: "Cerrada", value: "cerrada" },
        ],
        layout: "radio",
      },
      hidden: isMigracion,
    }),
    defineField({
      name: "deadlineNote",
      title: "Nota sobre el plazo",
      description: "Por ejemplo: «Cada universidad fija su propia fecha límite».",
      type: "text",
      rows: 2,
      group: "plazos",
      hidden: isMigracion,
    }),
    defineField({
      name: "lastReviewed",
      title: "Última revisión editorial",
      description: "Las guías de migración no caducan — se marcan como revisadas periódicamente en su lugar.",
      type: "date",
      group: "contenido",
      hidden: ({ document }) => !isMigracion({ document }),
    }),
    defineField({
      name: "levels",
      title: "Niveles académicos",
      type: "array",
      group: "filtros",
      of: [{ type: "string" }],
      options: { list: toOptions(LEVEL_LABEL) },
      hidden: isNotBeca,
    }),
    defineField({
      name: "areas",
      title: "Áreas de estudio",
      type: "array",
      group: "filtros",
      of: [{ type: "string" }],
      options: { list: toOptions(AREA_LABEL) },
      hidden: isNotBeca,
    }),
    defineField({
      name: "funding",
      title: "Financiación",
      description: "Completa: cubre matrícula y manutención. Parcial: solo una parte.",
      type: "string",
      group: "filtros",
      options: { list: toOptions(FUNDING_LABEL), layout: "radio" },
      hidden: isNotBeca,
    }),
    defineField({
      name: "openToLatam",
      title: "Abierta a toda Latinoamérica",
      type: "boolean",
      group: "filtros",
      initialValue: false,
      hidden: isNotBeca,
    }),
    defineField({
      name: "nationalities",
      title: "Nacionalidades que pueden postular",
      description: "Si se deja vacío, la beca aparece como «por confirmar» al filtrar por nacionalidad.",
      type: "array",
      group: "filtros",
      of: [{ type: "string" }],
      options: { list: NATIONALITIES.map((n) => ({ title: n.name, value: n.code })) },
      hidden: ({ document }) => isNotBeca({ document }) || document?.openToLatam === true,
    }),
    defineField({
      name: "benefits",
      title: "Qué cubre, punto por punto",
      type: "array",
      group: "detalle",
      of: [{ type: "string" }],
      hidden: isMigracion,
    }),
    defineField({
      name: "requirements",
      title: "Requisitos",
      type: "array",
      group: "detalle",
      of: [{ type: "string" }],
    }),
    defineField({
      name: "documents",
      title: "Documentos",
      type: "array",
      group: "detalle",
      of: [{ type: "string" }],
    }),
    defineField({
      name: "officialUrl",
      title: "Enlace a la fuente oficial",
      description: "La página donde el organismo publica la convocatoria.",
      type: "url",
      group: "fuente",
      validation: (rule) => rule.uri({ scheme: ["http", "https"] }),
    }),
    defineField({
      name: "lastVerified",
      title: "Última verificación",
      description: "Actualízala cada vez que compruebes los datos en la fuente oficial. Se muestra en la ficha.",
      type: "date",
      group: "fuente",
      hidden: isMigracion,
    }),
    defineField({
      name: "sourceName",
      title: "Fuente",
      description: "De dónde sale esta información (organismo oficial, universidad, guía propia…).",
      type: "string",
      group: "fuente",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "sourceTier",
      title: "Nivel de la fuente",
      description: "Solo para uso interno del equipo editorial — no se muestra tal cual en el sitio.",
      type: "string",
      group: "fuente",
      options: {
        list: [
          { title: "A — feed o API pública", value: "A" },
          { title: "B — revisada manualmente por el equipo", value: "B" },
          { title: "C — curación manual puntual", value: "C" },
        ],
      },
      initialValue: "B",
    }),
  ],
  preview: {
    select: { title: "title", category: "category", countryName: "country.name" },
    prepare({ title, category, countryName }) {
      return { title, subtitle: [category, countryName].filter(Boolean).join(" · ") };
    },
  },
});
