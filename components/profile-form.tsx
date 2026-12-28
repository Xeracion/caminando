import { AREA_OPTIONS, type Profile } from "@/lib/recommend";
import { NATIONALITIES } from "@/lib/nationalities";
import { AREA_LABEL, LEVEL_LABEL } from "@/lib/types";

function Field({
  name,
  label,
  empty,
  options,
  value,
  required = false,
}: {
  name: string;
  label: string;
  empty: string;
  options: [value: string, label: string][];
  value?: string;
  required?: boolean;
}) {
  return (
    <label className="relative block border-b border-line-strong px-5 pb-2.5 pt-3.5 has-[:focus-visible]:bg-surface-2 lg:border-b-0 lg:border-r lg:py-4">
      <span className="block text-sm text-ink-muted">{label}</span>
      <select
        name={name}
        defaultValue={value ?? ""}
        required={required}
        className="mt-0.5 w-full cursor-pointer appearance-none truncate bg-transparent pr-7 text-lg font-semibold outline-none"
      >
        <option value="">{empty}</option>
        {options.map(([v, l]) => (
          <option key={v} value={v}>
            {l}
          </option>
        ))}
      </select>
      <span aria-hidden="true" className="pointer-events-none absolute bottom-4 right-5 lg:bottom-5">
        ▾
      </span>
    </label>
  );
}

/** Three questions and one button. A plain form, so it works before JavaScript loads. */
export function ProfileForm({ profile }: { profile?: Profile }) {
  return (
    <form
      action="/mis-becas"
      className="border border-line-strong bg-paper text-ink lg:grid lg:grid-cols-[1fr_1fr_1.25fr_auto]"
    >
      <Field
        name="nacionalidad"
        label="Soy de"
        empty="Elige tu país"
        required
        value={profile?.nacionalidad}
        options={NATIONALITIES.map((n) => [n.code, n.name])}
      />
      <Field
        name="nivel"
        label="Quiero estudiar"
        empty="Un pregrado, una maestría…"
        required
        value={profile?.nivel}
        options={Object.entries(LEVEL_LABEL)}
      />
      <Field
        name="area"
        label="Me interesa"
        empty="Aún no lo sé"
        value={profile?.area}
        options={AREA_OPTIONS.map((a) => [a, AREA_LABEL[a]])}
      />
      <button
        type="submit"
        className="w-full cursor-pointer bg-sun px-9 py-5 text-lg font-bold text-navy-deep transition-colors hover:bg-sun-deep"
      >
        Dame mis becas
      </button>
    </form>
  );
}
