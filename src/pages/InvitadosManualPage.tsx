import { DocsLayout } from '../components/layout/DocsLayout';
import { Breadcrumb } from '../components/layout/Breadcrumb';
import { PageNav } from '../components/layout/PageNav';
import { Callout } from '../components/ui/Callout';
import { InfoCard, InfoCardGrid } from '../components/ui/InfoCard';
import { Screenshot, ScreenshotRow } from '../components/ui/Screenshot';
import { FeedbackWidget } from '../components/ui/FeedbackWidget';
import hero from '../assets/img/invitados/invitados-hero.webp';
import i1 from '../assets/img/invitados/invitados-i1.webp';

export function InvitadosManualPage() {
  return (
    <DocsLayout currentSlug="invitados">
      <Breadcrumb current="Manual para invitados" />
      <h1 className="docs-title">Manual para invitados</h1>
      <p className="docs-updated">Última actualización: 17 de agosto de 2026</p>
      <p className="lede">
        Guía paso a paso para usar tu invitación PassTrack: recibe tu invitación,
        presenta tu código QR, registra tu entrada y salida, y resuelve problemas
        comunes de acceso.
      </p>
      <ScreenshotRow>
        <Screenshot src={hero} alt="Invitación PassTrack mostrada en un teléfono" />
      </ScreenshotRow>

      <div className="docs-content">
        <section>
          <h2 id="invitacion">Mi invitación</h2>
          <p>
            La invitación PassTrack contiene la información necesaria para que
            puedas ingresar al recinto durante el periodo autorizado por tu
            anfitrión.
          </p>
          <h3 id="inv-recibir">Recibir mi invitación</h3>
          <p>
            Tu anfitrión puede compartirte la invitación por <strong>correo</strong>,{' '}
            <strong>mensaje</strong>, <strong>enlace</strong>, <strong>imagen</strong> o{' '}
            <strong>impresión</strong>. La invitación normalmente incluye un código QR
            y los datos de la visita.
          </p>
          <ScreenshotRow>
            <Screenshot src={i1} alt="Invitación recibida por WhatsApp con código QR" />
          </ScreenshotRow>
          <h3 id="inv-revisar">Revisar los datos de mi invitación</h3>
          <p>Antes de acudir al recinto, confirma:</p>
          <ul>
            <li>Fecha autorizada</li>
            <li>Horario de acceso</li>
            <li>Nombre del recinto</li>
            <li>Punto de acceso permitido</li>
            <li>Datos del anfitrión</li>
          </ul>
          <Callout variant="tip">
            Si la información es incorrecta, contacta a tu anfitrión antes de llegar
            al acceso.
          </Callout>
        </section>

        <section>
          <h2 id="acceso">Acceso al recinto</h2>
          <h3 id="acc-presentar">Presentar mi código QR</h3>
          <p>
            Al llegar al punto de acceso, presenta tu código QR en el lector o al
            personal de seguridad, según corresponda.{' '}
            <strong>
              Muestra el QR completo y con buen brillo en la pantalla
            </strong>{' '}
            para facilitar la lectura.
          </p>
          <h3 id="acc-validacion">Validación de entrada</h3>
          <p>El sistema validará que la invitación:</p>
          <ul>
            <li>Esté vigente</li>
            <li>Corresponda al punto de acceso</li>
            <li>No haya sido utilizada fuera de las reglas configuradas</li>
            <li>Coincida con el tipo de acceso permitido</li>
          </ul>
          <h3 id="acc-manual">Registro manual por guardia</h3>
          <p>
            En algunos casos, el guardia puede validar tus datos manualmente y
            registrar tu entrada o salida. De acuerdo a la configuración del
            recinto, podrá pedirte:
          </p>
          <ul>
            <li>Nombre completo</li>
            <li>Persona que visitas</li>
            <li>Teléfono</li>
            <li>Motivo de la visita</li>
            <li>Fotografías</li>
            <li>Otros datos</li>
          </ul>
        </section>

        <section>
          <h2 id="tipos">Tipos de invitación</h2>
          <InfoCardGrid>
            <InfoCard title="Invitación de visita">
              Permite entrar y salir <strong>una sola vez</strong> dentro del día y
              horario configurados.
            </InfoCard>
            <InfoCard title="Invitación de acceso múltiple">
              Permite entrar y salir <strong>durante el periodo autorizado</strong>{' '}
              por tu anfitrión.
            </InfoCard>
          </InfoCardGrid>
        </section>

        <section>
          <h2 id="salida">Salida del recinto</h2>
          <h3 id="salida-registrar">Registrar mi salida</h3>
          <p>
            Al salir, presenta nuevamente tu QR o sigue las indicaciones del
            personal de seguridad para registrar la salida.
          </p>
          <Callout variant="tip">
            Registrar tu salida ayuda a mantener actualizada la bitácora del
            recinto.
          </Callout>
        </section>

        <section className="docs-highlight-section">
          <h2 id="problemas">Problemas comunes</h2>
          <InfoCardGrid>
            <div className="docs-card">
              <p className="docs-card-title">Mi QR no funciona</p>
              <p className="docs-card-body">Revisa que:</p>
              <ul>
                <li>Estés dentro de la fecha y horario autorizados</li>
                <li>Estés en el punto de acceso correcto</li>
                <li>La pantalla tenga suficiente brillo</li>
                <li>El QR no esté cortado o borroso</li>
                <li>
                  La invitación no haya sido usada previamente, si era de uso único
                </li>
              </ul>
            </div>
            <div className="docs-card-stack">
              <InfoCard title="Mi invitación expiró">
                Contacta a tu anfitrión para solicitar una nueva invitación.
              </InfoCard>
              <InfoCard title="Mis datos son incorrectos">
                Contacta a tu anfitrión para que edite o vuelva a generar la
                invitación.
              </InfoCard>
            </div>
          </InfoCardGrid>
        </section>
      </div>

      <FeedbackWidget />
      <PageNav
        prev={{ href: '/guardia', label: 'Guardias' }}
        next={{ href: '/', label: 'Documentación' }}
      />
    </DocsLayout>
  );
}
