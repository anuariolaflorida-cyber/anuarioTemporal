import React, { useState, useEffect, useMemo } from 'react';
import {
  Persona,
  SubseccionInstitucional,
  FiltrosBusqueda,
  VocaliaGrupo,
  MesaDirectivaFamilia,
} from '../types';
import {
  COALTE_DATA,
  COORDINACION_GENERAL_DATA,
  MESA_DIRECTIVA_DATA,
  VOCALIAS_PADRES_FAMILIA,
  HERMANAS_TERESIANAS_DATA,
} from '../data/institucionalData';
import {
  normalizePhotoUrl,
  getGoogleDriveFallbackUrl,
  getGoogleDriveDirectViewUrl,
} from '../lib/imageUtils';
import {
  Building2,
  Briefcase,
  Users,
  Wrench,
  Star,
  Award,
  ChevronRight,
  Quote,
  Camera,
  Maximize2,
  X,
  Heart,
  GraduationCap,
} from 'lucide-react';

interface InstitutionalSectionProps {
  colaboradores: Persona[];
  filtros: FiltrosBusqueda;
  setFiltros: React.Dispatch<React.SetStateAction<FiltrosBusqueda>>;
  onSelectPersona: (persona: Persona) => void;
  favoritosIds: number[];
  onToggleFavorito: (id: number) => void;
}

interface LightboxPhoto {
  src: string;
  rawUrl: string;
  titulo: string;
  subtitulo: string;
  descripcion: string;
  isLocalAsset?: boolean;
}

type ProfesorNivelFiltro = 'Todos' | 'Preescolar' | 'Primaria' | 'Secundaria' | 'Preparatoria';

const PROFESOR_NIVELES: ProfesorNivelFiltro[] = [
  'Todos',
  'Preescolar',
  'Primaria',
  'Secundaria',
  'Preparatoria',
];

const SUBSECCIONES_CONFIG: {
  id: SubseccionInstitucional | 'Todos';
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  descripcion: string;
}[] = [
  {
    id: 'Todos',
    label: 'Todos los Colaboradores',
    icon: Users,
    descripcion:
      'Coordinación General, Administración y Departamentos, Profesores por sección, Actividades Extraescolares, Mantenimiento, Familias y Hermanas Teresianas.',
  },
  {
    id: 'Coordinación General',
    label: 'Coordinación General',
    icon: Building2,
    descripcion:
      'Equipo de Dirección y Coordinación General que acompaña la misión educativa, pastoral y administrativa del colegio.',
  },
  {
    id: 'Administración y Departamentos',
    label: 'Administración y Departamentos',
    icon: Briefcase,
    descripcion:
      'Gestión administrativa, admisiones, tecnología, capellanía, educación en la fe, médico escolar, área social y comunicación.',
  },
  {
    id: 'Profesores',
    label: 'Profesores',
    icon: GraduationCap,
    descripcion:
      'Claustro docente y coordinaciones académicas de Preescolar, Primaria, Secundaria y Preparatoria.',
  },
  {
    id: 'Actividades Extraescolares',
    label: 'Actividades Extraescolares',
    icon: Award,
    descripcion:
      'Coordinación deportiva y cultural, entrenadores y talleres artísticos del colegio.',
  },
  {
    id: 'Mantenimiento',
    label: 'Mantenimiento',
    icon: Wrench,
    descripcion:
      'Equipo de intendencia y vigilancia que cuida nuestras instalaciones y seguridad día a día.',
  },
  {
    id: 'COALTE',
    label: 'COALTE',
    icon: Star,
    descripcion:
      'Consejo de Alumnos La Florida: representantes estudiantiles en liderazgo, cultura, deporte, ecología e identidad teresiana.',
  },
  {
    id: 'Asociación de Padres de Familia',
    label: 'Asociación de Padres de Familia',
    icon: Users,
    descripcion:
      'Mesa Directiva y Vocales por grupo que fortalecen el vínculo entre las familias y el colegio.',
  },
  {
    id: 'Hermanas Teresianas',
    label: 'Hermanas Teresianas',
    icon: Heart,
    descripcion:
      'Comunidad de Hermanas Teresianas, guía espiritual y testimonio vivo de nuestra misión educativa.',
  },
];

interface ProtectedGalleryImageProps {
  rawUrl: string;
  alt: string;
  isLocalAsset?: boolean;
  className?: string;
  fallbackLabel?: string;
}

const ProtectedGalleryImage: React.FC<ProtectedGalleryImageProps> = ({
  rawUrl,
  alt,
  isLocalAsset = false,
  className = 'w-full h-full object-cover',
  fallbackLabel,
}) => {
  const [src, setSrc] = useState<string>(() => {
    const trimmed = (rawUrl || '').trim();
    if (!trimmed) return '';
    return isLocalAsset ? trimmed : normalizePhotoUrl(trimmed);
  });
  const [attempt, setAttempt] = useState<number>(0);
  const [failed, setFailed] = useState<boolean>(() => !(rawUrl || '').trim());

  useEffect(() => {
    const trimmed = (rawUrl || '').trim();
    if (!trimmed) {
      setSrc('');
      setFailed(true);
      return;
    }
    setSrc(isLocalAsset ? trimmed : normalizePhotoUrl(trimmed));
    setAttempt(0);
    setFailed(false);
  }, [rawUrl, isLocalAsset]);

  const handleError = () => {
    if (isLocalAsset) {
      setFailed(true);
      return;
    }

    if (attempt === 0) {
      setAttempt(1);
      const fallback = getGoogleDriveFallbackUrl(rawUrl);
      if (fallback !== src && !fallback.includes('unsplash')) {
        setSrc(fallback);
        return;
      }
    } else if (attempt === 1) {
      setAttempt(2);
      const direct = getGoogleDriveDirectViewUrl(rawUrl);
      if (direct !== src && !direct.includes('unsplash')) {
        setSrc(direct);
        return;
      }
    }
    setFailed(true);
  };

  if (failed || !src) {
    return (
      <div className="w-full h-full min-h-[180px] bg-gradient-to-br from-slate-100 via-slate-50 to-amber-50/40 flex flex-col items-center justify-center p-4 text-center select-none">
        <Users className="w-8 h-8 text-slate-400 mb-2" />
        <span className="text-xs font-serif font-semibold text-[#0B2447]">
          {fallbackLabel || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      onError={handleError}
      referrerPolicy="no-referrer"
      draggable={false}
      onDragStart={(e) => e.preventDefault()}
      className={`${className} pointer-events-none select-none`}
    />
  );
};

const getInitials = (nombre: string, apellido?: string): string => {
  const first = (nombre || '').trim().charAt(0).toUpperCase();
  const last = (apellido || '').trim().charAt(0).toUpperCase();
  return `${first}${last}` || 'CF';
};

const CollaboratorPortrait: React.FC<{
  colab: Persona;
}> = ({ colab }) => {
  const [src, setSrc] = useState<string>(() => {
    const raw = (colab.foto || '').trim();
    return raw ? normalizePhotoUrl(raw) : '';
  });
  const [attempt, setAttempt] = useState<number>(0);
  const [failed, setFailed] = useState<boolean>(() => !(colab.foto || '').trim());

  useEffect(() => {
    const raw = (colab.foto || '').trim();
    if (!raw) {
      setSrc('');
      setFailed(true);
      return;
    }
    setSrc(normalizePhotoUrl(raw));
    setAttempt(0);
    setFailed(false);
  }, [colab.foto]);

  const handleError = () => {
    if (attempt === 0) {
      setAttempt(1);
      const fallback = getGoogleDriveFallbackUrl(colab.foto);
      if (fallback !== src && !fallback.includes('unsplash')) {
        setSrc(fallback);
        return;
      }
    } else if (attempt === 1) {
      setAttempt(2);
      const direct = getGoogleDriveDirectViewUrl(colab.foto);
      if (direct !== src && !direct.includes('unsplash')) {
        setSrc(direct);
        return;
      }
    }
    setFailed(true);
  };

  if (failed || !src) {
    const initials = getInitials(colab.nombre, colab.apellido);
    return (
      <div className="w-full h-full bg-gradient-to-br from-[#0f172a] via-[#1e293b] to-[#0f172a] flex flex-col items-center justify-center p-4 text-center select-none">
        <div className="w-16 h-16 rounded-2xl bg-[#d97706]/20 border border-[#d97706]/50 flex items-center justify-center mb-2">
          <span className="font-['Poppins'] font-bold text-xl text-[#fef3c7] tracking-wider">
            {initials}
          </span>
        </div>
        <span className="text-[10px] font-semibold uppercase tracking-widest text-slate-300">
          {colab.grupo}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={`${colab.nombre}${colab.apellido ? ` ${colab.apellido}` : ''}`}
      onError={handleError}
      referrerPolicy="no-referrer"
      draggable={false}
      onDragStart={(e) => e.preventDefault()}
      className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500 pointer-events-none select-none"
    />
  );
};

export const InstitutionalSection: React.FC<InstitutionalSectionProps> = ({
  colaboradores,
  filtros,
  setFiltros,
  onSelectPersona,
  favoritosIds,
  onToggleFavorito,
}) => {
  const [lightboxPhoto, setLightboxPhoto] = useState<LightboxPhoto | null>(null);
  const [profesorNivelFiltro, setProfesorNivelFiltro] = useState<ProfesorNivelFiltro>('Todos');

  const subseccionActiva = filtros.subseccionInstSeleccionada;
  const configActual =
    SUBSECCIONES_CONFIG.find((c) => c.id === subseccionActiva) ||
    SUBSECCIONES_CONFIG[0];

  useEffect(() => {
    if (!lightboxPhoto) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxPhoto(null);
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [lightboxPhoto]);

  const colaboradoresFiltrados = useMemo(() => {
    if (subseccionActiva === 'Todos') return colaboradores;
    const bySub = colaboradores.filter(
      (c) => c.subseccionInstitucional === subseccionActiva
    );
    if (subseccionActiva === 'Profesores' && profesorNivelFiltro !== 'Todos') {
      return bySub.filter((c) => c.grupo === profesorNivelFiltro);
    }
    return bySub;
  }, [colaboradores, subseccionActiva, profesorNivelFiltro]);

  // Grouped teams for organized display by department
  const gruposPorDepartamento = useMemo(() => {
    const sections: { id: string; title: string; subtitle: string; items: Persona[] }[] = [];

    if (subseccionActiva === 'Todos') {
      const admin = colaboradoresFiltrados.filter(
        (c) => c.subseccionInstitucional === 'Administración y Departamentos'
      );
      if (admin.length > 0) {
        sections.push({
          id: 'dept-admin',
          title: 'Administración y Departamentos',
          subtitle: 'Equipo administrativo, coordinación y servicios escolares',
          items: admin,
        });
      }

      const nivelesProf: { key: string; label: string }[] = [
        { key: 'Preescolar', label: 'Profesores · Preescolar (Jardín de Niños)' },
        { key: 'Primaria', label: 'Profesores · Primaria' },
        { key: 'Secundaria', label: 'Profesores · Secundaria' },
        { key: 'Preparatoria', label: 'Profesores · Preparatoria' },
      ];
      for (const niv of nivelesProf) {
        const items = colaboradoresFiltrados.filter(
          (c) => c.subseccionInstitucional === 'Profesores' && c.grupo === niv.key
        );
        if (items.length > 0) {
          sections.push({
            id: `dept-prof-${niv.key.toLowerCase()}`,
            title: niv.label,
            subtitle: `Claustro docente y coordinación de ${niv.key}`,
            items,
          });
        }
      }

      const extra = colaboradoresFiltrados.filter(
        (c) => c.subseccionInstitucional === 'Actividades Extraescolares'
      );
      if (extra.length > 0) {
        sections.push({
          id: 'dept-extra',
          title: 'Actividades Extraescolares',
          subtitle: 'Deportes, música, danza y talleres formativos',
          items: extra,
        });
      }

      const mant = colaboradoresFiltrados.filter(
        (c) => c.subseccionInstitucional === 'Mantenimiento'
      );
      if (mant.length > 0) {
        sections.push({
          id: 'dept-mant',
          title: 'Mantenimiento',
          subtitle: 'Personal de intendencia y vigilancia',
          items: mant,
        });
      }
    } else if (subseccionActiva === 'Profesores' && profesorNivelFiltro === 'Todos') {
      const nivelesProf: { key: string; label: string }[] = [
        { key: 'Preescolar', label: 'Profesores · Preescolar (Jardín de Niños)' },
        { key: 'Primaria', label: 'Profesores · Primaria' },
        { key: 'Secundaria', label: 'Profesores · Secundaria' },
        { key: 'Preparatoria', label: 'Profesores · Preparatoria' },
      ];
      for (const niv of nivelesProf) {
        const items = colaboradoresFiltrados.filter((c) => c.grupo === niv.key);
        if (items.length > 0) {
          sections.push({
            id: `prof-${niv.key.toLowerCase()}`,
            title: niv.label,
            subtitle: `Equipo docente de ${niv.key}`,
            items,
          });
        }
      }
    } else if (colaboradoresFiltrados.length > 0) {
      const title =
        subseccionActiva === 'Profesores'
          ? `Profesores · ${profesorNivelFiltro}`
          : subseccionActiva;
      sections.push({
        id: `dept-${subseccionActiva}`,
        title,
        subtitle: configActual.descripcion,
        items: colaboradoresFiltrados,
      });
    }

    return sections;
  }, [colaboradoresFiltrados, subseccionActiva, profesorNivelFiltro, configActual.descripcion]);

  const coordinacionCoincideBusqueda = useMemo(() => {
    const term = filtros.busqueda.trim().toLowerCase();
    if (!term) return true;
    if ('coordinación general'.includes(term) || 'coordinacion general'.includes(term)) {
      return true;
    }
    return COORDINACION_GENERAL_DATA.integrantes.some(
      (i) =>
        i.nombre.toLowerCase().includes(term) ||
        i.cargo.toLowerCase().includes(term)
    );
  }, [filtros.busqueda]);

  const mesaFamiliasFiltradas = useMemo(() => {
    const term = filtros.busqueda.trim().toLowerCase();
    if (!term) return MESA_DIRECTIVA_DATA.familias;
    return MESA_DIRECTIVA_DATA.familias.filter(
      (f) =>
        f.cargo.toLowerCase().includes(term) ||
        f.familia.toLowerCase().includes(term) ||
        f.padres.toLowerCase().includes(term) ||
        f.hijos.toLowerCase().includes(term)
    );
  }, [filtros.busqueda]);

  const coalteCoincideBusqueda = useMemo(() => {
    const term = filtros.busqueda.trim().toLowerCase();
    if (!term) return true;
    if ('coalte'.includes(term) || 'consejo de alumnos'.includes(term)) {
      return true;
    }
    return COALTE_DATA.integrantes.some(
      (i) =>
        i.nombre.toLowerCase().includes(term) ||
        i.apellidos.toLowerCase().includes(term) ||
        i.cargo.toLowerCase().includes(term)
    );
  }, [filtros.busqueda]);

  const coalteIntegrantesFiltrados = useMemo(() => {
    const term = filtros.busqueda.trim().toLowerCase();
    if (!term || 'coalte'.includes(term) || 'consejo de alumnos'.includes(term)) {
      return COALTE_DATA.integrantes;
    }
    return COALTE_DATA.integrantes.filter(
      (i) =>
        i.nombre.toLowerCase().includes(term) ||
        i.apellidos.toLowerCase().includes(term) ||
        i.cargo.toLowerCase().includes(term)
    );
  }, [filtros.busqueda]);

  const vocaliasFiltradas = useMemo(() => {
    const term = filtros.busqueda.trim().toLowerCase();
    if (!term) return VOCALIAS_PADRES_FAMILIA;
    return VOCALIAS_PADRES_FAMILIA.filter(
      (v) =>
        v.vocalia.toLowerCase().includes(term) ||
        v.nombres.toLowerCase().includes(term)
    );
  }, [filtros.busqueda]);

  const getTabCount = (id: SubseccionInstitucional | 'Todos'): number => {
    if (id === 'Todos') return colaboradores.length;
    if (id === 'Coordinación General')
      return COORDINACION_GENERAL_DATA.integrantes.length;
    if (id === 'COALTE') return COALTE_DATA.integrantes.length;
    if (id === 'Asociación de Padres de Familia')
      return MESA_DIRECTIVA_DATA.familias.length + VOCALIAS_PADRES_FAMILIA.length;
    if (id === 'Hermanas Teresianas') return 18;
    return colaboradores.filter((c) => c.subseccionInstitucional === id).length;
  };

  const getProfesorLevelCount = (nivel: ProfesorNivelFiltro): number => {
    const profs = colaboradores.filter((c) => c.subseccionInstitucional === 'Profesores');
    if (nivel === 'Todos') return profs.length;
    return profs.filter((c) => c.grupo === nivel).length;
  };

  const openCoalteLightbox = () => {
    if (!COALTE_DATA.foto.trim()) return;
    setLightboxPhoto({
      src: normalizePhotoUrl(COALTE_DATA.foto),
      rawUrl: COALTE_DATA.foto,
      titulo: COALTE_DATA.titulo,
      subtitulo: COALTE_DATA.subtitulo,
      descripcion: COALTE_DATA.descripcion,
      isLocalAsset: false,
    });
  };

  const openCoordinacionLightbox = () => {
    setLightboxPhoto({
      src: normalizePhotoUrl(COORDINACION_GENERAL_DATA.foto),
      rawUrl: COORDINACION_GENERAL_DATA.foto,
      titulo: COORDINACION_GENERAL_DATA.titulo,
      subtitulo: COORDINACION_GENERAL_DATA.subtitulo,
      descripcion: COORDINACION_GENERAL_DATA.integrantesTexto,
      isLocalAsset: false,
    });
  };

  const openMesaDirectivaGrupalLightbox = () => {
    setLightboxPhoto({
      src: normalizePhotoUrl(MESA_DIRECTIVA_DATA.fotoGrupal),
      rawUrl: MESA_DIRECTIVA_DATA.fotoGrupal,
      titulo: MESA_DIRECTIVA_DATA.titulo,
      subtitulo: MESA_DIRECTIVA_DATA.subtitulo,
      descripcion: MESA_DIRECTIVA_DATA.descripcion,
      isLocalAsset: false,
    });
  };

  const openMesaFamiliaLightbox = (item: MesaDirectivaFamilia) => {
    setLightboxPhoto({
      src: normalizePhotoUrl(item.foto),
      rawUrl: item.foto,
      titulo: `${item.cargo} · ${item.familia}`,
      subtitulo: 'Mesa Directiva · Asociación de Padres de Familia 2025 – 2026',
      descripcion: `Padres de familia: ${item.padres} · Hijos: ${item.hijos}`,
      isLocalAsset: false,
    });
  };

  const openVocaliaLightbox = (item: VocaliaGrupo) => {
    setLightboxPhoto({
      src: normalizePhotoUrl(item.foto),
      rawUrl: item.foto,
      titulo: `Vocalía · ${item.vocalia}`,
      subtitulo: 'Asociación de Padres de Familia · Ciclo 2025 – 2026',
      descripcion: item.nombres,
      isLocalAsset: false,
    });
  };

  const openHermanasLightbox = () => {
    setLightboxPhoto({
      src: HERMANAS_TERESIANAS_DATA.foto,
      rawUrl: HERMANAS_TERESIANAS_DATA.foto,
      titulo: HERMANAS_TERESIANAS_DATA.titulo,
      subtitulo: HERMANAS_TERESIANAS_DATA.subtitulo,
      descripcion: HERMANAS_TERESIANAS_DATA.pieDeFoto,
      isLocalAsset: true,
    });
  };

  const renderCoordinacionGeneralBlock = () => (
    <section
      id="dept-coordinacion-general"
      className="bg-white border border-slate-200/90 rounded-3xl overflow-hidden shadow-xs"
    >
      <div className="p-5 sm:p-7 border-b border-slate-100 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-widest text-[#8B7322]">
            {COORDINACION_GENERAL_DATA.subtitulo}
          </p>
          <h3 className="font-['Poppins'] font-bold text-xl sm:text-2xl text-[#0f172a] mt-0.5">
            {COORDINACION_GENERAL_DATA.titulo}
          </h3>
        </div>
        <div className="flex items-center gap-2 self-start sm:self-auto shrink-0">
          <span className="text-xs font-bold text-[#d97706] bg-[#fef3c7] px-3 py-1 rounded-full border border-[#d97706]/30">
            {COORDINACION_GENERAL_DATA.integrantes.length} integrantes
          </span>
          <button
            type="button"
            onClick={openCoordinacionLightbox}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs font-semibold text-[#0B2447] transition-colors"
          >
            <Maximize2 className="w-3.5 h-3.5 text-[#8B7322]" />
            <span>Ampliar foto</span>
          </button>
        </div>
      </div>

      {/* Large Group Photo */}
      <div className="bg-slate-50 p-4 sm:p-6 lg:p-8 border-b border-slate-200">
        <button
          type="button"
          onClick={openCoordinacionLightbox}
          className="block w-full max-w-5xl mx-auto rounded-xl overflow-hidden border border-slate-200 bg-white shadow-sm photo-protected-wrapper relative group cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0B2447]"
          title="Ampliar fotografía de Coordinación General"
        >
          <ProtectedGalleryImage
            rawUrl={COORDINACION_GENERAL_DATA.foto}
            alt="Coordinación General - Colegio La Florida"
            fallbackLabel="Coordinación General"
            className="w-full h-auto max-h-[600px] object-contain mx-auto block"
          />
          <div className="photo-protected-overlay" />
          <span className="absolute bottom-3 right-3 z-20 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0B2447]/85 text-white text-xs font-medium opacity-0 group-hover:opacity-100 transition-opacity">
            <Maximize2 className="w-3.5 h-3.5" />
            <span>Ver fotografía completa</span>
          </span>
        </button>
      </div>

      {/* Integrantes below the photo */}
      <div className="p-5 sm:p-7 space-y-4">
        <p className="text-[11px] font-bold uppercase tracking-widest text-[#8B7322]">
          Integrantes de Coordinación General
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {COORDINACION_GENERAL_DATA.integrantes.map((integrante) => (
            <div
              key={integrante.nombre}
              className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 flex flex-col justify-between space-y-1.5"
            >
              <h4 className="font-['Poppins'] text-sm font-bold text-[#0f172a] leading-snug">
                {integrante.nombre}
              </h4>
              <p className="text-xs font-semibold text-[#8B7322] bg-[#fef3c7]/70 border border-[#d97706]/20 rounded-md px-2 py-1 leading-snug w-fit">
                {integrante.cargo}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );

  const renderCoalteBlock = () => {
    const hasFoto = Boolean(COALTE_DATA.foto.trim());
    return (
      <section
        id="dept-coalte"
        className="bg-white border border-slate-200/90 rounded-3xl overflow-hidden shadow-xs"
      >
        <div className="p-5 sm:p-7 border-b border-slate-100 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-widest text-[#8B7322]">
              {COALTE_DATA.subtitulo}
            </p>
            <h3 className="font-['Poppins'] font-bold text-xl sm:text-2xl text-[#0f172a] mt-0.5">
              {COALTE_DATA.titulo}
            </h3>
            <p className="text-xs text-slate-500 mt-1 max-w-2xl">
              {COALTE_DATA.descripcion}
            </p>
          </div>
          <div className="flex items-center gap-2 self-start sm:self-auto shrink-0">
            <span className="text-xs font-bold text-[#d97706] bg-[#fef3c7] px-3 py-1 rounded-full border border-[#d97706]/30">
              {COALTE_DATA.integrantes.length} integrantes
            </span>
            {hasFoto && (
              <button
                type="button"
                onClick={openCoalteLightbox}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs font-semibold text-[#0B2447] transition-colors"
              >
                <Maximize2 className="w-3.5 h-3.5 text-[#8B7322]" />
                <span>Ampliar foto</span>
              </button>
            )}
          </div>
        </div>

        {/* Group Photo First */}
        <div className="bg-slate-50 p-4 sm:p-6 lg:p-8 border-b border-slate-200">
          {hasFoto ? (
            <button
              type="button"
              onClick={openCoalteLightbox}
              className="block w-full max-w-5xl mx-auto rounded-xl overflow-hidden border border-slate-200 bg-white shadow-sm photo-protected-wrapper relative group cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0B2447]"
              title="Ampliar fotografía de COALTE"
            >
              <ProtectedGalleryImage
                rawUrl={COALTE_DATA.foto}
                alt="Fotografía grupal de COALTE - Colegio La Florida"
                fallbackLabel="COALTE · Consejo de Alumnos"
                className="w-full h-auto max-h-[600px] object-contain mx-auto block"
              />
              <div className="photo-protected-overlay" />
              <span className="absolute bottom-3 right-3 z-20 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0B2447]/85 text-white text-xs font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                <Maximize2 className="w-3.5 h-3.5" />
                <span>Ver fotografía completa</span>
              </span>
            </button>
          ) : (
            <div className="w-full max-w-4xl mx-auto aspect-[16/9] rounded-xl border border-dashed border-slate-300 bg-white flex flex-col items-center justify-center p-6 text-center">
              <div className="w-12 h-12 rounded-xl bg-slate-100 border border-slate-200 flex items-center justify-center text-[#0B2447] mb-3">
                <Camera className="w-6 h-6 text-[#8B7322]" />
              </div>
              <p className="text-sm font-serif font-bold text-[#0B2447]">
                Fotografía Oficial de COALTE
              </p>
              <p className="text-xs text-slate-500 mt-1 max-w-md leading-relaxed">
                Espacio reservado para la fotografía grupal de COALTE (pendiente recibir el ID de la hoja 2).
              </p>
            </div>
          )}
        </div>

        {/* Integrantes below the photo */}
        <div className="p-5 sm:p-7 space-y-4">
          <p className="text-[11px] font-bold uppercase tracking-widest text-[#8B7322]">
            Integrantes de COALTE
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {coalteIntegrantesFiltrados.map((integrante) => (
              <div
                key={`${integrante.nombre}-${integrante.apellidos}`}
                className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 flex flex-col justify-between space-y-2"
              >
                <div className="space-y-0.5">
                  <h4 className="font-['Poppins'] text-sm font-bold text-[#0f172a] leading-snug">
                    {integrante.nombre}
                  </h4>
                  <p className="text-xs font-medium text-slate-600 leading-snug">
                    {integrante.apellidos}
                  </p>
                </div>
                <p className="text-xs font-semibold text-[#8B7322] bg-[#fef3c7]/70 border border-[#d97706]/20 rounded-md px-2.5 py-1 leading-snug w-fit">
                  {integrante.cargo}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  };

  const renderCollaboratorCard = (colab: Persona) => {
    const isFav = favoritosIds.includes(colab.id);

    return (
      <div
        key={colab.id}
        id={`card-inst-${colab.id}`}
        onClick={() => onSelectPersona(colab)}
        className="bg-white rounded-2xl shadow-xs border border-slate-200/90 overflow-hidden hover:border-[#0f172a] hover:shadow-md transition-all group cursor-pointer flex flex-col justify-between select-none"
      >
        <div>
          {/* Photo 3:4 */}
          <div className="relative aspect-[3/4] overflow-hidden bg-slate-100 photo-protected-wrapper">
            <CollaboratorPortrait colab={colab} />

            <div className="photo-protected-overlay select-none cursor-pointer" />

            {/* Department / Section Badge */}
            <div className="absolute top-2.5 left-2.5 z-20">
              <span className="px-2 py-0.5 bg-[#0f172a]/90 text-white text-[10px] font-bold rounded-md shadow-xs">
                {colab.subseccionInstitucional === 'Profesores'
                  ? `Prof. ${colab.grupo}`
                  : colab.grupo}
              </span>
            </div>

            {/* Favorite Button */}
            <button
              id={`btn-fav-inst-${colab.id}`}
              onClick={(e) => {
                e.stopPropagation();
                onToggleFavorito(colab.id);
              }}
              title={
                isFav
                  ? 'Quitar de mis recuerdos'
                  : 'Guardar en mis recuerdos'
              }
              className="absolute top-2.5 right-2.5 z-20 p-1.5 rounded-full bg-white/90 hover:bg-white border border-slate-200 text-slate-400 hover:text-[#d97706] shadow-xs transition"
            >
              <Star
                className={`w-3.5 h-3.5 ${isFav ? 'text-[#d97706] fill-[#d97706]' : ''}`}
              />
            </button>
          </div>

          {/* Card Content: Nombre, Apellido, abajo Cargo */}
          <div className="p-4 space-y-2">
            <div className="space-y-0.5">
              <h4 className="font-['Poppins'] text-sm font-bold text-[#0f172a] group-hover:text-[#d97706] transition-colors leading-snug">
                {colab.nombre}
              </h4>
              {colab.apellido && (
                <p className="text-xs font-medium text-slate-600 leading-snug">
                  {colab.apellido}
                </p>
              )}
            </div>

            {colab.cargo && (
              <p className="text-xs font-semibold text-[#8B7322] bg-[#fef3c7]/60 border border-[#d97706]/20 rounded-lg px-2.5 py-1.5 leading-snug">
                {colab.cargo}
              </p>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="px-4 py-2.5 bg-slate-50 border-t border-slate-100 flex items-center justify-between text-xs">
          <span className="text-[11px] text-slate-500 truncate pr-2">
            {colab.subseccionInstitucional === 'Profesores'
              ? `Profesores · ${colab.grupo}`
              : colab.subseccionInstitucional}
          </span>
          <span className="text-[#0B2447] font-semibold text-[11px] flex items-center gap-0.5 group-hover:translate-x-0.5 transition-transform shrink-0">
            Ficha <ChevronRight className="w-3 h-3" />
          </span>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Top Banner */}
      <div className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 shadow-xs">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-center">
          <div className="lg:col-span-2 space-y-2">
            <p className="text-[11px] font-semibold text-[#8B7322] uppercase tracking-widest">
              Cuerpo Académico, Comunidad & Familias · 2026
            </p>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#0B2447] tracking-tight text-balance">
              {subseccionActiva === 'Coordinación General'
                ? 'Coordinación General'
                : subseccionActiva === 'COALTE'
                  ? 'COALTE'
                  : subseccionActiva === 'Asociación de Padres de Familia'
                    ? 'Asociación de Padres de Familia'
                    : subseccionActiva === 'Hermanas Teresianas'
                      ? 'Hermanas Teresianas'
                      : 'Colaboradores'}
            </h2>
            <p className="text-slate-600 text-sm leading-relaxed max-w-2xl">
              {configActual.descripcion}
            </p>
          </div>

          {/* Quote Box */}
          <div className="p-4 bg-[#D4AF37]/10 rounded-xl border border-[#D4AF37]/20 flex flex-col justify-between">
            <p className="text-[10px] font-bold text-[#8B7322] uppercase tracking-wider flex items-center gap-1.5">
              <Quote className="w-3 h-3 text-[#D4AF37]" />
              <span>Mensaje Institucional</span>
            </p>
            <p className="text-xs text-slate-700 italic mt-2 leading-relaxed">
              «Educar la mente sin educar el corazón no es educar en absoluto. Gracias a cada colaborador por forjar nuestra comunidad.»
            </p>
            <span className="text-[11px] font-bold text-[#0B2447] mt-2 block">
              — Colegio La Florida · Ciclo 2025 – 2026
            </span>
          </div>
        </div>

        {/* Subsections Filter Controls */}
        <div className="mt-5 pt-4 border-t border-slate-200 flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
          {SUBSECCIONES_CONFIG.map((sub) => {
            const isSelected = filtros.subseccionInstSeleccionada === sub.id;
            const count = getTabCount(sub.id);

            return (
              <button
                key={sub.id}
                id={`filter-inst-${sub.id.replace(/\s+/g, '-').toLowerCase()}`}
                onClick={() => {
                  setFiltros((prev) => ({
                    ...prev,
                    subseccionInstSeleccionada: sub.id,
                  }));
                  if (sub.id !== 'Profesores') {
                    setProfesorNivelFiltro('Todos');
                  }
                }}
                className={`px-3.5 py-2 rounded-md text-xs font-semibold whitespace-nowrap shrink-0 transition-colors inline-flex items-center gap-1.5 ${
                  isSelected
                    ? 'bg-[#0B2447] text-white shadow-xs'
                    : 'bg-slate-100 text-slate-700 hover:text-[#0B2447] hover:bg-slate-200'
                }`}
              >
                <span>{sub.label}</span>
                <span
                  className={`text-[11px] tabular-nums ${
                    isSelected ? 'text-amber-200' : 'text-slate-500'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Sub-filter inside Profesores by Academic Section */}
        {subseccionActiva === 'Profesores' && (
          <div className="mt-3 pt-3 border-t border-slate-100 flex flex-wrap items-center gap-2">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 mr-1">
              Sección Docente:
            </span>
            {PROFESOR_NIVELES.map((nivel) => {
              const active = profesorNivelFiltro === nivel;
              const count = getProfesorLevelCount(nivel);
              return (
                <button
                  key={nivel}
                  type="button"
                  onClick={() => setProfesorNivelFiltro(nivel)}
                  className={`px-3 py-1 rounded-full text-xs font-bold transition-colors inline-flex items-center gap-1.5 ${
                    active
                      ? 'bg-[#d97706] text-white shadow-xs'
                      : 'bg-amber-50 text-[#92400e] border border-[#d97706]/25 hover:bg-amber-100'
                  }`}
                >
                  <span>{nivel === 'Todos' ? 'Todos los Niveles' : nivel}</span>
                  <span
                    className={`text-[10px] tabular-nums ${
                      active ? 'text-white/90' : 'text-[#b45309]'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* =========================================================
          DEDICATED VIEW 0: COORDINACIÓN GENERAL
         ========================================================= */}
      {subseccionActiva === 'Coordinación General' && renderCoordinacionGeneralBlock()}

      {/* =========================================================
          DEDICATED VIEW 0B: COALTE
         ========================================================= */}
      {subseccionActiva === 'COALTE' && renderCoalteBlock()}

      {/* =========================================================
          DEDICATED VIEW 1: ASOCIACIÓN DE PADRES DE FAMILIA
         ========================================================= */}
      {subseccionActiva === 'Asociación de Padres de Familia' && (
        <div className="space-y-10">
          {/* 1. Featured Block: Large Mesa Directiva Group Photo First */}
          <section className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-xs">
            <div className="p-6 sm:p-8 border-b border-slate-200 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="space-y-1">
                <p className="text-[11px] font-semibold uppercase tracking-widest text-[#8B7322]">
                  {MESA_DIRECTIVA_DATA.subtitulo}
                </p>
                <h3 className="text-2xl sm:text-3xl font-serif font-bold text-[#0B2447] text-balance">
                  {MESA_DIRECTIVA_DATA.titulo}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed max-w-3xl pt-1">
                  {MESA_DIRECTIVA_DATA.descripcion}
                </p>
              </div>
              <button
                type="button"
                onClick={openMesaDirectivaGrupalLightbox}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md border border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs font-semibold text-[#0B2447] transition-colors self-start sm:self-auto shrink-0"
              >
                <Maximize2 className="w-3.5 h-3.5 text-[#8B7322]" />
                <span>Ver fotografía completa</span>
              </button>
            </div>

            {/* Large Prominent Photo of Mesa Directiva */}
            <div className="bg-slate-50 p-4 sm:p-6 lg:p-8 border-b border-slate-200">
              <button
                type="button"
                onClick={openMesaDirectivaGrupalLightbox}
                className="block w-full max-w-5xl mx-auto rounded-xl overflow-hidden border border-slate-200 bg-white shadow-sm photo-protected-wrapper relative group cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0B2447]"
                title="Ampliar fotografía de la Mesa Directiva"
              >
                <ProtectedGalleryImage
                  rawUrl={MESA_DIRECTIVA_DATA.fotoGrupal}
                  alt="Mesa Directiva de la Asociación de Padres de Familia 2025 - 2026"
                  fallbackLabel="Mesa Directiva · Asociación de Padres de Familia"
                  className="w-full h-auto max-h-[620px] object-contain mx-auto block"
                />
                <div className="photo-protected-overlay" />
                <span className="absolute bottom-3 right-3 z-20 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0B2447]/85 text-white text-xs font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                  <Maximize2 className="w-3.5 h-3.5" />
                  <span>Ampliar fotografía</span>
                </span>
              </button>
            </div>

            {/* 2. Below the group photo: Individual Family Cards */}
            <div className="p-6 sm:p-8 space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-3 border-b border-slate-100">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-widest text-[#8B7322]">
                    Familias Integrantes
                  </p>
                  <h4 className="text-lg sm:text-xl font-serif font-bold text-[#0B2447]">
                    Integrantes de la Mesa Directiva
                  </h4>
                </div>
                <p className="text-xs text-slate-500 tabular-nums">
                  {mesaFamiliasFiltradas.length} de {MESA_DIRECTIVA_DATA.familias.length} familias
                </p>
              </div>

              {mesaFamiliasFiltradas.length === 0 ? (
                <div className="text-center py-8 bg-slate-50 rounded-xl border border-dashed border-slate-300 p-6">
                  <p className="text-sm font-serif font-bold text-[#0B2447]">
                    No se encontraron familias de la Mesa Directiva para "{filtros.busqueda}"
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                  {mesaFamiliasFiltradas.map((fam) => (
                    <article
                      key={fam.id}
                      id={`card-${fam.id}`}
                      className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-xs hover:shadow-md transition-all flex flex-col"
                    >
                      <button
                        type="button"
                        onClick={() => openMesaFamiliaLightbox(fam)}
                        className="relative aspect-[3/4] w-full overflow-hidden bg-slate-100 photo-protected-wrapper group text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0B2447]"
                        title={`Ampliar fotografía de ${fam.familia}`}
                      >
                        <ProtectedGalleryImage
                          rawUrl={fam.foto}
                          alt={`${fam.cargo} - ${fam.familia}`}
                          fallbackLabel={fam.familia}
                          className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="photo-protected-overlay" />
                        <span className="absolute bottom-2.5 right-2.5 z-20 inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-[#0B2447]/80 text-white text-[11px] font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                          <Maximize2 className="w-3 h-3" />
                          <span>Ampliar</span>
                        </span>
                      </button>

                      <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                        <div className="space-y-2.5">
                          <div>
                            <p className="text-[11px] font-semibold uppercase tracking-widest text-[#8B7322]">
                              {fam.cargo}
                            </p>
                            <h5 className="text-lg font-serif font-bold text-[#0B2447] mt-0.5 leading-snug">
                              {fam.familia}
                            </h5>
                          </div>

                          <div className="pt-2.5 border-t border-slate-100 space-y-1.5 text-sm">
                            <p className="text-slate-700 leading-snug">
                              <span className="text-xs font-semibold text-slate-500 block">
                                Padres de familia:
                              </span>
                              <span className="font-medium text-[#0f172a]">{fam.padres}</span>
                            </p>
                            <p className="text-slate-700 leading-snug">
                              <span className="text-xs font-semibold text-slate-500 block">
                                Hijos:
                              </span>
                              <span className="font-medium text-slate-700">{fam.hijos}</span>
                            </p>
                          </div>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </div>
          </section>

          {/* Vocales por Grupos */}
          <section className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-3 border-b border-slate-200">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-widest text-[#8B7322]">
                  Representantes por Sección y Grado
                </p>
                <h3 className="text-xl sm:text-2xl font-serif font-bold text-[#0B2447]">
                  Vocales por Grupos
                </h3>
              </div>
              <p className="text-xs text-slate-500 tabular-nums">
                {vocaliasFiltradas.length} de {VOCALIAS_PADRES_FAMILIA.length} vocalías
              </p>
            </div>

            {vocaliasFiltradas.length === 0 ? (
              <div className="text-center py-12 bg-white rounded-xl border border-dashed border-slate-300 p-8">
                <Users className="w-10 h-10 text-slate-400 mx-auto mb-2" />
                <p className="text-sm font-serif font-bold text-[#0B2447]">
                  No se encontraron vocalías para "{filtros.busqueda}"
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {vocaliasFiltradas.map((item) => (
                  <article
                    key={item.id}
                    id={`card-${item.id}`}
                    className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-xs hover:shadow-md transition-all flex flex-col"
                  >
                    <button
                      type="button"
                      onClick={() => openVocaliaLightbox(item)}
                      className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100 photo-protected-wrapper group text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0B2447]"
                      title={`Ampliar fotografía de vocales de ${item.vocalia}`}
                    >
                      <ProtectedGalleryImage
                        rawUrl={item.foto}
                        alt={`Vocales de ${item.vocalia}`}
                        fallbackLabel={`Vocalía ${item.vocalia}`}
                        className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                      />

                      <div className="photo-protected-overlay" />

                      <span className="absolute bottom-2.5 right-2.5 z-20 inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-[#0B2447]/80 text-white text-[11px] font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                        <Maximize2 className="w-3 h-3" />
                        <span>Ampliar</span>
                      </span>
                    </button>

                    <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                      <div>
                        <p className="text-[11px] font-semibold uppercase tracking-widest text-[#8B7322]">
                          Vocalía · Ciclo 2025 – 2026
                        </p>
                        <h4 className="text-lg font-serif font-bold text-[#0B2447] mt-0.5">
                          {item.vocalia}
                        </h4>
                        <div className="mt-3 pt-3 border-t border-slate-100">
                          <p className="text-xs font-semibold text-slate-500 mb-1">
                            Vocales:
                          </p>
                          <p className="text-sm text-slate-700 leading-relaxed">
                            {item.nombres}
                          </p>
                        </div>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </section>
        </div>
      )}

      {/* =========================================================
          DEDICATED VIEW 2: HERMANAS TERESIANAS
         ========================================================= */}
      {subseccionActiva === 'Hermanas Teresianas' && (
        <section className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-xs">
          <div className="p-6 sm:p-8 border-b border-slate-200 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-widest text-[#8B7322]">
                {HERMANAS_TERESIANAS_DATA.subtitulo}
              </p>
              <h3 className="text-2xl sm:text-3xl font-serif font-bold text-[#0B2447] mt-1 text-balance">
                {HERMANAS_TERESIANAS_DATA.titulo}
              </h3>
            </div>
            <button
              type="button"
              onClick={openHermanasLightbox}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md border border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs font-semibold text-[#0B2447] transition-colors self-start sm:self-auto shrink-0"
            >
              <Maximize2 className="w-3.5 h-3.5 text-[#8B7322]" />
              <span>Ver fotografía completa</span>
            </button>
          </div>

          <div className="bg-slate-50 p-4 sm:p-6 lg:p-8 border-b border-slate-200">
            <button
              type="button"
              onClick={openHermanasLightbox}
              className="block w-full max-w-5xl mx-auto rounded-lg overflow-hidden border border-slate-200 bg-white shadow-sm photo-protected-wrapper relative group cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0B2447]"
              title="Ampliar fotografía de las Hermanas Teresianas"
            >
              <ProtectedGalleryImage
                rawUrl={HERMANAS_TERESIANAS_DATA.foto}
                alt="Comunidad de Hermanas Teresianas - Colegio La Florida"
                isLocalAsset
                className="w-full h-auto max-h-[640px] object-contain mx-auto block"
              />
              <div className="photo-protected-overlay" />
            </button>
          </div>

          <div className="p-6 sm:p-8 max-w-5xl mx-auto space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {HERMANAS_TERESIANAS_DATA.filas.map((fila) => (
                <div key={fila.etiqueta} className="space-y-1.5">
                  <h4 className="text-xs font-semibold uppercase tracking-widest text-[#8B7322]">
                    {fila.etiqueta}
                  </h4>
                  <p className="text-sm text-slate-700 leading-relaxed">
                    {fila.nombres}
                  </p>
                </div>
              ))}
            </div>

            <div className="pt-4 border-t border-slate-200">
              <p className="text-xs font-serif text-slate-600 leading-relaxed">
                {HERMANAS_TERESIANAS_DATA.pieDeFoto}
              </p>
            </div>
          </div>
        </section>
      )}

      {/* =========================================================
          TEAMS GRID GROUPED BY DEPARTMENT
         ========================================================= */}
      {subseccionActiva !== 'Coordinación General' &&
        subseccionActiva !== 'COALTE' &&
        subseccionActiva !== 'Asociación de Padres de Familia' &&
        subseccionActiva !== 'Hermanas Teresianas' && (
          <div className="space-y-8">
            {/* Coordinación General always appears FIRST when viewing Todos */}
            {subseccionActiva === 'Todos' &&
              coordinacionCoincideBusqueda &&
              renderCoordinacionGeneralBlock()}

            {gruposPorDepartamento.length === 0 &&
            !(subseccionActiva === 'Todos' && (coordinacionCoincideBusqueda || coalteCoincideBusqueda)) ? (
              <div className="text-center py-16 bg-white rounded-xl border border-dashed border-slate-300 p-8">
                <Building2 className="w-12 h-12 text-slate-400 mx-auto mb-3" />
                <h3 className="text-lg font-serif font-bold text-[#0B2447]">
                  No se encontraron colaboradores
                </h3>
                <p className="text-sm text-slate-500 max-w-md mx-auto mt-1">
                  Intenta seleccionar otro departamento o limpiar la búsqueda.
                </p>
                <button
                  onClick={() => {
                    setProfesorNivelFiltro('Todos');
                    setFiltros((prev) => ({
                      ...prev,
                      subseccionInstSeleccionada: 'Todos',
                    }));
                  }}
                  className="mt-4 px-4 py-2 bg-[#0B2447] text-white text-xs font-bold rounded-md hover:bg-[#0B2447]/90 transition"
                >
                  Ver todos los colaboradores
                </button>
              </div>
            ) : (
              gruposPorDepartamento.map((dept) => (
                <section
                  key={dept.id}
                  id={dept.id}
                  className="bg-white border border-slate-200/90 rounded-3xl p-5 sm:p-7 shadow-xs space-y-5"
                >
                  <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-4 border-b border-slate-100">
                    <div>
                      <h3 className="font-['Poppins'] font-bold text-lg sm:text-xl text-[#0f172a]">
                        {dept.title}
                      </h3>
                      <p className="text-xs text-slate-500 mt-0.5">
                        {dept.subtitle}
                      </p>
                    </div>
                    <span className="text-xs font-bold text-[#d97706] bg-[#fef3c7] px-3 py-1 rounded-full border border-[#d97706]/30 self-start sm:self-auto shrink-0">
                      {dept.items.length} {dept.items.length === 1 ? 'integrante' : 'integrantes'}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-5">
                    {dept.items.map(renderCollaboratorCard)}
                  </div>
                </section>
              ))
            )}

            {/* COALTE in Todos view */}
            {subseccionActiva === 'Todos' &&
              coalteCoincideBusqueda &&
              renderCoalteBlock()}

            {/* Quick Spotlight Links to Familias & Hermanas when viewing 'Todos' */}
            {subseccionActiva === 'Todos' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                <button
                  type="button"
                  onClick={() =>
                    setFiltros((prev) => ({
                      ...prev,
                      subseccionInstSeleccionada:
                        'Asociación de Padres de Familia',
                    }))
                  }
                  className="bg-white border border-slate-200 hover:border-[#0B2447] rounded-xl p-6 text-left transition-all shadow-xs hover:shadow-md flex items-center justify-between gap-4 group"
                >
                  <div className="space-y-1">
                    <p className="text-[11px] font-semibold uppercase tracking-widest text-[#8B7322]">
                      Mesa Directiva ({MESA_DIRECTIVA_DATA.familias.length} Familias) & {VOCALIAS_PADRES_FAMILIA.length} Vocalías
                    </p>
                    <h3 className="text-lg font-serif font-bold text-[#0B2447]">
                      Asociación de Padres de Familia
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      Consulta la fotografía oficial y familias de la Mesa Directiva, así como las vocalías por grupo de Preescolar a Preparatoria y Banco.
                    </p>
                  </div>
                  <ChevronRight className="w-5 h-5 text-[#0B2447] shrink-0 group-hover:translate-x-1 transition-transform" />
                </button>

                <button
                  type="button"
                  onClick={() =>
                    setFiltros((prev) => ({
                      ...prev,
                      subseccionInstSeleccionada: 'Hermanas Teresianas',
                    }))
                  }
                  className="bg-white border border-slate-200 hover:border-[#0B2447] rounded-xl p-6 text-left transition-all shadow-xs hover:shadow-md flex items-center justify-between gap-4 group"
                >
                  <div className="space-y-1">
                    <p className="text-[11px] font-semibold uppercase tracking-widest text-[#8B7322]">
                      Comunidad Religiosa · 2026
                    </p>
                    <h3 className="text-lg font-serif font-bold text-[#0B2447]">
                      Hermanas Teresianas
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      Fotografía conmemorativa de nuestra comunidad de Hermanas Teresianas y sus integrantes.
                    </p>
                  </div>
                  <ChevronRight className="w-5 h-5 text-[#0B2447] shrink-0 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            )}
          </div>
        )}

      {/* Lightbox Modal */}
      {lightboxPhoto && (
        <div
          className="fixed inset-0 z-50 bg-[#0B2447]/80 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setLightboxPhoto(null)}
        >
          <div
            className="bg-white rounded-xl border border-slate-200 shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between gap-4">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-widest text-[#8B7322]">
                  {lightboxPhoto.subtitulo}
                </p>
                <h3 className="text-lg font-serif font-bold text-[#0B2447]">
                  {lightboxPhoto.titulo}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setLightboxPhoto(null)}
                className="p-2 rounded-lg text-slate-500 hover:text-[#0B2447] hover:bg-slate-100 transition-colors"
                aria-label="Cerrar vista ampliada"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="bg-slate-50 p-4 sm:p-6 photo-protected-wrapper relative">
              <ProtectedGalleryImage
                rawUrl={lightboxPhoto.rawUrl}
                alt={lightboxPhoto.titulo}
                isLocalAsset={lightboxPhoto.isLocalAsset}
                className="w-full h-auto max-h-[62vh] object-contain mx-auto rounded-lg"
              />
              <div className="photo-protected-overlay" />
            </div>

            <div className="px-6 py-4 border-t border-slate-200 bg-white">
              <p className="text-sm text-slate-700 leading-relaxed">
                {lightboxPhoto.descripcion}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
