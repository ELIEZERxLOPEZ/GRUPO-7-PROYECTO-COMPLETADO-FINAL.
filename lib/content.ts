export const heroSlides = [
  {
    src: '/img/hero-ganado.png',
    alt: 'Ganado pastando en un potrero con palmas reales al amanecer',
    tag: 'BOV-0142',
    place: 'Potrero 3',
    note: '142 cabezas activas',
  },
  {
    src: '/img/hero-gallinas.png',
    alt: 'Gallinas dentro de un gallinero de madera con luz de mañana',
    tag: 'AVE-0318',
    place: 'Gallinero norte',
    note: '1,240 huevos esta semana',
  },
  {
    src: '/img/hero-cosecha.png',
    alt: 'Manos levantando una caja de plátanos, aguacates y tomates recién cosechados',
    tag: 'COS-0027',
    place: 'Parcela B',
    note: 'Cosecha lista para publicar',
  },
  {
    src: '/img/hero-establo.png',
    alt: 'Encargada revisando una tablet en el pasillo del establo',
    tag: 'USR-ENC',
    place: 'Establo principal',
    note: '3 vacunas para el jueves',
  },
]

export const problems = [
  {
    before: 'Se compra alimento o medicina sin saber qué queda',
    after: 'Inventario con aviso cuando un insumo se está agotando',
  },
  {
    before: 'Los clientes llaman para preguntar qué hay disponible',
    after: 'Catálogo público que se actualiza desde el panel',
  },
  {
    before: 'Los pedidos se pierden entre mensajes sueltos',
    after: 'Solicitudes y pedidos con estado e historial',
  },
  {
    before: 'Las tareas del personal se dan de palabra',
    after: 'Tareas asignadas a cada empleado, con seguimiento',
  },
  {
    before: 'El dueño no tiene una vista general de la granja',
    after: 'Dashboard y reportes exportables a PDF o Excel',
  },
]

export const modules = [
  {
    code: 'ANM',
    title: 'Animales',
    img: '/img/mod-animales.png',
    alt: 'Veterinario vacunando a un becerro con arete amarillo',
    body: 'Cada animal tiene su ficha: identificación, especie, raza, sexo, nacimiento, peso, procedencia y estado. Dentro, su historial de salud, reproducción y producción.',
    points: ['Vacunas y tratamientos', 'Montas, partos y crías', 'Leche, huevos, lana o peso', 'Alertas de vacuna y parto'],
  },
  {
    code: 'CUL',
    title: 'Cultivos y cosechas',
    img: '/img/mod-cultivos.png',
    alt: 'Hileras de cultivo con riego por goteo en tierra roja',
    body: 'Parcelas y cultivos con fecha de siembra y cosecha estimada. Riego, fertilización y control de plagas quedan anotados; lo cosechado se publica en el catálogo.',
    points: ['Parcelas y siembras', 'Tareas por cultivo', 'Cantidad, fecha y calidad', 'Publicar cosecha'],
  },
  {
    code: 'INV',
    title: 'Inventario y proveedores',
    img: '/img/mod-inventario.png',
    alt: 'Sacos de alimento y medicinas en el almacén de la granja',
    body: 'Alimentos, medicinas, herramientas y semillas con entradas y salidas. Cada insumo tiene un mínimo: cuando queda menos, el sistema avisa antes de que falte.',
    points: ['Entradas y salidas', 'Aviso de stock mínimo', 'Datos de proveedores', 'Control de semillas'],
  },
  {
    code: 'FIN',
    title: 'Finanzas',
    img: '/img/mod-finanzas.png',
    alt: 'Cuaderno de cuentas a mano junto a una laptop',
    body: 'Gastos por categoría e ingresos por venta. El balance sale por día, mes o año, y la ganancia por actividad: ¿dejan más las gallinas o los cultivos?',
    points: ['Gastos por categoría', 'Ingresos por ventas', 'Balance en RD$', 'Ganancia por actividad'],
  },
  {
    code: 'VEN',
    title: 'Clientes y ventas',
    img: '/img/mod-ventas.png',
    alt: 'Cliente recibiendo huevos y vegetales en un puesto de la granja',
    body: 'Las solicitudes del portal llegan aquí. Cada pedido cambia de estado y, al venderse, registra el ingreso y descuenta del inventario o del catálogo.',
    points: ['Pendiente → entregado', 'Descuento automático', 'Historial por cliente', 'Registro de ingreso'],
  },
  {
    code: 'EMP',
    title: 'Empleados',
    img: '/img/mod-equipo.png',
    alt: 'Dos trabajadores cargando pacas de heno al atardecer',
    body: 'Datos y cargo de cada empleado, tareas asignadas, asistencia y pagos. Los sueldos pasan solos al módulo de finanzas como gasto.',
    points: ['Tareas con seguimiento', 'Control de asistencia', 'Sueldos a finanzas', 'Cargos y contacto'],
  },
]

export const species = [
  { code: 'BOV', name: 'Bovinos', detail: 'Vacas y toros', yield: 'Leche y carne', img: '/img/esp-bovinos.png' },
  { code: 'POR', name: 'Porcinos', detail: 'Cerdos', yield: 'Peso para carne', img: '/img/esp-porcinos.png' },
  { code: 'AVE', name: 'Aves de corral', detail: 'Gallinas, pollos, patos y pavos', yield: 'Huevos y carne', img: '/img/esp-aves.png' },
  { code: 'OVI', name: 'Ovinos', detail: 'Ovejas', yield: 'Lana y carne', img: '/img/esp-ovinos.png' },
  { code: 'CAP', name: 'Caprinos', detail: 'Cabras', yield: 'Leche y carne', img: '/img/esp-caprinos.png' },
  { code: 'EQU', name: 'Equinos', detail: 'Caballos', yield: 'Trabajo y venta', img: '/img/esp-equinos.png' },
  { code: 'CON', name: 'Conejos', detail: 'Conejos', yield: 'Carne y crías', img: '/img/esp-conejos.png' },
]

export const permissions = ['Ver catálogo', 'Hacer pedidos', 'Registrar datos', 'Finanzas', 'Usuarios y config.'] as const

export const roles = [
  { name: 'Visitante', who: 'Entra a la web sin cuenta', can: [true, false, false, false, false] },
  { name: 'Cliente registrado', who: 'Visitante que creó su cuenta', can: [true, true, false, false, false] },
  { name: 'Encargado', who: 'Empleado con acceso al panel', can: [true, false, true, false, false] },
  { name: 'Administrador', who: 'Responsable general de la granja', can: [true, true, true, true, true] },
]

export const clientFlow = [
  'Entra a la web y ve la página de inicio.',
  'Navega el catálogo de animales o de cosechas, con filtros y buscador.',
  'Abre el detalle de lo que le interesa.',
  'Envía una solicitud de compra o de información.',
  'La solicitud llega al panel administrativo.',
  'Sigue el avance de su pedido en "Mis pedidos".',
]

export const adminFlow = [
  'Inicia sesión con su usuario y contraseña.',
  'Ve el resumen y las alertas en el dashboard.',
  'Registra animales, producción, cosechas, inventario y gastos.',
  'Decide qué se publica en el catálogo público.',
  'Atiende los pedidos y registra las ventas.',
  'Consulta reportes y balance para decidir.',
]
