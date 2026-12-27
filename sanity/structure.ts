import type { StructureBuilder, StructureResolver } from "sanity/structure";
import { apiVersion } from "../lib/sanity/env";

/** Filtered views of the same documents, soonest deadline first. */
const opportunityList = (S: StructureBuilder, title: string, filter: string) =>
  S.listItem()
    .title(title)
    .id(title.toLowerCase().replace(/ /g, "-"))
    .child(
      S.documentList()
        .title(title)
        .schemaType("opportunity")
        .filter(filter)
        .apiVersion(apiVersion)
        .defaultOrdering([{ field: "closingDate", direction: "asc" }]),
    );

/** Pins "Ajustes del sitio" as a singleton so editors can't accidentally create a second one. */
export const structure: StructureResolver = (S) =>
  S.list()
    .title("Contenido")
    .items([
      opportunityList(S, "Becas", '_type == "opportunity" && category == "beca"'),
      opportunityList(
        S,
        "Becas por verificar",
        '_type == "opportunity" && category == "beca" && (!defined(lastVerified) || dateTime(lastVerified + "T00:00:00Z") < dateTime(now()) - 60*60*24*60) && (!defined(closingDate) || closingDate >= string::split(now(), "T")[0])',
      ),
      S.divider(),
      S.documentTypeListItem("opportunity").title("Todas las oportunidades"),
      S.documentTypeListItem("story").title("Historias"),
      S.documentTypeListItem("country").title("Países"),
      S.divider(),
      S.listItem()
        .title("Ajustes del sitio")
        .child(S.document().schemaType("siteSettings").documentId("siteSettings")),
    ]);
