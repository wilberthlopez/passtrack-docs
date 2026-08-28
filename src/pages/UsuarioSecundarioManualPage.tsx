import { DocsLayout } from '../components/layout/DocsLayout';
import { Breadcrumb } from '../components/layout/Breadcrumb';
import { PageNav } from '../components/layout/PageNav';
import { Callout } from '../components/ui/Callout';
import { InlineCode } from '../components/ui/InlineCode';
import { Screenshot, ScreenshotRow } from '../components/ui/Screenshot';
import { FeedbackWidget } from '../components/ui/FeedbackWidget';
import a2 from '../assets/img/usuario-secundario/sec-a2.webp';
import us1 from '../assets/img/usuario-secundario/sec-us1.webp';
import us2 from '../assets/img/usuario-secundario/sec-us2.webp';
import us3 from '../assets/img/usuario-secundario/sec-us3.webp';
import us4 from '../assets/img/usuario-secundario/sec-us4.webp';
import us5 from '../assets/img/usuario-secundario/sec-us5.webp';
import us6 from '../assets/img/usuario-secundario/sec-us6.webp';
import us7 from '../assets/img/usuario-secundario/sec-us7.webp';
import us8 from '../assets/img/usuario-secundario/sec-us8.webp';
import us9 from '../assets/img/usuario-secundario/sec-us9.webp';
import filtros from '../assets/img/usuario-secundario/sec-filtros.webp';

export function UsuarioSecundarioManualPage() {
  return (
    <DocsLayout currentSlug="usuario-secundario">
      <Breadcrumb current="Manual para usuarios secundarios" />
      <h1 className="docs-title">Manual para usuarios secundarios</h1>
      <p className="docs-updated">Última actualización: 17 de agosto de 2026</p>
      <p className="lede">
        Guía paso a paso para usar PassTrack como usuario secundario: accede con tu
        llave dinámica, gestiona las invitaciones permitidas, consulta accesos y edita
        tu perfil.
      </p>
      <ScreenshotRow>
        <Screenshot src={us1} alt="Sección de invitaciones (Access Keys) en la app" />
      </ScreenshotRow>

      <div className="docs-content">
        <section>
          <h2 id="llave">Llave dinámica</h2>
          <p>
            La llave dinámica es una llave QR personal que te permite entrar y salir de
            la locación. Se genera al momento y expira rápidamente.
          </p>
          <h3 id="llave-acceso">Acceso con mi llave dinámica</h3>
          <p>
            Toca el ícono de <strong>QR</strong> en la parte superior de la app para
            generar tu llave dinámica. <strong>Presenta la llave en el lector</strong>{' '}
            para acceder.
          </p>
          <ScreenshotRow>
            <Screenshot src={a2} alt="Llave dinámica con código QR en la app" />
          </ScreenshotRow>
          <Callout variant="tip">
            Tu llave es personal. No la compartas con visitantes, proveedores ni otros
            usuarios.
          </Callout>
          <Callout variant="note">
            La llave es de un solo uso y expira después del tiempo configurado.
          </Callout>
        </section>

        <section>
          <h2 id="invitaciones">Invitaciones</h2>
          <Callout variant="note">
            Este módulo sólo estará disponible cuando los permisos para usuarios
            secundarios estén activos en la propiedad.
          </Callout>

          <h3 id="inv-crear">Crear una invitación</h3>
          <p>
            Si tu cuenta tiene permisos para crear invitaciones, entra a{' '}
            <strong>&ldquo;Invitaciones&rdquo;</strong>, toca el botón{' '}
            <InlineCode>+</InlineCode> y completa:
          </p>
          <ul>
            <li>Datos del visitante</li>
            <li>Vigencia</li>
            <li>Punto de acceso</li>
            <li>Motivo de visita</li>
            <li>Tipo de invitación disponible</li>
          </ul>
          <ScreenshotRow>
            <Screenshot
              variant="desktop"
              src={us2}
              alt="Invitaciones del usuario secundario en la versión desktop"
            />
            <Screenshot
              variant="desktop"
              src={us3}
              alt="Formulario para crear una invitación en la versión desktop"
            />
          </ScreenshotRow>
          <Callout variant="tip">
            Si no ves la opción para crear invitaciones, consulta al administrador de tu
            cuenta.
          </Callout>

          <h3 id="inv-ver">Visualizar mis invitaciones</h3>
          <p>
            En la sección <strong>&ldquo;Invitaciones&rdquo;</strong> podrás revisar las
            invitaciones creadas por ti o asignadas a tu usuario, según la
            configuración de permisos.
          </p>
          <ScreenshotRow>
            <Screenshot
              variant="desktop"
              src={us4}
              alt="Lista de invitaciones del usuario secundario"
            />
            <Screenshot
              variant="desktop"
              src={us5}
              alt="Detalle de una invitación con código QR"
            />
          </ScreenshotRow>

          <h3 id="inv-filtros">Encontrar y ordenar mis invitaciones</h3>
          <p>
            Usa el buscador o los filtros para encontrar invitaciones por{' '}
            <strong>visitante</strong>, <strong>fecha</strong>, <strong>estatus</strong>{' '}
            o <strong>punto de acceso</strong>.
          </p>
          <ScreenshotRow>
            <Screenshot
              variant="desktop"
              src={filtros}
              alt="Barra de filtros y búsqueda de invitaciones en la versión desktop"
            />
          </ScreenshotRow>
        </section>

        <section>
          <h2 id="bitacora">Bitácora de accesos</h2>
          <Callout variant="note">Disponible si la propiedad está configurada para permitirlo.</Callout>

          <h3 id="bit-historial">Revisar el historial de accesos</h3>
          <p>
            En <strong>&ldquo;Bitácora&rdquo;</strong> consulta los registros de acceso
            relacionados con tus invitaciones o con tu usuario.
          </p>
          <ScreenshotRow>
            <Screenshot variant="desktop" src={us6} alt="Bitácora de accesos en la versión desktop" />
          </ScreenshotRow>

          <h3 id="bit-filtrar">Filtrar registros</h3>
          <p>
            Usa filtros por <strong>fecha</strong>, <strong>estado</strong> y{' '}
            <strong>punto de acceso</strong> para ubicar registros específicos.
          </p>
          <ScreenshotRow>
            <Screenshot
              variant="desktop"
              src={filtros}
              alt="Barra de filtros y búsqueda en la versión desktop"
            />
          </ScreenshotRow>

          <h3 id="bit-detalle">Ver el detalle de un acceso</h3>
          <p>Selecciona un registro para revisar:</p>
          <ol>
            <li>Visitante</li>
            <li>Fotografías</li>
            <li>Entrada y salida</li>
            <li>Campos personalizados (cuando aplique)</li>
            <li>Quién registró el evento</li>
          </ol>
          <ScreenshotRow>
            <Screenshot
              variant="desktop"
              src={us7}
              alt="Detalle de un acceso en la versión desktop"
            />
          </ScreenshotRow>
        </section>

        <section>
          <h2 id="perfil">Mi perfil</h2>
          <h3 id="perfil-editar">Editar mi perfil de usuario secundario</h3>
          <p>
            Abre tu perfil desde el ícono de <strong>persona</strong> en la esquina
            superior derecha. Ahí podrás visualizar tu información, editar los datos
            disponibles y <strong>cerrar sesión</strong>.
          </p>
          <ScreenshotRow>
            <Screenshot
              variant="desktop"
              src={us8}
              alt="Menú de perfil con la opción de cerrar sesión"
            />
          </ScreenshotRow>
          <Callout variant="note">
            Cuando la propiedad no tiene permisos configurados para usuarios
            secundarios, sólo podrás crear <strong>llaves dinámicas</strong>.
          </Callout>
          <ScreenshotRow>
            <Screenshot
              src={us9}
              alt="Vista sin permisos: solo se puede generar la llave dinámica"
            />
          </ScreenshotRow>
        </section>
      </div>

      <FeedbackWidget />
      <PageNav
        prev={{ href: '/usuarios', label: 'Usuarios' }}
        next={{ href: '/guardia', label: 'Guardias' }}
      />
    </DocsLayout>
  );
}
