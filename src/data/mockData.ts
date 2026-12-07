import { Persona, VideoHito } from '../types';
import { ESTUDIANTES_OFICIALES } from './estudiantesData';
import { COLABORADORES_OFICIALES } from './colaboradoresData';

export const ESTADISTICAS_COLEGIO = {
  totalAlumnos: 909,
  totalColaboradores: 156,
  generacion: '2025 - 2026',
  aniversario: '58 Años de Excelencia Educativa',
  gruposTotales: 39,
  alumnosPorNivel: {
    Preescolar: 123,
    Primaria: 408,
    Secundaria: 224,
    Preparatoria: 154,
  },
  personalPorArea: {
    'Administración y Departamentos': 22,
    'Profesores Preescolar': 10,
    'Profesores Primaria': 18,
    'Profesores Secundaria': 31,
    'Profesores Preparatoria': 40,
    'Actividades Extraescolares': 13,
    Mantenimiento: 22,
  }
};

export const PERSONAS_MOCK: Persona[] = [
  // ==========================================
  // COLABORADORES OFICIALES 2025-2026 (156)
  // ==========================================
  ...COLABORADORES_OFICIALES,

  // ==========================================
  // ALUMNOS OFICIALES 2025-2026 (909 ESTUDIANTES)
  // ==========================================
  ...ESTUDIANTES_OFICIALES
];

export const VIDEOS_HITOS_MOCK: VideoHito[] = [
  {
    id: "evt-independencia",
    titulo: "Acto cívico Independencia de México y mañanita mexicana",
    categoria: "Actos Cívicos",
    fecha: "Septiembre, 2025",
    thumbnail: "/assets/eventos/evt-independencia.jpg",
    driveId: "1ywfI4WZKOUAiNzKc1IUBF0kzKQMgI7YJ",
    descripcion: "Conmemoración del inicio de la Independencia de México con ceremonia cívica, honores a la bandera y alegre convivencia en nuestra tradicional Mañanita Mexicana.",
    protagonistas: "Comunidad Educativa Colegio La Florida"
  },
  {
    id: "evt-santa-teresa",
    titulo: "Santa Teresa de Jesús, anuncio y pregón.",
    categoria: "Pastoral",
    fecha: "Octubre, 2025",
    thumbnail: "/assets/eventos/evt-santa-teresa.jpg",
    driveId: "1UVHFw6W_0keR3Jv5DTnhpcr4AP-SOYqy",
    descripcion: "Celebración teresiana con el tradicional anuncio y pregón en honor a Santa Teresa de Jesús, compartiendo nuestra espiritualidad y alegría en comunidad.",
    protagonistas: "Hermanas Teresianas, Alumnos y Docentes"
  },
  {
    id: "evt-revolucion",
    titulo: "Acto cívico Revolución Mexicana",
    categoria: "Actos Cívicos",
    fecha: "Noviembre, 2025",
    thumbnail: "/assets/eventos/evt-revolucion.jpg",
    driveId: "1hoJDiNsTd3cCVQMWAdSO8cujgFmuN6_G",
    descripcion: "Ceremonia cívica conmemorativa del 20 de noviembre en recuerdo de la Revolución Mexicana, con participación artística y deportiva de nuestros alumnos.",
    protagonistas: "Alumnos de Todas las Secciones y Claustro Docente"
  },
  {
    id: "evt-navidad",
    titulo: "Navidad",
    categoria: "Festivales",
    fecha: "Diciembre, 2025",
    thumbnail: "/assets/eventos/evt-navidad.jpg",
    driveId: "1YNRm6LxDXH91SNl7jesr_0qzlyIDVa-_",
    descripcion: "Celebración navideña 2025 del Colegio La Florida llena de villancicos, mensajes de esperanza y convivencia entre familias y estudiantes.",
    protagonistas: "Comunidad Escolar y Familias La Florida"
  },
  {
    id: "evt-bandera",
    titulo: "Acto cívico día de la bandera",
    categoria: "Actos Cívicos",
    fecha: "Febrero, 2026",
    thumbnail: "/assets/eventos/evt-bandera.jpg",
    driveId: "1C0E8o772gWlZaUOwpOy7TkgKyDNP-RA3",
    descripcion: "Solemne ceremonia cívica del 24 de febrero dedicada a nuestro Lábaro Patrio, fortaleciendo el respeto y los valores cívicos en el colegio.",
    protagonistas: "Escolta Escolar, Alumnos y Profesores"
  },
  {
    id: "evt-coalte",
    titulo: "Coalte elecciones y debate",
    categoria: "Vida Escolar",
    fecha: "Ciclo 2025 – 2026",
    thumbnail: "/assets/eventos/evt-coalte.jpg",
    driveId: "1KNfeXCeVZTIkyXGofWpVplOOIC9fPFHW",
    descripcion: "Jornada democrática estudiantil con el debate de propuestas, presentaciones de planillas y elecciones del Consejo de Alumnos (COALTE).",
    protagonistas: "Candidatos COALTE y Alumnado"
  },
  {
    id: "evt-fraternidad",
    titulo: "Fraternidad en campaña",
    categoria: "Vida Escolar",
    fecha: "Ciclo 2025 – 2026",
    thumbnail: "/assets/eventos/evt-fraternidad.jpg",
    driveId: "1yHo6icYXDtvnLQ_qhpdFDb9NuA_GEua7",
    descripcion: "Testimonio de solidaridad, empatía y compromiso social a través de la campaña Fraternidad en Campaña junto a nuestra comunidad educativa.",
    protagonistas: "Alumnos, Pastoral y Familias La Florida"
  },
  {
    id: "evt-san-enrique",
    titulo: "San Enrique",
    categoria: "Pastoral",
    fecha: "Ciclo 2025 – 2026",
    thumbnail: "/assets/eventos/evt-san-enrique.jpg",
    driveId: "1Nf85GV4Ig85PTPRVan1XwkZ-BV-lJlPH",
    descripcion: "Momentos especiales dedicados a San Enrique de Ossó, recordando su legado teresiano y su mensaje formativo para nuestras generaciones.",
    protagonistas: "Comunidad Teresiana Colegio La Florida"
  }
];

export const HITOS_CRONOLOGICOS = [
  {
    mes: "Agosto 2025",
    titulo: "Bienvenida al Ciclo 2025-2026",
    descripcion: "Recepción de más de 910 alumnos y estreno del nuevo Laboratorio de Innovación Maker y Realidad Virtual."
  },
  {
    mes: "Octubre 2025",
    titulo: "58 Aniversario y Kermés Tradicional",
    descripcion: "Más de 2,500 asistentes en la gran fiesta de la familia Florida con juegos mecánicos, comida típica y talentos."
  },
  {
    mes: "Diciembre 2025",
    titulo: "Gala Navideña Monumental y Campaña Solidaria",
    descripcion: "Recaudación de más de 1,200 juguetes y despensas para comunidades vulnerables por parte de Pastoral y Coalte."
  },
  {
    mes: "Febrero 2026",
    titulo: "Viaje de Generación y Congreso de Liderazgo",
    descripcion: "Alumnos de último año vivieron jornadas de integración y retos en el caribe mexicano."
  },
  {
    mes: "Mayo 2026",
    titulo: "Campeones de la Copa Intercolegial",
    descripcion: "Primer lugar general en el medallero deportivo intercolegial en fútbol, básquetbol y natación."
  },
  {
    mes: "Junio 2026",
    titulo: "Clausura y Magna Graduación",
    descripcion: "Despedida triunfal de la Generación 2026 con misa de acción de gracias y cena de gala."
  }
];
