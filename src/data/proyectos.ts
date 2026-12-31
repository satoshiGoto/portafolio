// Cada proyecto genera su propia página en /proyectos/<slug>.
// Describe la arquitectura con tus palabras: sin código, capturas ni datos internos de las empresas.

export interface Proyecto {
  slug: string;
  nombre: string;
  resumen: string;
  donde: string;
  anio: string;
  rol: string;
  estado?: string;
  tecnologias: string[];
  problema: string;
  solucion: string[];
  flujo?: string[];
  extra?: { titulo: string; items: { nombre: string; detalle: string }[] };
  demo?: string;
  repo?: string;
}

export const proyectos: Proyecto[] = [
  {
    slug: 'inventario-rfid',
    nombre: 'Inventario RFID con ESP32',
    resumen: 'Un lector RFID conectado a un ESP32 registra entradas y salidas, y el stock se actualiza al instante en un panel web.',
    donde: 'Proyecto propio',
    anio: '2026',
    rol: 'Autor',
    tecnologias: ['ESP32', 'RC522', 'TypeScript', 'Node.js', 'Fastify', 'PostgreSQL', 'Server-Sent Events'],
    problema:
      'Contar inventario a mano es lento y se desactualiza enseguida. Con RFID, cada producto que pasa por el lector puede registrarse solo, pero hace falta un sistema que reciba esas lecturas y muestre el stock real en el momento.',
    solucion: [
      'Un ESP32 con un lector RC522 lee la etiqueta de cada producto y envía su código por WiFi a una API en Node.js y TypeScript.',
      'La API registra la lectura como entrada o salida en PostgreSQL. El stock nunca baja de cero, aunque lleguen dos lecturas al mismo tiempo.',
      'Un panel web recibe cada cambio en tiempo real, sin recargar. Si el lector ve una etiqueta desconocida, el panel ofrece crear el producto ahí mismo.',
      'La demo trae un simulador, así que se puede probar sin el hardware. Tiene 38 pruebas automáticas.',
    ],
    flujo: ['Etiqueta RFID', 'ESP32 + RC522', 'API en Node.js', 'PostgreSQL', 'Panel en tiempo real'],
    demo: 'https://inventario-rfid-xese.onrender.com',
    repo: 'https://github.com/satoshiGoto/inventario-rfid',
  },
  {
    slug: 'bot-periodistico',
    nombre: 'Bot periodístico con IA',
    resumen: 'Recopila noticias de otros medios y las reescribe con IA en el estilo editorial de la marca.',
    donde: 'Cuballama',
    anio: '2026',
    rol: 'Desarrollador',
    estado: 'En desarrollo',
    tecnologias: ['TypeScript', 'Node.js', 'Web scraping', 'IA generativa'],
    problema:
      'Mantener una sección de noticias al día exige leer muchas fuentes y adaptar cada nota al tono de la marca y de su público cubano.',
    solucion: [
      'Un servicio en TypeScript y Node.js extrae los artículos de distintas fuentes periodísticas mediante web scraping.',
      'Cada artículo pasa por un modelo de IA que lo reescribe y lo adapta al estilo editorial de Cuballama.',
      'Es un proyecto fuera de Odoo: un servicio independiente pensado para correr de forma automática.',
    ],
    flujo: ['Fuentes periodísticas', 'Extracción por scraping', 'Reescritura con IA', 'Nota adaptada'],
  },
  {
    slug: 'modulo-cruceros',
    nombre: 'Módulo de Cruceros',
    resumen: 'Las reservas de cruceros hechas en la web se registran automáticamente en Odoo.',
    donde: 'Cuballama',
    anio: '2026',
    rol: 'Desarrollador',
    tecnologias: ['Odoo', 'Python', 'PostgreSQL', 'Integración web'],
    problema:
      'El área de Viajes necesitaba vender cruceros como un producto más y que cada reserva hecha en la web llegara al sistema de gestión sin carga manual.',
    solucion: [
      'Desarrollé un módulo nuevo en Odoo para el producto Cruceros.',
      'El cliente reserva y paga desde la web, y esos datos se crean como registros en Odoo.',
      'También participé en los productos de Autos, Paquetes y Tours del área de Viajes.',
    ],
    flujo: ['Cliente en la web', 'Reserva y compra', 'Integración', 'Registro en Odoo'],
  },
  {
    slug: 'core-bancario',
    nombre: 'Core bancario a medida',
    resumen: 'Módulos de ahorro, crédito, débito y caja desarrollados en equipo para el sector financiero.',
    donde: 'Interfaces S.A.',
    anio: '2025 – 2026',
    rol: 'Desarrollador en equipo',
    tecnologias: ['Odoo', 'Python', 'PostgreSQL', 'JavaScript', 'OWL'],
    problema:
      'Una entidad financiera necesitaba manejar sus operaciones principales dentro de un mismo sistema, adaptado a sus propias reglas.',
    solucion: [
      'Desarrollamos en equipo un conjunto de módulos personalizados que forman el core bancario.',
      'Cada módulo cubre una parte de la operación: ahorro, crédito, débito y caja.',
    ],
    extra: {
      titulo: 'Módulos',
      items: [
        { nombre: 'Ahorro', detalle: 'Cuentas y movimientos de ahorro.' },
        { nombre: 'Crédito', detalle: 'Gestión de créditos.' },
        { nombre: 'Débito', detalle: 'Operaciones de débito.' },
        { nombre: 'Caja', detalle: 'Operaciones de caja.' },
      ],
    },
  },
  {
    slug: 'pagos-e-integraciones',
    nombre: 'Pasarelas de pago e integraciones',
    resumen: 'Conexión de Odoo con pasarelas de pago y con sistemas externos mediante APIs.',
    donde: 'Interfaces S.A.',
    anio: '2025 – 2026',
    rol: 'Desarrollador',
    tecnologias: ['Python', 'APIs REST', 'JSON-RPC', 'Odoo'],
    problema: 'Los clientes necesitaban cobrar en línea y que sus otros sistemas intercambiaran datos con el ERP.',
    solucion: [
      'Integré pasarelas de pago para procesar los cobros y registrarlos en el sistema.',
      'Construí integraciones con sistemas ajenos a Odoo usando APIs REST y JSON-RPC.',
    ],
    flujo: ['Pago del cliente', 'Pasarela de pago', 'API', 'Cobro registrado en Odoo'],
  },
  {
    slug: 'automatizacion-con-claude-code',
    nombre: 'Automatización del flujo de trabajo con Claude Code',
    resumen: 'Skills propias que llevan un pedido desde el ticket en Jira hasta el pull request.',
    donde: 'Cuballama y uso personal',
    anio: '2026',
    rol: 'Autor',
    tecnologias: ['Claude Code', 'Skills', 'Subagentes', 'Jira', 'Git', 'GitHub'],
    problema:
      'Cada pedido nuevo implicaba los mismos pasos manuales: crear el ticket, preparar la rama, probar en testing y abrir el pull request.',
    solucion: [
      'Algunas skills las creé para el equipo de Cuballama y otras las uso en mi día a día.',
      'Una convierte un pedido (de Slack, una reunión o un mensaje) en un ticket de Jira con el formato del equipo.',
      'La misma automatización crea la rama y un worktree aislado, y deja escrito el plan de implementación.',
      'Al cerrar, otra skill hace el commit, prueba en el entorno de testing, abre el pull request y da seguimiento al code review.',
    ],
    flujo: ['Pedido', 'Ticket en Jira', 'Rama y worktree', 'Implementación con IA', 'Testing', 'Pull request'],
  },
  {
    slug: 'electronica',
    nombre: 'Proyectos de electrónica',
    resumen: 'Máquinas y sistemas de control construidos en la facultad con PIC, PLC y Arduino.',
    donde: 'Universidad Nacional de Asunción',
    anio: 'Hasta 2022',
    rol: 'Estudiante de Ingeniería en Electrónica',
    tecnologias: ['PIC', 'PLC', 'Arduino'],
    problema: 'Llevar la teoría de la carrera a máquinas reales que miden, deciden y actúan sobre el mundo físico.',
    solucion: ['Durante la carrera diseñé y construí, junto a mis compañeros, varios sistemas de control.'],
    extra: {
      titulo: 'Proyectos',
      items: [
        { nombre: 'Expendedora de remedios refrescantes', detalle: 'Máquina expendedora automática de los remedios refrescantes que se mezclan con el tereré, controlada con un microcontrolador PIC.' },
        { nombre: 'Riego automático de hortalizas', detalle: 'Sistema con PIC y tiempos de riego configurables.' },
        { nombre: 'Control de motores trifásicos', detalle: 'Pruebas de encendido y apagado de motores con PLC.' },
        { nombre: 'Máquina CNC', detalle: 'Construida y controlada con Arduino.' },
      ],
    },
  },
];
