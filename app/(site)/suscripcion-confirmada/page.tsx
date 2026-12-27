import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/page-header";

export const metadata: Metadata = {
  title: "Suscripción confirmada",
  robots: { index: false },
};

/** Where Kit sends people after they click the link in the confirmation email. */
export default function SuscripcionConfirmadaPage() {
  return (
    <main>
      <PageHeader title="Tu suscripción está confirmada" dek="A partir de ahora recibirás la newsletter en tu correo." />
      <div className="mx-auto max-w-page px-6 pb-24">
        <p className="max-w-xl text-lg">Mientras llega la primera, puedes buscar becas para tu país y tu nivel de estudios.</p>
        <Link href="/becas" className="mt-8 inline-block bg-sun px-7 py-4 font-semibold text-navy-deep hover:bg-sun-deep">
          Buscar becas
        </Link>
      </div>
    </main>
  );
}
