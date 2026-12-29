"use client";

import { useEffect, useRef, type CSSProperties } from "react";

/** Where people read their email, by the domain of the address. In Gmail, straight to Pam's message. */
const MAILBOXES: { name: string; domains: RegExp; url: string }[] = [
  { name: "Gmail", domains: /^(gmail|googlemail)\./, url: "https://mail.google.com/mail/u/0/#search/from%3Ahola%40caminando.lat+in%3Aanywhere" },
  { name: "Outlook", domains: /^(outlook|hotmail|live|msn)\./, url: "https://outlook.live.com/mail/0/" },
  { name: "Yahoo", domains: /^(yahoo|ymail)\./, url: "https://mail.yahoo.com/" },
  { name: "iCloud", domains: /^(icloud|me|mac)\.com$/, url: "https://www.icloud.com/mail" },
  { name: "Proton", domains: /^(proton|protonmail|pm)\./, url: "https://mail.proton.me/" },
];

const COLORS = ["var(--color-sun)", "var(--color-navy-light)", "var(--color-sun-deep)", "var(--color-surface-2)"];
/** Spread by fixed arithmetic, so every render draws the same pieces. */
const CONFETTI = Array.from({ length: 56 }, (_, i) => ({
  left: (i * 37) % 100,
  delay: ((i * 53) % 90) / 100,
  duration: 2.6 + ((i * 29) % 16) / 10,
  drift: ((i * 71) % 160) - 80,
  turn: 240 + ((i * 97) % 500),
  color: COLORS[i % COLORS.length],
}));
/** Opens when someone leaves an email: a party, and the way to the message they still have to confirm. */
export function SignupCelebration({ email, withGrants, onlyNew }: { email: string; withGrants: boolean; onlyNew: boolean }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const domain = email.split("@")[1]?.toLowerCase() ?? "";
  const mailbox = MAILBOXES.find((m) => m.domains.test(domain));

  useEffect(() => {
    const element = dialog.current;
    if (element && !element.open) element.showModal();
  }, []);

  const close = () => dialog.current?.close();

  return (
    <dialog
      ref={dialog}
      aria-labelledby="celebracion"
      // The panel fills the dialog, so a click on the dialog itself is a click outside.
      onClick={(event) => event.target === event.currentTarget && close()}
      className="m-auto w-[min(30rem,calc(100vw-2rem))] overflow-visible rounded-3xl bg-transparent text-ink backdrop:bg-navy-deep/75"
    >
      <div className="overflow-hidden rounded-3xl bg-paper text-center shadow-2xl">
        <h2 id="celebracion" className="text-balance bg-navy px-6 py-9 text-4xl font-medium leading-tight text-white sm:px-9">
          ¡Ya casi eres caminante!
        </h2>
        <div className="px-6 pb-7 pt-6 sm:px-9">
          <p className="text-lg">
            Te he escrito a <strong className="font-semibold [overflow-wrap:anywhere]">{email}</strong>. Abre el correo y confirma: es el último paso.
          </p>
          {mailbox ? (
            <a
              href={mailbox.url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 block rounded-xl bg-sun px-7 py-4 text-lg font-bold text-navy-deep hover:bg-sun-deep"
            >
              Abrir {mailbox.name} y confirmar
              <span className="sr-only"> (se abre en una pestaña nueva)</span>
            </a>
          ) : null}
          <p className="mt-4 text-ink-muted">Si no lo ves, mira en spam.{onlyNew ? " Si ya estabas en mi lista, no te llegará otro." : null}</p>
          <button
            type="button"
            onClick={() => {
              close();
              if (withGrants) document.getElementById("tus-becas")?.scrollIntoView();
            }}
            className={
              mailbox
                ? "mt-3 cursor-pointer py-1 font-semibold text-navy-light underline underline-offset-4"
                : "mt-5 w-full cursor-pointer rounded-xl bg-sun px-7 py-4 text-lg font-bold text-navy-deep hover:bg-sun-deep"
            }
          >
            {withGrants ? "Ver mis becas" : "Seguir en la web"}
          </button>
        </div>
      </div>
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 overflow-hidden">
        {CONFETTI.map((piece, i) => {
          const style = {
            left: `${piece.left}%`,
            color: piece.color,
            animationDelay: `${piece.delay}s`,
            animationDuration: `${piece.duration}s`,
            "--drift": `${piece.drift}px`,
            "--turn": `${piece.turn}deg`,
          } as CSSProperties;
          return <span key={i} className="celebration-piece absolute -top-10 h-3.5 w-2 rounded-[2px] bg-current" style={style} />;
        })}
      </div>
    </dialog>
  );
}
