import { DocsLayout } from '../components/layout/DocsLayout';
import { Breadcrumb } from '../components/layout/Breadcrumb';
import { PageNav } from '../components/layout/PageNav';
import { Callout } from '../components/ui/Callout';
import { InlineCode } from '../components/ui/InlineCode';
import { Screenshot, ScreenshotRow, ScreenshotStack } from '../components/ui/Screenshot';
import { FeedbackWidget } from '../components/ui/FeedbackWidget';
import a1 from '../assets/img/usuarios/usuarios-a1.webp';
import a2 from '../assets/img/usuarios/usuarios-a2.webp';
import a4 from '../assets/img/usuarios/usuarios-a4.webp';
import filtros from '../assets/img/usuarios/usuarios-filtros.webp';
import u1 from '../assets/img/usuarios/usuarios-u1.webp';
import u2 from '../assets/img/usuarios/usuarios-u2.webp';
import u3 from '../assets/img/usuarios/usuarios-u3.webp';
import u4 from '../assets/img/usuarios/usuarios-u4.webp';
import u5 from '../assets/img/usuarios/usuarios-u5.webp';
import u6 from '../assets/img/usuarios/usuarios-u6.webp';
import u7 from '../assets/img/usuarios/usuarios-u7.webp';
import u8 from '../assets/img/usuarios/usuarios-u8.webp';
import compartir from '../assets/img/usuarios/usuarios-compartir.webp';
import bitacoraFiltros from '../assets/img/usuarios/usuarios-bitacora-filtros.webp';

export function UsuariosManualPage() {
  return (
    <DocsLayout currentSlug="usuarios">
      <Breadcrumb current="Manual para usuarios" />
      <h1 className="docs-title">Manual para usuarios</h1>
      <p className="docs-updated">Última actualización: 17 de agosto de 2026</p>
      <p className="lede">
        Guía paso a paso para usar PassTrack como usuario principal de unidad: accede con
        tu llave dinámica, crea invitaciones, consulta tus accesos, gestiona usuarios
        secundarios y edita tu perfil.
      </p>
      <ScreenshotRow>
        <Screenshot src={a1} alt="Sección de invitaciones (Access Keys) en la app" />
      </ScreenshotRow>

      <div className="docs-content">
        <section>
          <h2 id="llave">Llave dinámica</h2>
          <p>
            La llave dinámica es una llave QR personal que te permite entrar y salir de
            la locación. Se genera al momento y sólo es válida durante el tiempo
            configurado.
          </p>
          <h3 id="llave-acceso">Acceso con mi llave dinámica</h3>
          <p>
            Para ingresar a tu recinto, toca el ícono de <strong>QR</strong> en la parte
            superior de la app. La llave aparecerá automáticamente.{' '}
            <strong>Presenta la llave en el lector</strong> para acceder.
          </p>
          <ScreenshotRow>
            <Screenshot src={a2} alt="Llave dinámica con código QR en la app" />
          </ScreenshotRow>
          <Callout variant="tip">
            No compartas tu llave dinámica. Si alguien necesita acceso, crea una
            invitación.
          </Callout>
          <Callout variant="note">
            La llave es de un solo uso y expira después del tiempo configurado.
          </Callout>
        </section>

        <section>
          <h2 id="invitaciones">Invitaciones</h2>
          <h3 id="inv-crear">Crear una invitación</h3>
          <p>
            En la sección <strong>&ldquo;Invitaciones&rdquo;</strong>, toca el botón{' '}
            <InlineCode>+</InlineCode> y completa los datos requeridos:
          </p>
          <ul>
            <li>Datos del visitante</li>
            <li>Vigencia de la invitación</li>
            <li>Punto de acceso permitido</li>
            <li>Motivo de visita</li>
            <li>Tipo de invitación disponible para tu usuario</li>
          </ul>
          <ScreenshotStack>
            <Screenshot src={a4} alt="Formulario para crear una invitación en la app" />
            <Screenshot
              variant="desktop"
              src={u1}
              alt="Crear una invitación en la versión desktop"
            />
          </ScreenshotStack>
          <Callout variant="tip">
            Crea una invitación por visitante para mantener la seguridad del recinto.
          </Callout>

          <h3 id="inv-compartir">Compartir una invitación</h3>
          <p>
            Desde el detalle de la invitación, en la esquina superior derecha tendrás
            las opciones de <strong>copiar</strong>,{' '}
            <strong>enviar por correo electrónico</strong> y <strong>WhatsApp</strong>.
          </p>
          <ScreenshotRow>
            <Screenshot
              variant="desktop"
              src={compartir}
              alt="Canales para compartir una invitación: copiar, correo y WhatsApp"
            />
          </ScreenshotRow>

          <h3 id="inv-ver">Visualizar mis invitaciones</h3>
          <p>
            En <strong>&ldquo;Invitaciones&rdquo;</strong> podrás consultar las
            invitaciones que has creado. Abre cualquier registro para revisar su estado
            o editar detalles cuando esté permitido.
          </p>
          <ScreenshotRow>
            <Screenshot
              variant="desktop"
              src={u2}
              alt="Lista de invitaciones y detalle con código QR en la versión desktop"
            />
          </ScreenshotRow>

          <h3 id="inv-filtros">Encontrar y ordenar mis invitaciones</h3>
          <ul>
            <li>
              <strong>Fecha</strong> (hoy, última semana, último mes, calendario)
            </li>
            <li>
              <strong>Estatus</strong> (entradas, salidas, no autorizadas, no usadas,
              eliminadas)
            </li>
            <li>
              <strong>Buscador</strong> por nombre
            </li>
            <li>
              <strong>Punto de acceso</strong>
            </li>
            <li>
              <strong>Descarga</strong> de la tabla de invitaciones desde el ícono
              superior derecho (junto al de crear invitación)
            </li>
          </ul>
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
          <h3 id="bit-historial">Revisar el historial de accesos</h3>
          <p>
            En la sección <strong>&ldquo;Bitácora&rdquo;</strong> consulta los registros
            asociados a tus invitaciones o accesos.
          </p>
          <ScreenshotRow>
            <Screenshot
              variant="desktop"
              src={u3}
              alt="Bitácora de accesos en la versión desktop y en la app"
            />
          </ScreenshotRow>

          <h3 id="bit-filtrar">Filtrar registros</h3>
          <p>
            Puedes buscar por palabra clave o filtrar por <strong>fecha</strong>,{' '}
            <strong>estado</strong> y <strong>punto de acceso</strong>. La tabla de
            bitácora se descarga desde el ícono derecho.
          </p>
          <ScreenshotRow>
            <Screenshot
              variant="desktop"
              src={bitacoraFiltros}
              alt="Barra de filtros de la bitácora en la versión desktop"
            />
          </ScreenshotRow>

          <h3 id="bit-detalle">Ver el detalle de un acceso</h3>
          <p>Selecciona un registro para ver:</p>
          <ol>
            <li>Visitante</li>
            <li>Fotografías disponibles</li>
            <li>Entrada y salida</li>
            <li>Campos personalizados</li>
            <li>Quién registró el evento</li>
          </ol>
          <ScreenshotRow>
            <Screenshot
              variant="desktop"
              src={u4}
              alt="Detalle de un acceso en la versión desktop y en la app"
            />
          </ScreenshotRow>
        </section>

        <section>
          <h2 id="usuarios">Usuarios</h2>
          <h3 id="usr-ver">Visualizar usuarios de la unidad</h3>
          <p>
            Ingresa a la sección <strong>&ldquo;Usuarios&rdquo;</strong>. Ahí se muestran
            los usuarios principales y secundarios de la unidad.
          </p>
          <ScreenshotRow>
            <Screenshot
              variant="desktop"
              src={u5}
              alt="Usuarios de la unidad en la versión desktop y en la app"
            />
          </ScreenshotRow>

          <h3 id="usr-crear">Crear usuarios secundarios</h3>
          <p>
            Presiona el signo <InlineCode>+</InlineCode> en la esquina superior derecha.
            Los usuarios principales sólo pueden crear <strong>usuarios secundarios</strong>{' '}
            de su unidad. Llena el formulario:
          </p>
          <ul>
            <li>Nombre</li>
            <li>Teléfono (a diez dígitos)</li>
            <li>Correo electrónico</li>
          </ul>
          <ScreenshotRow>
            <Screenshot
              variant="desktop"
              src={u6}
              alt="Crear usuario secundario en la versión desktop y en la app"
            />
          </ScreenshotRow>
        </section>

        <section>
          <h2 id="perfil">Mi perfil</h2>
          <h3 id="perfil-editar">Editar mi perfil de usuario</h3>
          <p>
            Abre tu perfil desde el ícono de <strong>persona</strong> en la esquina
            superior derecha. En esta sección podrás visualizar o editar tu información;
            también puedes editarla desde la sección de Usuarios.
          </p>
          <ScreenshotRow>
            <Screenshot
              variant="desktop"
              src={u7}
              alt="Editar mi perfil de usuario en la versión desktop"
            />
          </ScreenshotRow>

          <h3 id="perfil-salir">Cerrar sesión</h3>
          <p>
            Desde el ícono superior derecho podrás <strong>cerrar tu sesión</strong>.
          </p>
          <ScreenshotRow>
            <Screenshot variant="desktop" src={u8} alt="Cerrar sesión en la versión desktop" />
          </ScreenshotRow>
        </section>
      </div>

      <FeedbackWidget />
      <PageNav
        prev={{ href: '/admins', label: 'Administradores' }}
        next={{ href: '/usuario-secundario', label: 'Usuarios secundarios' }}
      />
    </DocsLayout>
  );
}
