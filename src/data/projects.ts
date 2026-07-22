export interface Project {
  command: string;
  badges: string[];
  title: string;
  description: string;
  challenge: string;
  metrics?: string[];
  links?: { label: string; href: string }[];
}

export const projects: Project[] = [
  {
    command: 'cat ecosistema-iot.md',
    badges: ['Ecosistema IoT', 'Flutter', 'Flask', 'Smartwatch API'],
    title: 'Plataforma de Control de Acceso y Telemetría Distribuida',
    description:
      'Diseño e implementación de un sistema de extremo a extremo que integra hardware embebido (Arduino), un servidor web de procesamiento asíncrono y aplicaciones móviles/wearables sincronizadas en tiempo real.',
    challenge:
      'Sincronización de eventos de red de baja latencia mediante Streams asíncronos en el canal de datos del Smartwatch al Celular.',
    links: [{ label: 'Ver repositorio →', href: 'https://github.com/codehred/vital-track-mobile.git' }],
  },
  {
    command: 'cat nova-runner.md',
    badges: ['Phaser 3', 'TypeScript', 'Node.js / Express', 'JWT Auth', 'SQLite'],
    title: 'Nova Runner — Shooter Arcade Full Stack con Ranking Global',
    description:
      'Juego arcade espacial construido de punta a punta: motor de juego en Phaser 3 con física, colisiones y dificultad progresiva; API REST propia con autenticación JWT, contraseñas hasheadas y persistencia en SQLite; leaderboard global en tiempo real. Contenerizado con Docker y desplegado en producción (Render + Vercel).',
    challenge:
      'Coordinar transiciones de escena en Phaser sin condiciones de carrera entre el motor del juego y la capa DOM, eliminando estados de interfaz superpuestos entre pantallas.',
    metrics: ['9/9 tests de integración pasando (Jest + Supertest)', 'Backend y frontend desacoplados, cada uno desplegado de forma independiente'],
    links: [{ label: 'Ver demo en vivo →', href: 'https://nova-runner.vercel.app' }],
  },
  {
    command: 'cat acad-predictor.md',
    badges: ['Python', 'scikit-learn', 'Flask', 'SHAP', 'Data Science'],
    title: 'ACAD — Sistema Predictivo de Deserción Escolar Explicable',
    description:
      'Modelo de Machine Learning (Random Forest) para detección temprana de riesgo de deserción estudiantil, con explicabilidad vía SHAP para que cada predicción sea interpretable por personal académico no técnico. Aplicación web en Flask con dashboard interactivo (Tailwind CSS, Alpine.js, Chart.js). Presentado en ExpoCiencias Guerrero 2026.',
    challenge:
      'Calibración del umbral de clasificación (optimizado a 0.32 en vez del 0.5 por defecto) para priorizar recall sobre precisión, dado que el costo de no detectar a un estudiante en riesgo es mucho mayor que el de una falsa alarma.',
    metrics: ['96.2% de recall', '0.962 AUC-ROC', 'Evaluado sobre el UCI Student Performance Dataset'],
    links: [{ label: 'Ver repositorio →', href: 'https://github.com/codehred/acad-predictive-ai.git' }]
  },
];
