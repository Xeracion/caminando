import { getOpportunity } from "@/lib/data/opportunities";
import { isValidDate } from "@/lib/dates";

const escapeText = (text: string) => text.replace(/([\\;,])/g, "\\$1").replace(/\r?\n/g, "\\n");
const compact = (isoDate: string) => isoDate.replaceAll("-", "");

/** Calendar lines may hold at most 75 bytes; longer ones continue after a line break and a space. */
function fold(line: string): string {
  let out = "";
  let bytes = 0;
  for (const char of line) {
    const size = Buffer.byteLength(char);
    if (bytes + size > 73) {
      out += "\r\n ";
      bytes = 1;
    }
    out += char;
    bytes += size;
  }
  return out;
}

/** The deadline as an all-day calendar event, with reminders 30 and 7 days before. */
export async function GET(_request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const o = await getOpportunity((await params).slug);
  if (!o || !o.closingDate || !isValidDate(o.closingDate)) return new Response("No encontrada", { status: 404 });

  const nextDay = new Date(`${o.closingDate}T00:00:00Z`);
  nextDay.setUTCDate(nextDay.getUTCDate() + 1);
  const url = `https://caminando.lat/oportunidades/${o.slug}`;
  const reminder = (days: number) => [
    "BEGIN:VALARM",
    "ACTION:DISPLAY",
    `DESCRIPTION:${escapeText(o.title)}`,
    `TRIGGER:-P${days}D`,
    "END:VALARM",
  ];

  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Caminando.lat//Becas//ES",
    "BEGIN:VEVENT",
    `UID:${o.slug}@caminando.lat`,
    `DTSTAMP:${new Date().toISOString().replace(/[-:]|\.\d{3}/g, "")}`,
    `DTSTART;VALUE=DATE:${compact(o.closingDate)}`,
    `DTEND;VALUE=DATE:${compact(nextDay.toISOString().slice(0, 10))}`,
    `SUMMARY:${escapeText(`Cierra: ${o.title}`)}`,
    `DESCRIPTION:${escapeText([o.deadlineNote, url].filter(Boolean).join("\n"))}`,
    `URL:${url}`,
    ...reminder(30),
    ...reminder(7),
    "END:VEVENT",
    "END:VCALENDAR",
  ];

  return new Response(lines.map(fold).join("\r\n") + "\r\n", {
    headers: {
      "Content-Type": "text/calendar; charset=utf-8",
      "Content-Disposition": `attachment; filename="${o.slug}.ics"`,
    },
  });
}
