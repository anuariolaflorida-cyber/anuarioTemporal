import { GeneracionCierreItem, PerseveranciaData } from '../types';

export const INICIO_PORTADA_FOTO =
  'https://lh3.googleusercontent.com/d/1iCgtZ0QBkeTaPpiJP8Y5MVEprSMRxmRu';

export const INICIO_MENSAJE_PAULA_FOTO =
  'https://lh3.googleusercontent.com/d/1uRq1WAoVj2GSPY6aawL60GwdtJE4H3qQ';

export const GENERACIONES_CIERRE_DATA: GeneracionCierreItem[] = [
  {
    id: 'gen-preescolar-3',
    nivel: 'Preescolar',
    gradoCierre: '3°',
    titulo: '3° de Preescolar',
    subtitulo: 'Cierre de Etapa · Preescolar 2026',
    descripcion:
      'Generación que concluye sus primeros años de descubrimiento, juego y amistad para dar su gran salto hacia Primaria.',
    foto: 'https://lh3.googleusercontent.com/d/1WvtBAcysdn14LH49b7kLPDPXg6wdsdNr',
  },
  {
    id: 'gen-primaria-6',
    nivel: 'Primaria',
    gradoCierre: '6°',
    titulo: '6° de Primaria',
    subtitulo: 'Cierre de Etapa · Primaria 2026',
    descripcion:
      'Alumnos que cierran seis años de aprendizajes, valores y compañerismo inolvidables rumbo a Secundaria.',
    foto: 'https://lh3.googleusercontent.com/d/1cZkP-Q2O0icCFiELPMhg-fCVpGolkr8h',
  },
  {
    id: 'gen-secundaria-3',
    nivel: 'Secundaria',
    gradoCierre: '3°',
    titulo: '3° de Secundaria',
    subtitulo: 'Cierre de Etapa · Secundaria 2026',
    descripcion:
      'Jóvenes que culminan una etapa de crecimiento, ciencia y liderazgo listos para los retos del bachillerato.',
    foto: 'https://lh3.googleusercontent.com/d/1uf1zUEy8G7YPx6_m_meIuNb0x0Hh1eMH',
  },
  {
    id: 'gen-preparatoria-6',
    nivel: 'Preparatoria',
    gradoCierre: '6°',
    titulo: '6° de Preparatoria',
    subtitulo: 'Generación Graduada · 2026',
    descripcion:
      'Graduados que culminan su trayectoria escolar en el Colegio La Florida con convicción y horizonte universitario.',
    foto: 'https://lh3.googleusercontent.com/d/1lTI1L7bh7Rymxj4NRoj_oCBPUX7Nemd6',
    esGraduacion: true,
  },
];

export const PERSEVERANCIA_DATA: PerseveranciaData = {
  titulo: 'Perseverancia Escolar',
  subtitulo: 'Toda una Vida en el Colegio La Florida',
  descripcion:
    'Reconocimiento especial a los alumnos que han caminado junto a nuestra comunidad educativa desde pequeños, construyendo su historia escolar generación tras generación.',
  foto: '/assets/eventos/perseverancia-miniatura.jpg',
  videoDriveId: '17IZr4nOO1q_-PgucDZ81R3bEiMouZbcl',
  alumnos: [],
};
