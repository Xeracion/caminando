import type { ReactNode } from "react";

type Props = {
  eyebrow?: ReactNode;
  title: string;
  dek?: ReactNode;
};

/** The navy band that opens every page: Eyebrow > H1 > Dek. */
export function PageHeader({ eyebrow, title, dek }: Props) {
  return (
    <header className="on-navy mb-10 bg-navy text-paper sm:mb-12">
      <div className="mx-auto max-w-page px-6 pb-10 pt-8 sm:pb-14 sm:pt-12">
        {eyebrow ? <div className="text-paper/80">{eyebrow}</div> : null}
        <h1 className="mt-3 max-w-4xl text-[2.25rem] font-medium leading-[1.05] tracking-[-0.02em] sm:text-6xl">{title}</h1>
        {dek ? <div className="mt-5 max-w-2xl text-lg text-paper/85">{dek}</div> : null}
      </div>
    </header>
  );
}
