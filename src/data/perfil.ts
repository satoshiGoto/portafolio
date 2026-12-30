// Datos personales y de experiencia. Edita aquí y la web se actualiza sola.

export const perfil = {
  nombre: 'Satoshi Goto',
  titulo: 'Ingeniero Electrónico y Full Stack Developer',
  ciudad: 'Fernando de la Mora, Paraguay',
  email: 'satoshigotofpuna@gmail.com',
  github: 'https://github.com/satoshiGoto',
  linkedin: 'https://www.linkedin.com/in/satoshi-goto-307595297/',
  cv: '/cv/CV_Satoshi_Goto.pdf',
};

// Pines del chip del inicio: hardware a la izquierda, software a la derecha.
export const pinesHardware = ['Raspberry Pi', 'Arduino', 'PIC', 'PLC', 'CCTV', 'Control de acceso'];
export const pinesSoftware = ['TypeScript', 'Node.js', 'Python', 'PostgreSQL', 'APIs REST', 'Claude Code'];

export interface Puesto {
  empresa: string;
  cargo: string;
  periodo: string;
  contexto?: string;
  logros: string[];
}

export const experiencia: Puesto[] = [
  {
    empresa: 'Cuballama',
    cargo: 'Full Stack Developer, área de Viajes',
    periodo: 'Abr. 2026 – actualidad',
    contexto: 'Empresa de EE. UU. que ofrece recargas, remesas, envíos y viajes para cubanos en el exterior.',
    logros: [
      'Desarrollé el módulo de Cruceros: las reservas y compras web se registran automáticamente en Odoo.',
      'Participé en los productos de Autos, Paquetes y Tours.',
      'Desarrollo un bot periodístico en TypeScript y Node.js que reescribe noticias con IA.',
    ],
  },
  {
    empresa: 'Interfaces S.A.',
    cargo: 'Odoo Developer',
    periodo: 'Mar. 2025 – Abr. 2026',
    logros: [
      'Desarrollé junto al equipo un core bancario: ahorro, crédito, débito y caja.',
      'Integré pasarelas de pago y sistemas externos vía API REST y JSON-RPC.',
    ],
  },
  {
    empresa: 'CRITERIUM S.A.',
    cargo: 'Full Stack Developer',
    periodo: 'Ene. 2023 – Feb. 2025',
    logros: [
      'Desarrollé software a medida sobre Odoo, del análisis con el cliente al despliegue.',
      'Pasé de Soporte TI a desarrollador en dos meses, aprendiendo por mi cuenta.',
    ],
  },
  {
    empresa: 'SensorView by Keeper',
    cargo: 'Gestión de proyectos de seguridad electrónica',
    periodo: 'Mar. 2022 – Ene. 2023',
    logros: [
      'Diseñé proyectos de CCTV, control de acceso, asistencia y detección de incendios.',
      'Armé listas de equipos, esquemas de conexión y presupuestos, y capacité a los clientes.',
    ],
  },
];

export const habilidades: { grupo: string; items: string }[] = [
  { grupo: 'Lenguajes', items: 'Python, TypeScript, JavaScript, SQL, HTML, CSS. En formación: PHP' },
  { grupo: 'Backend e integraciones', items: 'Node.js, APIs REST, JSON-RPC, web scraping, pasarelas de pago, Odoo' },
  { grupo: 'IA y agentes', items: 'Claude Code: orquestación de agentes, subagentes, skills, plugins, hooks y MCP' },
  { grupo: 'Modelos de IA', items: 'Claude, OpenAI Codex, Gemini, Grok, DeepSeek; IA local con Ollama' },
  { grupo: 'Datos y herramientas', items: 'PostgreSQL, MySQL, Git, GitHub, Docker, Linux, Jira' },
  { grupo: 'Electrónica', items: 'Raspberry Pi, Arduino, PIC, PLC, CCTV, control de acceso, detección de incendios' },
  { grupo: 'Idiomas', items: 'Español nativo, inglés intermedio avanzado (B2)' },
];

export const educacion = [
  { titulo: 'Ingeniería en Electrónica', lugar: 'Universidad Nacional de Asunción, Facultad Politécnica', anio: '2022' },
  { titulo: 'Desarrollo Web Full Stack', lugar: 'IDT S.A.', anio: '2025 – 2026' },
];
