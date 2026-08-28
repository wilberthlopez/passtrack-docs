import { DocsLayout } from '../components/layout/DocsLayout';
import { Breadcrumb } from '../components/layout/Breadcrumb';
import { PageNav } from '../components/layout/PageNav';
import { Callout } from '../components/ui/Callout';
import { InfoCard, InfoCardGrid } from '../components/ui/InfoCard';
import { Screenshot, ScreenshotRow, ScreenshotStack } from '../components/ui/Screenshot';
import { FeedbackWidget } from '../components/ui/FeedbackWidget';
import intro from '../assets/img/guardia/guardia-intro.webp';
import leerQr from '../assets/img/guardia/guardia-leer-qr.webp';
import guardQr from '../assets/img/guardia/guardia-guard-qr.webp';
import g2 from '../assets/img/guardia/guardia-g2.webp';
import g3 from '../assets/img/guardia/guardia-g3.webp';
import g4 from '../assets/img/guardia/guardia-g4.webp';
import g5 from '../assets/img/guardia/guardia-g5.webp';
import g6 from '../assets/img/guardia/guardia-g6.webp';
import g7 from '../assets/img/guardia/guardia-g7.webp';
import bitacoraFiltros from '../assets/img/guardia/guardia-bitacora-filtros.webp';

export function GuardiaManualPage() {
  return (
    <DocsLayout currentSlug="guardia">
      <Breadcrumb current="Manual para guardias" />
      <h1 className="docs-title">Manual para guardias</h1>
      <p className="docs-updated">Última actualización: 17 de agosto de 2026</p>
      <p className="lede">
        Guía paso a paso para operar PassTrack en el punto de acceso: validar
        invitaciones, registrar entradas y salidas, revisar la bitácora y atender los
        casos comunes.
      </p>
      <ScreenshotRow>
        <Screenshot src={intro} alt="Selección de puerta para registro con QR" />
      </ScreenshotRow>

      <div className="docs-content">
        <section>
          <h2 id="validacion">Validación de accesos</h2>
          <h3 id="escanear">Escanear una invitación</h3>
          <p>
            Cuando un visitante llegue al punto de acceso, solicita su código QR y
            escanéalo con el lector o dispositivo autorizado. El sistema indicará si la
            invitación es <strong>válida</strong>, <strong>inválida</strong>,{' '}
            <strong>expirada</strong> o si{' '}
            <strong>no corresponde al punto de acceso</strong>.
          </p>
          <ScreenshotStack>
            <Screenshot src={leerQr} alt="Escanear el código QR y validar el acceso en la app" />
            <Screenshot
              variant="desktop"
              src={guardQr}
              alt="Escanear el código QR en la versión desktop"
            />
          </ScreenshotStack>
          <Callout variant="tip">
            Verifica siempre que la persona y el acceso correspondan con la información
            mostrada en pantalla.
          </Callout>

          <h3 id="validar-llave">Validar una llave dinámica</h3>
          <p>
            Los anfitriones y usuarios pueden presentar una{' '}
            <strong>llave dinámica</strong> (QR personal). Escanéala y permite el
            acceso sólo si el sistema la marca como válida.
          </p>
          <Callout variant="note">
            La llave dinámica expira después de pocos segundos y es de un solo uso.
          </Callout>
        </section>

        <section>
          <h2 id="entrada">Registro de entrada</h2>
          <h3 id="entrada-visitante">Registrar entrada de visitante</h3>
          <p>
            Después de validar la invitación, confirma los datos del visitante y
            registra la entrada. Cuando aplique, verifica y captura:
          </p>
          <ul>
            <li>Nombre del visitante</li>
            <li>Anfitrión</li>
            <li>Unidad</li>
            <li>Fotografías (si el punto de acceso lo solicita)</li>
            <li>Campos personalizados (si el punto de acceso lo solicita)</li>
          </ul>
          <ScreenshotRow>
            <Screenshot src={g2} alt="Registro de entrada de visitante autorizado" />
          </ScreenshotRow>

          <h3 id="registro-manual">Registro manual</h3>
          <p>
            Si el flujo requiere registro manual, captura los datos solicitados por el
            sistema y confirma la autorización antes de permitir el acceso. Debes
            ingresar la <strong>unidad</strong> para que los usuarios sean
            seleccionables.
          </p>
          <ScreenshotRow>
            <Screenshot src={g3} alt="Registro manual de entrada de un visitante" />
          </ScreenshotRow>
        </section>

        <section>
          <h2 id="salida">Registro de salida</h2>
          <h3 id="salida-visitante">Registrar salida de visitante</h3>
          <p>
            Cuando el visitante salga, busca o escanea su registro y confirma la
            salida. Si accedió con una invitación (código QR), escanéala seleccionando
            la <strong>puerta de salida</strong> configurada en el punto de acceso. Si
            fue por registro manual, selecciona la puerta de salida, busca al visitante
            por su nombre, revisa la información y registra la salida.
          </p>
          <ScreenshotRow>
            <Screenshot src={g4} alt="Registro manual de salida de un visitante" />
          </ScreenshotRow>
          <Callout variant="tip">
            Registrar salidas mantiene correcta la bitácora y ayuda a la seguridad del
            recinto.
          </Callout>
        </section>

        <section>
          <h2 id="bitacora">Bitácora de accesos</h2>
          <h3 id="bitacora-consultar">Consultar registros</h3>
          <p>
            En la sección <strong>&ldquo;Bitácora&rdquo;</strong> revisa las entradas,
            salidas e intentos denegados registrados en el punto de acceso.
          </p>
          <ScreenshotRow>
            <Screenshot
              variant="desktop"
              src={g5}
              alt="Bitácora de accesos en la versión desktop y en la app"
            />
          </ScreenshotRow>

          <h3 id="bitacora-filtrar">Filtrar registros (versión desktop)</h3>
          <ul>
            <li>Búsqueda por nombre del visitante</li>
            <li>Estado (entrada / salida)</li>
            <li>Punto de acceso</li>
            <li>Fecha (hoy, última semana, último mes, calendario)</li>
          </ul>
          <ScreenshotRow>
            <Screenshot
              variant="desktop"
              src={bitacoraFiltros}
              alt="Filtro de fecha de la bitácora en la versión desktop"
            />
          </ScreenshotRow>

          <h3 id="bitacora-detalle">Ver detalle de acceso</h3>
          <p>Abre un registro para consultar:</p>
          <ol>
            <li>Visitante</li>
            <li>Anfitrión / Usuario</li>
            <li>Unidad</li>
            <li>Fotografías</li>
            <li>Campos personalizados</li>
            <li>Entrada y salida</li>
            <li>Persona que registró el evento</li>
          </ol>
          <ScreenshotRow>
            <Screenshot
              variant="desktop"
              src={g6}
              alt="Detalle de un acceso en la versión desktop y en la app"
            />
          </ScreenshotRow>
        </section>

        <section className="docs-highlight-section">
          <h2 id="casos">Casos comunes</h2>
          <p>Qué hacer en las situaciones más frecuentes del punto de acceso.</p>
          <InfoCardGrid>
            <InfoCard title="Invitación expirada">
              No permitas el acceso. Solicita al visitante contactar a su anfitrión
              para generar una nueva invitación.
            </InfoCard>
            <InfoCard title="QR inválido">
              Verifica que el QR sea legible y corresponda a PassTrack. Si el sistema
              lo rechaza, registra el intento según el procedimiento del recinto.
            </InfoCard>
            <InfoCard title="Acceso en punto incorrecto">
              Indica al visitante el punto de acceso autorizado o solicita
              confirmación al anfitrión.
            </InfoCard>
          </InfoCardGrid>
        </section>

        <section>
          <h2 id="perfil">Mi perfil</h2>
          <h3 id="cerrar-sesion">Cerrar sesión</h3>
          <p>
            Desde el perfil puedes consultar tu información y{' '}
            <strong>cerrar sesión</strong> al terminar tu turno o cuando el dispositivo
            vaya a ser usado por otra persona.
          </p>
          <ScreenshotRow>
            <Screenshot
              variant="desktop"
              src={g7}
              alt="Cerrar sesión en la versión desktop y en la app"
            />
          </ScreenshotRow>
        </section>
      </div>

      <FeedbackWidget />
      <PageNav
        prev={{ href: '/usuario-secundario', label: 'Usuarios secundarios' }}
        next={{ href: '/invitados', label: 'Invitados' }}
      />
    </DocsLayout>
  );
}
