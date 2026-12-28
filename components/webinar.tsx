import { NewsletterForm } from "./newsletter-form";
import { getNextWebinar } from "@/lib/data/webinar";
import { isNewsletterEnabled } from "@/lib/newsletter";

export function Webinar() {
  const webinar = getNextWebinar();
  if (!webinar || !isNewsletterEnabled) return null;
  return (
    <section className="border-y border-line-strong bg-surface-2">
      <div className="mx-auto grid max-w-page gap-x-16 gap-y-7 px-6 py-12 lg:grid-cols-2 lg:py-16">
        <div className="flex gap-6">
          <p className="shrink-0 self-start border-t-4 border-sun pt-3 leading-none">
            <span className="block font-display text-6xl font-medium sm:text-7xl">{webinar.day}</span>
            <span className="mt-2 block font-semibold">de {webinar.month}</span>
          </p>
          <div>
            <h2 className="text-3xl font-medium leading-tight sm:text-4xl">Webinar con {webinar.with}</h2>
            <p className="mt-3 text-lg text-ink-muted">Suscríbete y te escribo con la hora y el enlace para entrar.</p>
          </div>
        </div>
        <NewsletterForm className="" />
      </div>
    </section>
  );
}
