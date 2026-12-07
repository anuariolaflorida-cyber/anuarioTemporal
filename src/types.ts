export type TipoPersona = 'Alumno' | 'Staff' | 'Directivo' | 'Padre' | 'Coalte';

export type SeccionAcademica = 'Preescolar' | 'Primaria' | 'Secundaria' | 'Preparatoria';

export type SubseccionInstitucional =
  | 'Coordinación General'
  | 'Administración y Departamentos'
  | 'Profesores'
  | 'Actividades Extraescolares'
  | 'Mantenimiento'
  | 'COALTE'
  | 'Asociación de Padres de Familia'
  | 'Hermanas Teresianas';

export interface VocaliaGrupo {
  id: string;
  vocalia: string;
  nombres: string;
  foto: string;
}

export interface MesaDirectivaFamilia {
  id: string;
  cargo: string;
  familia: string;
  padres: string;
  hijos: string;
  foto: string;
}

export interface MesaDirectivaData {
  titulo: string;
  subtitulo: string;
  descripcion: string;
  fotoGrupal: string;
  familias: MesaDirectivaFamilia[];
}

export interface CoordinacionGeneralIntegrante {
  nombre: string;
  cargo: string;
}

export interface CoordinacionGeneralData {
  titulo: string;
  subtitulo: string;
  foto: string;
  integrantesTexto: string;
  integrantes: CoordinacionGeneralIntegrante[];
}

export interface CoalteIntegrante {
  nombre: string;
  apellidos: string;
  cargo: string;
}

export interface CoalteData {
  titulo: string;
  subtitulo: string;
  descripcion: string;
  foto: string;
  integrantes: CoalteIntegrante[];
}

export interface ComunidadHermanasData {
  titulo: string;
  subtitulo: string;
  foto: string;
  pieDeFoto: string;
  filas: {
    etiqueta: string;
    nombres: string;
  }[];
}

export interface Persona {
  id: number;
  nombre: string;
  apellido?: string;
  seccion: 'Preescolar' | 'Primaria' | 'Secundaria' | 'Preparatoria' | 'Institucional';
  subseccionInstitucional?: SubseccionInstitucional;
  grado?: string;
  grupo: string;
  foto: string;
  tipo: TipoPersona;
  frase?: string;
  cargo?: string;
  apodo?: string;
  antiguedad?: string; // Ej. "Desde Kínder 1", "12 años en el colegio"
  hobbies?: string[];
  materias?: string[];
  metaFutura?: string;
  recuerdoFavorito?: string;
  reconocimiento?: string;
  emailContacto?: string;
}

export interface ProfesorGrupo {
  id: string | number;
  nombre: string;
  rol: 'Profesor Titular' | 'Co-Titular' | 'Profesor de Inglés' | 'Asesora de Grupo' | 'Profesor Adjunto' | string;
  foto: string;
  materia?: string;
  antiguedad?: string;
}

export interface GrupoDetalle {
  id: string;
  seccion: SeccionAcademica;
  grado: string;
  grupo: string; // e.g. "6° A"
  nombreGrupo: string; // e.g. "Preparatoria 6° A"
  fotoGrupal: string;
  lema?: string;
  profesores: ProfesorGrupo[];
}

export interface VideoHito {
  id: string;
  titulo: string;
  categoria:
    | 'Actos Cívicos'
    | 'Festivales'
    | 'Vida Escolar'
    | 'Pastoral'
    | 'Graduaciones'
    | 'Deportes'
    | 'Viajes'
    | 'Institucional';
  fecha: string;
  duracion?: string;
  thumbnail: string;
  driveId?: string;
  youtubeId?: string;
  descripcion: string;
  protagonistas: string;
  vistas?: number;
}

export interface GeneracionCierreItem {
  id: string;
  nivel: SeccionAcademica;
  gradoCierre: string;
  titulo: string;
  subtitulo: string;
  descripcion: string;
  foto: string;
  esGraduacion?: boolean;
}

export interface PerseveranciaData {
  titulo: string;
  subtitulo: string;
  descripcion: string;
  foto: string;
  videoDriveId?: string;
  alumnos: { nombre: string; detalle?: string }[];
}

export interface FiltrosBusqueda {
  busqueda: string;
  seccionActiva: 
    | 'inicio'
    | 'preescolar'
    | 'primaria'
    | 'secundaria'
    | 'preparatoria'
    | 'generaciones'
    | 'institucional'
    | 'videos'
    | 'estadisticas'
    | 'favoritos';
  nivelAcademico: SeccionAcademica;
  gradoSeleccionado: string; // "Todos" | "1°" | "2°" etc.
  grupoSeleccionado: string; // "Todos" | "A" | "B" | "C"
  subseccionInstSeleccionada: SubseccionInstitucional | 'Todos';
  categoriaVideoSeleccionada: string;
  modoVista: 'clasico' | 'mosaico' | 'tarjetas';
}
