import { getAccessibleExternalLinkProps } from "@/lib/a11y";
import { SITE_URL } from "@/lib/site";

/** Opens WhatsApp with the grant's title and address ready to send; the link brings its own preview image. */
export function ShareLink({ slug, title, children, className = "" }: { slug: string; title: string; children: string; className?: string }) {
  const message = `${title}\n${SITE_URL}/oportunidades/${slug}`;
  return (
    <a
      href={`https://wa.me/?text=${encodeURIComponent(message)}`}
      {...getAccessibleExternalLinkProps(`${children} por WhatsApp: ${title} (se abre en una pestaña nueva)`)}
      className={`inline-flex items-center gap-1.5 font-semibold text-navy-light underline-offset-4 hover:underline ${className}`}
    >
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M3 21l1.7-5A9 9 0 1 1 8 19.3z" />
        <path d="M9 8.5c0 3.5 3 6.5 6.5 6.5l1-1.8-2.2-1.1-1 1c-1.2-.6-1.9-1.3-2.5-2.5l1-1L10.8 7.5z" fill="currentColor" stroke="none" />
      </svg>
      {children}
    </a>
  );
}
