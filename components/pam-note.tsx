import Link from "next/link";
import { EditorialPhoto } from "./editorial-photo";
import { getSiteSettings } from "@/lib/data/site-settings";

/** Pam's signed advice on a call. Renders nothing until she has written one. */
export async function PamNote({ note }: { note?: string }) {
  if (!note) return null;
  const settings = await getSiteSettings();
  return (
    <section className="mt-12 flex gap-5 border-y border-wine py-7">
      <EditorialPhoto
        src={settings.founderImageUrl}
        alt={settings.founderImageAlt ?? "Pam Guerrero"}
        sizes="5rem"
        className="aspect-[4/5] w-20 shrink-0 self-start"
      />
      <div>
        <h2 className="text-2xl font-medium text-wine">El consejo de Pam</h2>
        <p className="mt-2 whitespace-pre-line text-lg leading-relaxed">{note}</p>
        <Link href="/sobre-pam" className="mt-3 inline-block text-sm text-ink-muted underline underline-offset-4">
          Pam Guerrero, fundadora de Caminando.lat
        </Link>
      </div>
    </section>
  );
}
