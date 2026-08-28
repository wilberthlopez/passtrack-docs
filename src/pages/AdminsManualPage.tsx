import { DocsLayout } from '../components/layout/DocsLayout';
import { Breadcrumb } from '../components/layout/Breadcrumb';
import { PageNav } from '../components/layout/PageNav';
import { Badge } from '../components/ui/Badge';
import { Callout } from '../components/ui/Callout';
import { InlineCode } from '../components/ui/InlineCode';
import { InfoCard, InfoCardGrid } from '../components/ui/InfoCard';
import { PracticeGrid, PracticeCard } from '../components/ui/PracticeGrid';
import { Screenshot, ScreenshotRow, ScreenshotStack } from '../components/ui/Screenshot';
import { FeedbackWidget } from '../components/ui/FeedbackWidget';
import a1 from '../assets/img/admins/a1.webp';
import a2 from '../assets/img/admins/a2.webp';
import a3 from '../assets/img/admins/a3.webp';
import a4 from '../assets/img/admins/a4.webp';
import a5 from '../assets/img/admins/a5.webp';
import a6 from '../assets/img/admins/a6.webp';
import a7 from '../assets/img/admins/a7.webp';
import a8 from '../assets/img/admins/a8.webp';
import a9 from '../assets/img/admins/a9.webp';
import a10 from '../assets/img/admins/a10.webp';
import a11 from '../assets/img/admins/a11.webp';
import a12 from '../assets/img/admins/a12.webp';
import a13 from '../assets/img/admins/a13.webp';
import a14 from '../assets/img/admins/a14.webp';
import a15 from '../assets/img/admins/a15.webp';
import a16 from '../assets/img/admins/a16.webp';
import a17 from '../assets/img/admins/a17.webp';
import a18 from '../assets/img/admins/a18.webp';
import a19 from '../assets/img/admins/a19.webp';
import aCompartir from '../assets/img/admins/a-compartir.webp';
import aFiltros from '../assets/img/admins/a-filtros.webp';
import aBitacoraFiltros from '../assets/img/admins/a-bitacora-filtros.webp';
import aUsuariosTabla2 from '../assets/img/admins/a-usuarios-tabla2.webp';

export function AdminsManualPage() {
  return (
    <DocsLayout currentSlug="admins">
      <Breadcrumb current="Manual para administradores" />
      <h1 className="docs-title">Manual para administradores</h1>
      <p className="docs-updated">Última actualización: 17 de agosto de 2026</p>
      <p className="lede">
        Guía paso a paso para usar PassTrack como administrador: accede con tu llave
        dinámica, gestiona invitaciones, consulta accesos, configura reglas de acceso,
        administra usuarios y configura tu perfil.
      </p>
      <ScreenshotRow>
        <Screenshot src={a1} alt="Sección de invitaciones (Access Keys) en la app" />
      </ScreenshotRow>

      <div className="docs-content">
        <section>
          <h2 id="llave">Llave dinámica</h2>
          <p>
            La llave dinámica es una llave QR personal que te permite entrar y salir de
            la locación. Es dinámica porque se genera al momento y sólo es válida
            durante unos segundos.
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
            <strong>No compartas nunca tu llave dinámica.</strong> Para visitantes,
            proveedores o invitados, crea invitaciones individuales.
          </Callout>
          <Callout variant="note">
            La llave es de un solo uso y expira después del tiempo configurado.
          </Callout>
        </section>

        <section>
          <h2 id="invitaciones">Invitaciones</h2>
          <h3 id="inv-crear">Crear una invitación</h3>
          <p>
            Dentro de la sección <strong>&ldquo;Invitaciones&rdquo;</strong>, crea
            nuevas invitaciones dando clic en el botón <InlineCode>+</InlineCode>. Para
            generar una invitación completa los datos solicitados:
          </p>
          <ul>
            <li>Datos del visitante</li>
            <li>Vigencia de la invitación</li>
            <li>Punto de acceso permitido</li>
            <li>Motivo de la visita</li>
            <li>Tipo de invitación</li>
            <li>
              Antipassback (cuántas veces puede entrar el visitante sin salir; aplica
              sólo a llaves de acceso múltiple)
            </li>
            <li>Identificador (nombre específico para la llave; opcional)</li>
          </ul>
          <p>
            Según la configuración del recinto, podría haber{' '}
            <strong>campos personalizados</strong> que puedes prellenar al crear la
            invitación.
          </p>
          <ScreenshotRow>
            <Screenshot src={a3} alt="Sección de invitaciones en la app" />
            <Screenshot src={a4} alt="Formulario para crear una invitación" />
          </ScreenshotRow>
          <Callout variant="tip">
            Crea una invitación por persona. No uses una misma invitación para más de un
            visitante.
          </Callout>

          <h3 id="inv-compartir">Compartir una invitación</h3>
          <p>
            Abre el detalle de la invitación; en la esquina superior derecha verás los
            canales disponibles: <strong>copiar</strong>,{' '}
            <strong>envío por correo electrónico</strong> y <strong>WhatsApp</strong>.
          </p>
          <ScreenshotRow>
            <Screenshot
              variant="desktop"
              src={aCompartir}
              alt="Canales para compartir una invitación: copiar, correo y WhatsApp"
            />
          </ScreenshotRow>

          <h3 id="inv-ver">Visualizar mis invitaciones</h3>
          <p>
            En la sección <strong>&ldquo;Invitaciones&rdquo;</strong> podrás ver las
            invitaciones creadas por ti y por los usuarios asociados a tu cuenta. Abre
            una invitación para consultar su estado o editar sus detalles.
          </p>
          <ScreenshotRow>
            <Screenshot src={a5} alt="Lista de invitaciones creadas" />
          </ScreenshotRow>

          <h3 id="inv-filtros">Encontrar y ordenar mis invitaciones</h3>
          <p>
            Usa el buscador para encontrar invitaciones por anfitrión, visitante o punto
            de acceso. También puedes aplicar filtros desde el ícono del embudo:
          </p>
          <ul>
            <li>
              <strong>Fecha</strong>
            </li>
            <li>
              <strong>Estatus</strong>
            </li>
            <li>
              <strong>Tipo</strong>
            </li>
            <li>
              <strong>Punto de acceso</strong>
            </li>
          </ul>
          <ScreenshotRow>
            <Screenshot
              variant="desktop"
              src={aFiltros}
              alt="Barra de filtros y búsqueda de invitaciones en la versión desktop"
            />
          </ScreenshotRow>

          <h3 id="inv-descarga">Descarga de actividades y accesos</h3>
          <p>
            Da clic en el ícono de <strong>descarga</strong> para generar un archivo{' '}
            <strong>.csv</strong> con la información de invitaciones, visitantes y
            accesos.
          </p>
          <ScreenshotRow>
            <Screenshot
              variant="desktop"
              src={a6}
              alt="Ícono de descarga para exportar invitaciones a CSV"
            />
          </ScreenshotRow>

          <h3 id="inv-tipos">Tipos de invitación</h3>
          <InfoCardGrid>
            <InfoCard title="Invitación Visita">
              Genera un QR de <strong>uso único</strong>.
            </InfoCard>
            <InfoCard title="Invitación Acceso Múltiple">
              Genera un QR <strong>válido durante el periodo configurado</strong>.
            </InfoCard>
          </InfoCardGrid>
        </section>

        <section>
          <h2 id="bitacora">Bitácora de accesos</h2>
          <h3 id="bit-historial">Revisar el historial de accesos</h3>
          <p>
            En la sección <strong>&ldquo;Bitácora&rdquo;</strong> consulta los registros
            de entrada y salida del recinto, tanto por invitación como por registro
            manual.
          </p>
          <ScreenshotRow>
            <Screenshot src={a7} alt="Bitácora de accesos en la app" />
          </ScreenshotRow>

          <h3 id="bit-filtrar">Filtrar los registros de acceso</h3>
          <p>
            Usa el buscador o los filtros por <strong>fecha</strong>,{' '}
            <strong>estado</strong>, <strong>punto de acceso</strong> o{' '}
            <strong>usuario</strong>.
          </p>
          <ScreenshotRow>
            <Screenshot
              variant="desktop"
              src={aBitacoraFiltros}
              alt="Barra de filtros de la bitácora en la versión desktop"
            />
          </ScreenshotRow>

          <h3 id="bit-detalle">Ver el detalle de un acceso</h3>
          <p>Selecciona una fila para revisar:</p>
          <ol>
            <li>Visitante</li>
            <li>Anfitrión / Usuario</li>
            <li>Unidad</li>
            <li>Identificador (cuando aplique)</li>
            <li>Fotografías (si se tomaron en el registro)</li>
            <li>Campos personalizados (cuando aplique)</li>
            <li>Quién registró el evento</li>
            <li>Punto de acceso utilizado</li>
          </ol>
          <ScreenshotRow>
            <Screenshot src={a8} alt="Detalle de un acceso registrado" />
          </ScreenshotRow>

          <h3 id="bit-csv">Exportar la bitácora a CSV</h3>
          <p>
            Presiona el ícono de <strong>descarga</strong> para exportar la bitácora en
            formato CSV y abrirla en una hoja de cálculo.
          </p>
          <ScreenshotRow>
            <Screenshot
              variant="desktop"
              src={a9}
              alt="Ícono de descarga para exportar la bitácora a CSV"
            />
          </ScreenshotRow>
        </section>

        <section>
          <h2 id="grupos">
            Grupos de acceso <Badge>SOLO DESKTOP</Badge>
          </h2>
          <h3 id="grupos-crear">Crear un grupo de acceso</h3>
          <p>
            Los grupos de acceso son las reglas aplicadas a puntos de acceso por roles
            (administradores, usuarios principales, usuarios secundarios, visitantes).
            En <strong>&ldquo;Configuración&rdquo; → &ldquo;Grupos de Acceso&rdquo;</strong>,
            presiona el signo <InlineCode>+</InlineCode> y completa:
          </p>
          <ul>
            <li>Nombre del grupo de acceso</li>
            <li>Roles a los que aplicará la regla</li>
            <li>Punto de acceso</li>
            <li>
              Por cada regla: nombre, días en que aplica, horario de entrada permitido,
              horario de salida (si aplica), impresión de pase (si aplica) y fotografías
              requeridas (identificación, placas, visitante, equipo)
            </li>
          </ul>
          <p>
            Para finalizar presiona <InlineCode>CREAR EVENTO</InlineCode>.
          </p>
          <ScreenshotStack>
            <Screenshot variant="desktop" src={a10} alt="Grupos de acceso en la versión desktop" />
            <Screenshot
              variant="desktop"
              src={a11}
              alt="Configuración de reglas de un grupo de acceso"
            />
          </ScreenshotStack>
          <Callout variant="tip">
            Para mejor control se recomienda crear una regla por punto de acceso y, en
            casos especiales, por roles.
          </Callout>

          <h3 id="grupos-campos">Campos personalizados</h3>
          <p>
            Si el recinto tiene la configuración, también podrás agregar campos
            requeridos que el guardia deberá solicitar al generar un registro. Se debe
            ingresar:
          </p>
          <ul>
            <li>Nombre del campo personalizado</li>
            <li>Tipo (texto o selector)</li>
            <li>Si es selector: las opciones disponibles</li>
            <li>Si es requerido o no al momento de hacer el registro</li>
          </ul>
          <ScreenshotStack>
            <Screenshot
              variant="desktop"
              src={a12}
              alt="Configuración de campos personalizados en un grupo de acceso"
            />
          </ScreenshotStack>
        </section>

        <section>
          <h2 id="usuarios">Usuarios</h2>
          <h3 id="usr-crear-app">Crear un nuevo usuario · App nativa</h3>
          <p>
            En la sección <strong>&ldquo;Usuarios&rdquo;</strong>, da clic en el signo{' '}
            <InlineCode>+</InlineCode> y selecciona el rol. El formulario depende del
            rol:
          </p>
          <ul>
            <li>
              <strong>Administrador:</strong> nombre, correo electrónico y teléfono (10
              dígitos)
            </li>
            <li>
              <strong>Usuario</strong> (principal de unidad)<strong>:</strong> nombre,
              correo, teléfono y unidad
            </li>
            <li>
              <strong>Guardia de seguridad:</strong> nombre, correo y puntos de acceso
              donde podrá hacer registros
            </li>
          </ul>
          <p>
            Completa los datos y presiona <InlineCode>GUARDAR USUARIO</InlineCode>.
          </p>
          <ScreenshotRow>
            <Screenshot src={a13} alt="Formulario para crear un usuario en la app" />
          </ScreenshotRow>

          <h3 id="usr-crear-web">Crear un nuevo usuario · Web desktop</h3>
          <p>
            En <strong>&ldquo;Configuración&rdquo;</strong>, ingresa a la sección del rol
            que quieres crear y da clic en el signo <InlineCode>+</InlineCode> en la
            esquina superior derecha. Los formularios por rol son los mismos que en la
            app nativa.
          </p>
          <ScreenshotStack>
            <Screenshot
              variant="desktop"
              src={a14}
              alt="Formulario para crear un usuario en la versión desktop"
            />
          </ScreenshotStack>
          <Callout variant="note">
            Al crear un usuario se le enviará por correo una invitación para acceder a la
            plataforma. Al abrir el enlace deberá establecer una contraseña; después
            podrá iniciar sesión con su correo y contraseña, con acceso a las funciones
            de su rol.
          </Callout>

          <h3 id="usr-gestionar">Consultar y gestionar mis usuarios</h3>
          <p>
            Consulta la tabla de usuarios creados, usa el buscador para encontrarlos y
            abre el detalle para <strong>editar</strong>, <strong>bloquear</strong> o{' '}
            <strong>eliminar</strong> según corresponda.
          </p>
          <ScreenshotStack>
            <Screenshot src={a15} alt="Tabla de usuarios creados" />
            <Screenshot
              variant="desktop"
              src={aUsuariosTabla2}
              alt="Detalle de una fila de la tabla de usuarios con las acciones de bloquear, editar y eliminar"
            />
          </ScreenshotStack>
        </section>

        <section>
          <h2 id="unidades">
            Unidades <Badge>DESKTOP</Badge>
          </h2>
          <h3 id="uni-crear">Crear nueva unidad</h3>
          <p>
            En <strong>&ldquo;Configuración&rdquo; → &ldquo;Unidades&rdquo;</strong>, da
            clic en el signo <InlineCode>+</InlineCode>:
          </p>
          <ul>
            <li>Ingresa el nombre de la unidad</li>
            <li>
              Selecciona los puntos de acceso a los que los usuarios de la unidad podrán
              acceder y enviar invitaciones
            </li>
          </ul>
          <p>
            Completa los datos y presiona <InlineCode>CREAR UNIDAD</InlineCode>.
          </p>
          <ScreenshotStack>
            <Screenshot variant="desktop" src={a16} alt="Formulario para crear una unidad" />
          </ScreenshotStack>
          <Callout variant="tip">
            Crea las unidades <strong>antes</strong> de crear usuarios principales: al
            crearlos tendrás que seleccionar la unidad a la que pertenecen.
          </Callout>
        </section>

        <section>
          <h2 id="puntos">
            Puntos de acceso <Badge>DESKTOP</Badge>
          </h2>
          <h3 id="puntos-ver">Ver puntos de acceso</h3>
          <p>
            En <strong>&ldquo;Configuración&rdquo; → &ldquo;Puntos de Acceso&rdquo;</strong>{' '}
            puedes visualizar los puntos configurados en la propiedad y sus detalles:
          </p>
          <ul>
            <li>Nombre, dirección, puertas y grupos de acceso</li>
            <li>
              Sólo puedes editar el <strong>nombre</strong> del punto de acceso
            </li>
            <li>Si el punto tiene geolocalización, se visualiza en el mapa</li>
          </ul>
          <ScreenshotStack>
            <Screenshot variant="desktop" src={a17} alt="Listado de puntos de acceso" />
          </ScreenshotStack>
          <Callout variant="note">
            Para dar de alta otro punto de acceso, comunícate con tu contacto de
            PassTrack.
          </Callout>
        </section>

        <section className="docs-highlight-section">
          <h2 id="practicas">Buenas prácticas de administración</h2>
          <PracticeGrid>
            <PracticeCard lead="Mantén actualizados">los datos de usuarios.</PracticeCard>
            <PracticeCard lead="Revisa periódicamente">
              la bitácora de accesos.
            </PracticeCard>
            <PracticeCard lead="Elimina usuarios">
              que ya no deben tener acceso.
            </PracticeCard>
            <PracticeCard lead="Usa invitaciones individuales">
              una por visitante.
            </PracticeCard>
          </PracticeGrid>
        </section>

        <section>
          <h2 id="perfil">Mi perfil</h2>
          <h3 id="perfil-editar">Editar mi perfil de administrador</h3>
          <p>
            Abre tu perfil desde el ícono de <strong>persona</strong> en la esquina
            superior derecha. Ahí podrás visualizar y editar la información de tu
            usuario y <strong>cerrar sesión</strong>.
          </p>
          <ScreenshotRow>
            <Screenshot src={a18} alt="Editar mi perfil de administrador" />
            <Screenshot src={a19} alt="Información de usuario y cierre de sesión" />
          </ScreenshotRow>
        </section>
      </div>

      <FeedbackWidget />
      <PageNav
        prev={{ href: '/', label: 'Documentación' }}
        next={{ href: '/usuarios', label: 'Usuarios' }}
      />
    </DocsLayout>
  );
}
