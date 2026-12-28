export function ListSection({ title, items }: { title: string; items?: string[] }) {
  if (!items?.length) return null;
  return (
    <section className="mt-12">
      <h2 className="text-3xl font-medium">{title}</h2>
      <ul className="mt-4">
        {items.map((item) => (
          <li key={item} className="border-t border-line py-3.5 text-lg leading-relaxed">
            {item}
          </li>
        ))}
      </ul>
    </section>
  );
}
