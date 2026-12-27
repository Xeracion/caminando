type Props = {
  eyebrow: string;
  title: string;
  dek: string;
};

/**
 * The repeating page pattern from the IA doc: Eyebrow > H1 > Dek.
 * Used by every hub-level page so the hierarchy stays recognizable at scale.
 */
export function PageHeader({ eyebrow, title, dek }: Props) {
  return (
    <header className="pb-10 pt-14 sm:pb-12 sm:pt-20">
      <div className="mx-auto max-w-6xl px-6">
        <p className="text-sm text-ink-muted">{eyebrow}</p>
        <h1 className="mt-3 max-w-3xl text-[2.6rem] font-medium leading-[1.05] tracking-[-0.015em] text-wine sm:text-6xl">{title}</h1>
        <p className="mt-5 max-w-xl text-lg text-ink-muted">{dek}</p>
      </div>
    </header>
  );
}
