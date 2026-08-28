export interface ManualSection {
  id: string;
  title: string;
  children?: { id: string; title: string }[];
}

export type ManualSlug =
  | 'admins'
  | 'usuarios'
  | 'usuario-secundario'
  | 'guardia'
  | 'invitados';

export interface Manual {
  slug: ManualSlug;
  path: string;
  label: string;
  description: string;
  sections: ManualSection[];
}

export const MANUALS: Manual[] = [
  {
    slug: 'admins',
    path: '/admins',
    label: 'Administradores',
    description:
      'Gestión completa: invitaciones, bitácora, grupos de acceso, usuarios, unidades y puntos de acceso.',
    sections: [
      { id: 'llave', title: 'Llave dinámica' },
      {
        id: 'invitaciones',
        title: 'Invitaciones',
        children: [{ id: 'inv-tipos', title: 'Tipos de invitación' }],
      },
      { id: 'bitacora', title: 'Bitácora de accesos' },
      {
        id: 'grupos',
        title: 'Grupos de acceso',
        children: [{ id: 'grupos-campos', title: 'Campos personalizados' }],
      },
      { id: 'usuarios', title: 'Usuarios' },
      { id: 'unidades', title: 'Unidades' },
      { id: 'puntos', title: 'Puntos de acceso' },
      { id: 'practicas', title: 'Buenas prácticas' },
      { id: 'perfil', title: 'Mi perfil' },
    ],
  },
  {
    slug: 'usuarios',
    path: '/usuarios',
    label: 'Usuarios',
    description:
      'Usuario principal de unidad: llave dinámica, invitaciones, bitácora y usuarios secundarios.',
    sections: [
      { id: 'llave', title: 'Llave dinámica' },
      {
        id: 'invitaciones',
        title: 'Invitaciones',
        children: [
          { id: 'inv-crear', title: 'Crear una invitación' },
          { id: 'inv-filtros', title: 'Filtros' },
        ],
      },
      { id: 'bitacora', title: 'Bitácora de accesos' },
      {
        id: 'usuarios',
        title: 'Usuarios',
        children: [{ id: 'usr-crear', title: 'Crear usuarios secundarios' }],
      },
      { id: 'perfil', title: 'Mi perfil' },
    ],
  },
  {
    slug: 'usuario-secundario',
    path: '/usuario-secundario',
    label: 'Usuarios secundarios',
    description:
      'Llave dinámica, invitaciones y bitácora según los permisos configurados en la propiedad.',
    sections: [
      { id: 'llave', title: 'Llave dinámica' },
      {
        id: 'invitaciones',
        title: 'Invitaciones',
        children: [
          { id: 'inv-crear', title: 'Crear una invitación' },
          { id: 'inv-ver', title: 'Mis invitaciones' },
        ],
      },
      {
        id: 'bitacora',
        title: 'Bitácora de accesos',
        children: [{ id: 'bit-detalle', title: 'Detalle de un acceso' }],
      },
      { id: 'perfil', title: 'Mi perfil' },
    ],
  },
  {
    slug: 'guardia',
    path: '/guardia',
    label: 'Guardias',
    description:
      'Validación de accesos, registro de entradas y salidas, bitácora y casos comunes en el punto de acceso.',
    sections: [
      {
        id: 'validacion',
        title: 'Validación de accesos',
        children: [
          { id: 'escanear', title: 'Escanear una invitación' },
          { id: 'validar-llave', title: 'Validar llave dinámica' },
        ],
      },
      {
        id: 'entrada',
        title: 'Registro de entrada',
        children: [{ id: 'registro-manual', title: 'Registro manual' }],
      },
      { id: 'salida', title: 'Registro de salida' },
      {
        id: 'bitacora',
        title: 'Bitácora de accesos',
        children: [{ id: 'bitacora-detalle', title: 'Ver detalle de acceso' }],
      },
      { id: 'casos', title: 'Casos comunes' },
      { id: 'perfil', title: 'Mi perfil' },
    ],
  },
  {
    slug: 'invitados',
    path: '/invitados',
    label: 'Invitados',
    description:
      'Recibe tu invitación, presenta tu código QR, registra tu entrada y salida, y resuelve problemas de acceso.',
    sections: [
      {
        id: 'invitacion',
        title: 'Mi invitación',
        children: [{ id: 'inv-recibir', title: 'Recibir mi invitación' }],
      },
      {
        id: 'acceso',
        title: 'Acceso al recinto',
        children: [{ id: 'acc-manual', title: 'Registro manual' }],
      },
      { id: 'tipos', title: 'Tipos de invitación' },
      { id: 'salida', title: 'Salida del recinto' },
      { id: 'problemas', title: 'Problemas comunes' },
    ],
  },
];

export const getManual = (slug: string) => MANUALS.find((m) => m.slug === slug);
