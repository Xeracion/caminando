import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { formatClosingDate } from "./dates";
import { getLifecycle } from "./lifecycle";
import { nationalityName } from "./nationalities";
import { CATEGORY_LABEL, FUNDING_LABEL, LEVEL_LABEL, type Country, type Opportunity } from "./types";

/** The picture WhatsApp, Instagram and the rest show when someone shares a link. */
export const shareSize = { width: 1200, height: 630 };
export const shareContentType = "image/png";

const NAVY = "#0f2a4a";
const PAPER = "#fbf9f4";
const SUN = "#f5b93d";
const MUTED = "#c3cad2";

/** One stop on the yellow route line. */
type Stop = { label?: string; value: string };

type ShareImage = {
  eyebrow?: string;
  title: string;
  dek?: string;
  /** At most three. */
  stops?: Stop[];
  /** Photo for the window, as a path inside /public. Defaults to the view from the plane. */
  photo?: string;
  photoPosition?: string;
};

const asset = (name: string) => readFile(join(process.cwd(), "assets/share", name));

const assets = Promise.all([
  asset("newsreader-500.ttf"),
  asset("hanken-500.ttf"),
  asset("hanken-700.ttf"),
  asset("inter-900.ttf"),
  asset("ventanilla.jpg"),
]);

function titleSize(length: number): number {
  if (length <= 34) return 84;
  if (length <= 52) return 70;
  if (length <= 90) return 56;
  return 48;
}

const STOP_X = [64, 470, 800];
const STOP_WIDTH = [382, 306, 336];

export async function renderShareImage({ eyebrow, title, dek, stops = [], photo, photoPosition = "center" }: ShareImage) {
  const [newsreader, hanken, hankenBold, inter, sky] = await assets;
  const picture = photo ? await readFile(join(process.cwd(), "public", photo)) : sky;
  const plain = stops.length === 0; // Nothing to write under the line, so it runs lower and leaves more room.
  const dots = plain ? [64] : STOP_X.slice(0, stops.length);

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", position: "relative", background: NAVY, color: PAPER, fontFamily: "Hanken" }}>
        <svg width="1200" height="630" viewBox="0 0 1200 630" style={{ position: "absolute", left: 0, top: 0 }}>
          <path d={plain ? "M0 552 L75 542" : "M0 487 L75 477"} stroke={SUN} strokeWidth="6" fill="none" />
          <path
            d={
              plain
                ? "M75 542 C 260 527, 400 553, 560 539 S 830 527, 940 484 S 1026 420, 1024 362"
                : "M75 477 C 260 462, 400 488, 560 474 S 830 462, 940 436 S 1026 400, 1024 362"
            }
            stroke={SUN}
            strokeWidth="7"
            strokeLinecap="round"
            strokeDasharray="0.1 19"
            fill="none"
          />
          {dots.map((x, i) => (
            <circle key={x} cx={x + 13} cy={plain ? 541 : [476, 478, 459][i]} r="13" fill={SUN} stroke={NAVY} strokeWidth="8" />
          ))}
        </svg>

        <div
          style={{
            position: "absolute",
            right: 64,
            top: 56,
            width: 224,
            height: 272,
            display: "flex",
            overflow: "hidden",
            borderRadius: "102px / 110px",
            boxShadow: "0 0 0 8px #28466a, 0 0 0 11px #0a1f38",
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text -- drawn into the PNG, never sent as HTML */}
          <img
            src={`data:image/jpeg;base64,${picture.toString("base64")}`}
            width={224}
            height={272}
            style={{ objectFit: "cover", objectPosition: photoPosition }}
          />
        </div>

        <div style={{ position: "absolute", left: 64, top: 50, display: "flex", fontFamily: "Inter", fontSize: 38, letterSpacing: "-0.025em" }}>
          Caminando<span style={{ color: SUN }}>.lat</span>
        </div>

        <div style={{ position: "absolute", left: 64, top: 118, width: 800, height: plain ? 390 : 326, display: "flex", flexDirection: "column", justifyContent: "center" }}>
          {eyebrow ? <div style={{ fontSize: 30, color: MUTED, marginBottom: 14, lineClamp: 1, display: "block" }}>{eyebrow}</div> : null}
          <div
            style={{
              display: "block",
              fontFamily: "Newsreader",
              fontSize: titleSize(title.length),
              lineHeight: 1,
              letterSpacing: "-0.022em",
              textWrap: "balance",
            }}
          >
            {/* U+2044 never ends a line, so "ecuatorianos/as" stays whole. Our newsreader-500.ttf draws it as a plain slash. */}
            {title.replace(/\/(?=\p{L})/gu, "\u2044")}
          </div>
          {dek ? <div style={{ display: "block", fontSize: 30, lineHeight: 1.3, color: MUTED, marginTop: 22, lineClamp: 2 }}>{dek}</div> : null}
        </div>

        {stops.map((stop, i) => (
          <div key={stop.value} style={{ position: "absolute", left: STOP_X[i], top: 508, width: STOP_WIDTH[i], display: "flex", flexDirection: "column" }}>
            {stop.label ? <div style={{ fontSize: 25, color: MUTED }}>{stop.label}</div> : null}
            <div style={{ display: "block", fontSize: 31, fontWeight: 700, lineHeight: 1.2, marginTop: 2, lineClamp: 1 }}>{stop.value}</div>
          </div>
        ))}
      </div>
    ),
    {
      ...shareSize,
      fonts: [
        { name: "Newsreader", data: newsreader, weight: 500 },
        { name: "Hanken", data: hanken, weight: 500 },
        { name: "Hanken", data: hankenBold, weight: 700 },
        { name: "Inter", data: inter, weight: 900 },
      ],
    },
  );
}

/** Always a calendar date, never "quedan 5 días": chats keep the picture as it was the day it was sent. */
function deadlineStop(o: Opportunity): Stop {
  const { status } = getLifecycle(o);
  switch (status) {
    case "cerrada":
      return { label: "Convocatoria", value: "Cerrada" };
    case "proxima":
      return o.openingDate ? { label: "Abre el", value: formatClosingDate(o.openingDate) } : { label: "Convocatoria", value: "Aún no abre" };
    case "consultar":
      return { label: "Fecha límite", value: "Consultar plazo" };
    default:
      return o.closingDate ? { label: "Cierra el", value: formatClosingDate(o.closingDate) } : { label: "Convocatoria", value: "Abierta" };
  }
}

function audience(o: Opportunity): string | undefined {
  if (o.openToLatam) return "Toda Latinoamérica";
  const names = o.nationalities?.map(nationalityName) ?? [];
  if (names.length === 0) return undefined;
  const joined = names.join(" y ");
  return names.length <= 2 && joined.length <= 20 ? joined : `${names.length} países de la región`;
}

/** Only what the entry states: a fact it leaves out is left out of the picture too. */
export function renderOpportunityImage(o: Opportunity, country?: Country) {
  const place = country ? country.name.charAt(0).toUpperCase() + country.name.slice(1) : undefined;
  const levels = o.levels?.map((l) => LEVEL_LABEL[l]).join(", ");
  const who = audience(o);
  const stops: Stop[] = [];
  if (o.category !== "migracion") stops.push(deadlineStop(o));
  if (o.funding) stops.push({ label: "Financiación", value: FUNDING_LABEL[o.funding] });
  if (who) stops.push({ label: "Para", value: who });

  return renderShareImage({
    eyebrow: [o.category === "beca" ? undefined : CATEGORY_LABEL[o.category], place, levels].filter(Boolean).join(" · "),
    title: o.title,
    stops,
  });
}
