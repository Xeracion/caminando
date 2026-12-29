import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage, OwnerDetails } from "@/components/legal-page";
import { LEGAL_OWNER } from "@/lib/legal";
import { isNewsletterEnabled } from "@/lib/newsletter";
import { isStatsEnabled } from "@/lib/stats/store";
import { sendsWelcomeEmail } from "@/lib/welcome-email";

export const metadata: Metadata = {
  title: "Política de privacidad",
  description: "Qué datos trata Caminando.lat, para qué los usa, quién los recibe y cómo ejercer tus derechos.",
  alternates: { canonical: "/privacidad" },
};

export default function PrivacidadPage() {
  // The newsletter is described only while the form is really there.
  const describesNewsletter = isNewsletterEnabled;
  // Appears only while visits are really counted.
  const describesStats = isStatsEnabled;

  return (
    <LegalPage
      title="Política de privacidad"
      dek="Puedes buscar y guardar becas sin crear una cuenta ni darnos tu nombre. Aquí explicamos qué datos se tratan y para qué."
    >
      <h2>Quién responde de tus datos</h2>
      <OwnerDetails />

      <h2>Qué datos se tratan</h2>

      <h3>Al visitar la web</h3>
      <p>
        La web está alojada en Vercel. Para mostrarte cada página, sus servidores reciben tu dirección IP, el tipo de
        navegador y la dirección de la página que pides. Si buscas becas por país y nivel de estudios, esa selección
        forma parte de la dirección de la página. Estos datos sirven para que la web funcione y para protegerla de
        abusos. No los usamos para averiguar quién eres.
      </p>
      <p>Base legal: nuestro interés legítimo en ofrecer una web que funcione y sea segura.</p>

      {describesStats ? (
        <>
          <h3>Al contar las visitas</h3>
          <p>
            Contamos cuántas veces se visita cada página, desde qué web o red social se llega, desde qué país y si es con
            móvil u ordenador. También sumamos los filtros que se eligen al buscar, las becas que se guardan y los clics
            hacia las webs oficiales. No registramos lo que escribes en el buscador.
          </p>
          <p>
            Solo guardamos totales por día, que no permiten saber qué hizo cada persona. Para obtenerlos, el servidor
            deduce el país a partir de la dirección IP y lee el dispositivo y la aplicación que indica tu navegador. Usa
            esos datos en el momento y no los guarda en las estadísticas. Los totales se conservan sin un plazo fijo, y solo
            los ve el equipo de Caminando.lat.
          </p>
          <p>
            Ese equipo consulta los totales en una página con contraseña. Si alguien intenta entrar en ella, guardamos
            durante diez minutos un código derivado de su dirección IP para frenar los accesos abusivos.
          </p>
          <p>Base legal: nuestro interés legítimo en saber qué contenidos son útiles y mejorar la web.</p>
        </>
      ) : null}

      <h3>Al guardar becas</h3>
      <p>
        Las becas que guardas se anotan en tu propio navegador, no en nuestros servidores. No podemos verlas. Se borran
        si las quitas de{" "}
        <Link href="/guardadas">tu lista</Link> o si eliminas los datos del sitio en tu navegador.
      </p>

      <h3>Al escribirnos</h3>
      <p>
        Si nos envías un correo, usamos tu dirección y lo que nos cuentes para responderte. Conservamos la conversación
        el tiempo necesario para atenderla y, después, solo si hace falta para responder de una obligación legal.
      </p>
      <p>Base legal: nuestro interés legítimo en atender a quien nos escribe.</p>

      {describesNewsletter ? (
        <>
          <h3>Al suscribirte al boletín</h3>
          <p>
            Te pido tu correo electrónico para enviarte becas, consejos y novedades de mis webinars, cursos y
            productos. No recibirás nada hasta que confirmes la suscripción desde el mensaje que te llega. Los envíos se
            hacen con Kit, que registra si abres los correos y qué enlaces pulsas; lo uso para saber qué contenidos
            resultan útiles. Al confirmar se te abren los detalles de las becas reservadas a suscriptores, y una cookie técnica
            lo recuerda en tu navegador durante un año.
          </p>
          <p>
            Si me pides que te envíe tus becas, guardo también tu nombre, tu país, el nivel y el área que elegiste y las
            becas que te propuse. Con eso te saludo por tu nombre y te envío las que encajan contigo. Si solo las miras en la
            web, no guardo nada de eso junto a tu nombre ni a tu correo. Tu navegador recuerda qué becas me pediste para
            llevarte de vuelta a ellas al confirmar; ese dato no sale de él.
          </p>
          <p>
            Base legal: tu consentimiento. Puedes retirarlo cuando quieras con el enlace de baja que lleva cada correo.
            Conservo tu dirección mientras sigas en la lista. Tras la baja guardo solo lo necesario para no volver a
            escribirte, salvo que me pidas borrarlo todo. No hay edad mínima, pero si tienes menos de 14 años necesitas el
            permiso de tu madre, padre o tutor. Si sé que falta ese permiso, borraré tus datos.
          </p>
        </>
      ) : null}

      <h2>Cookies</h2>
      <p>
        Caminando.lat no usa cookies de publicidad ni de seguimiento, y por eso no te muestra un aviso para aceptarlas.
        Solo utiliza el almacenamiento de tu navegador para recordar las becas que decides guardar y, hasta que cierras la pestaña, tu última búsqueda.
        {describesNewsletter ? " Si confirmas la suscripción, una cookie técnica lo recuerda; solo lleva una fecha de caducidad firmada, sin tu correo ni ningún identificador. Si me dejas tu correo para ver tus becas, otra recuerda durante un año que ya puedes verlas todas, también sin identificarte." : null}
        {describesStats
          ? " Las visitas se cuentan sin cookies. Quien administra la web usa otra cookie técnica, que mantiene abierta su sesión."
          : null}
      </p>

      <h2>Quién más recibe datos</h2>
      <p>No vendemos tus datos. Solo los tratan por nuestra cuenta los proveedores que hacen funcionar la web:</p>
      <ul>
        <li>
          Vercel Inc. (Estados Unidos), que aloja la web.{" "}
          <a href="https://vercel.com/legal/privacy-notice">Su política de privacidad</a>.
        </li>
        {describesStats ? (
          <li>
            Upstash, Inc. (Estados Unidos), que almacena los totales de visitas.{" "}
            <a href="https://upstash.com/trust/privacy">Su política de privacidad</a>.
          </li>
        ) : null}
        {describesNewsletter && sendsWelcomeEmail ? (
          <li>
            Resend (Plus Five Five, Inc., Estados Unidos), que envía el mensaje para confirmar tu correo.{" "}
            <a href="https://resend.com/legal/privacy-policy">Su política de privacidad</a>.
          </li>
        ) : null}
        {describesNewsletter ? (
          <li>
            Kit Inc. (Estados Unidos), que gestiona el boletín. <a href="https://kit.com/privacy">Su política de privacidad</a>.
          </li>
        ) : null}
      </ul>
      <p>
        Esto supone transferir datos a Estados Unidos. Se hace con las garantías que prevé la normativa europea: el Marco
        de Privacidad de Datos UE-EE. UU. o las cláusulas contractuales tipo de la Comisión Europea. También podríamos
        comunicar datos a una autoridad si la ley nos obliga.
      </p>

      <h2>Enlaces a otras webs</h2>
      <p>
        Las fichas enlazan a universidades, gobiernos y otras entidades, y la web enlaza a Instagram. Cuando sales de
        Caminando.lat se aplica la política de privacidad del sitio que visitas. Las solicitudes de beca se presentan
        ante cada entidad: nosotros no recibimos tus documentos.
      </p>

      <h2>Tus derechos</h2>
      <p>
        Vivas en el país que vivas, puedes pedirnos acceder a tus datos, corregirlos, borrarlos, limitar su uso, oponerte
        a él o recibirlos en un formato que puedas llevar a otro servicio. Escribe a{" "}
        <a href={`mailto:${LEGAL_OWNER.email}`}>{LEGAL_OWNER.email}</a> y te responderemos en el plazo máximo de un
        mes. Las becas que propongo se eligen con reglas automáticas a partir de tu país, tu nivel y tu área. Es solo una
        sugerencia: puedes ver todas las demás y no decide si te conceden una beca.
      </p>
      <p>
        Si crees que no hemos tratado bien tus datos, puedes reclamar ante la{" "}
        <a href="https://www.aepd.es">Agencia Española de Protección de Datos</a>.
      </p>

      <h2>Cambios en esta política</h2>
      <p>
        Si la web empieza a tratar otros datos, actualizaremos esta página antes de hacerlo. La fecha del principio
        indica la última revisión.
      </p>
    </LegalPage>
  );
}
