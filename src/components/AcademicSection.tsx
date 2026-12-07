import React, { useState } from 'react';
import { 
  Persona, 
  SeccionAcademica, 
  FiltrosBusqueda,
  GrupoDetalle 
} from '../types';
import { StudentCard } from './StudentCard';
import { TeacherCard } from './TeacherCard';
import { GroupCard } from './GroupCard';
import { 
  normalizePhotoUrl, 
  getGoogleDriveFallbackUrl, 
  getGoogleDriveDirectViewUrl, 
  FALLBACK_GROUP_PHOTO 
} from '../lib/imageUtils';
import { normalizeGroupCode, getGroupSortWeight } from '../data/gruposData';
import { 
  GraduationCap, 
  Users,
  Layers,
  ArrowLeft,
  Award,
  Sparkles,
  Grid,
  LayoutGrid,
  ShieldCheck
} from 'lucide-react';

interface AcademicSectionProps {
  alumnos: Persona[];
  gruposInfo?: GrupoDetalle[];
  filtros: FiltrosBusqueda;
  setFiltros: React.Dispatch<React.SetStateAction<FiltrosBusqueda>>;
  onSelectPersona: (persona: Persona) => void;
  favoritosIds: number[];
  onToggleFavorito: (id: number) => void;
}

const NIVELES: { id: SeccionAcademica; label: string; desc: string }[] = [
  {
    id: 'Preescolar',
    label: 'Preescolar',
    desc: 'Los Primeros Pasos del Saber • Kínder 1, K2 y K3',
  },
  {
    id: 'Primaria',
    label: 'Primaria',
    desc: 'Descubrimiento, Amistad y Valores • 1° a 6° Grado',
  },
  {
    id: 'Secundaria',
    label: 'Secundaria',
    desc: 'Liderazgo, Ciencia y Formación Integral • 1° a 3° Grado',
  },
  {
    id: 'Preparatoria',
    label: 'Preparatoria',
    desc: 'Bachillerato 2026 • 4°, 5° y 6° Grado',
  }
];

export const AcademicSection: React.FC<AcademicSectionProps> = ({
  alumnos,
  gruposInfo = [],
  filtros,
  setFiltros,
  onSelectPersona,
  favoritosIds,
  onToggleFavorito,
}) => {
  const nivelActual = filtros.nivelAcademico;
  const [vistaModo, setVistaModo] = useState<'galeria_grupos' | 'lista_completa'>('galeria_grupos');

  // Filter students strictly belonging to this academic section
  const alumnosDelNivel = React.useMemo(() => {
    return alumnos.filter(p => p.seccion === nivelActual);
  }, [alumnos, nivelActual]);

  // Extract all groups available in this section (Deduplicated & sorted in natural academic order)
  const gruposTotalesEnNivel = React.useMemo(() => {
    // 1. Get and deduplicate official groups for this section
    const seenGroupCodes = new Set<string>();
    const uniqueOfficialGroups: GrupoDetalle[] = [];

    (gruposInfo || [])
      .filter(g => g.seccion === nivelActual)
      .forEach(g => {
        const code = normalizeGroupCode(g.grupo) || g.id;
        if (!seenGroupCodes.has(code)) {
          seenGroupCodes.add(code);
          uniqueOfficialGroups.push(g);
        }
      });

    // 2. Map students of this level to each unique official group
    const matched = uniqueOfficialGroups.map(groupInfo => {
      const gCode = normalizeGroupCode(groupInfo.grupo);
      const groupStudents = alumnosDelNivel.filter(alumno => {
        const aGrupo = (alumno.grupo || '').trim().toLowerCase();
        const aCode = normalizeGroupCode(aGrupo);
        if (aGrupo === groupInfo.grupo.toLowerCase()) return true;
        if (gCode && aCode && gCode === aCode) return true;
        
        // Handling for Kindergarten / Preescolar aliases
        if (gCode === '3a' && (aGrupo.includes('k3 a') || aGrupo.includes('kinder 3 a') || aGrupo.includes('kínder 3 a') || aGrupo === 'k3' || aGrupo === 'kinder 3')) return true;
        if (gCode === '3b' && (aGrupo.includes('k3 b') || aGrupo.includes('kinder 3 b') || aGrupo.includes('kínder 3 b'))) return true;
        if (gCode === '2a' && (aGrupo.includes('k2 a') || aGrupo.includes('kinder 2 a') || aGrupo.includes('kínder 2 a') || aGrupo === 'k2' || aGrupo === 'kinder 2')) return true;
        if (gCode === '2b' && (aGrupo.includes('k2 b') || aGrupo.includes('kinder 2 b') || aGrupo.includes('kínder 2 b'))) return true;
        if (gCode === '1a' && (aGrupo.includes('k1 a') || aGrupo.includes('kinder 1 a') || aGrupo.includes('kínder 1 a') || aGrupo === 'k1' || aGrupo === 'kinder 1')) return true;
        if (gCode === '1b' && (aGrupo.includes('k1 b') || aGrupo.includes('kinder 1 b') || aGrupo.includes('kínder 1 b'))) return true;
        if ((gCode.includes('mat') || gCode === '0m') && (aGrupo.includes('mat') || aCode === '0m')) return true;
        
        return false;
      });

      return {
        nombreGrupo: groupInfo.grupo,
        alumnos: groupStudents,
        info: groupInfo
      };
    });

    // 3. Sort strictly by natural academic grade and group letter
    matched.sort((a, b) => getGroupSortWeight(a.nombreGrupo, nivelActual) - getGroupSortWeight(b.nombreGrupo, nivelActual));

    return matched;
  }, [alumnosDelNivel, gruposInfo, nivelActual]);

  // When a specific group is selected in the filter
  const isSpecificGroupSelected = filtros.grupoSeleccionado !== 'Todos';

  const selectedGroupData = React.useMemo(() => {
    if (!isSpecificGroupSelected) return null;
    const sel = filtros.grupoSeleccionado.toLowerCase().trim();
    return gruposTotalesEnNivel.find(g => 
      g.nombreGrupo.toLowerCase() === sel ||
      g.info.grupo.toLowerCase() === sel ||
      g.info.nombreGrupo.toLowerCase() === sel ||
      g.info.id.toLowerCase() === sel
    ) || null;
  }, [gruposTotalesEnNivel, filtros.grupoSeleccionado, isSpecificGroupSelected]);

  // Filtered groups for display
  const gruposMostrados = React.useMemo(() => {
    return gruposTotalesEnNivel.filter(g => {
      if (filtros.grupoSeleccionado !== 'Todos' && g.nombreGrupo !== filtros.grupoSeleccionado) {
        return false;
      }
      if (filtros.gradoSeleccionado !== 'Todos') {
        const matchesGrado = g.alumnos.some(a => a.grado === filtros.gradoSeleccionado);
        if (!matchesGrado) return false;
      }
      return true;
    });
  }, [gruposTotalesEnNivel, filtros.grupoSeleccionado, filtros.gradoSeleccionado]);

  const nivelInfo = NIVELES.find(n => n.id === nivelActual) || NIVELES[0];

  const handleSelectGrupoDirecto = (nombreGrupo: string) => {
    setFiltros(prev => ({
      ...prev,
      grupoSeleccionado: nombreGrupo,
    }));
  };

  const handleVolverAGalería = () => {
    setFiltros(prev => ({
      ...prev,
      grupoSeleccionado: 'Todos',
      gradoSeleccionado: 'Todos'
    }));
  };

  return (
    <div className="space-y-8 animate-fadeIn select-none">
      
      {/* Top Section Header & Level Switcher */}
      <div className="bg-white border border-slate-200/90 rounded-3xl p-5 sm:p-7 shadow-xs">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-5 border-b border-slate-100">
          <div>
            <div className="flex items-center gap-2 mb-1.5">
              <span className="text-[10px] font-bold text-[#d97706] uppercase tracking-widest bg-[#fef3c7] px-2.5 py-0.5 rounded-md border border-[#d97706]/20">
                Sección {nivelActual}
              </span>
              <span className="text-xs text-slate-300">•</span>
              <span className="text-xs text-slate-500 font-medium">{nivelInfo.desc}</span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-['Poppins'] font-bold text-[#0f172a] tracking-tight">
              {isSpecificGroupSelected ? `Salón ${filtros.grupoSeleccionado}` : `Salones y Grupos — ${nivelActual}`}
            </h1>
            
            <p className="text-slate-500 text-xs sm:text-sm mt-1">
              {gruposTotalesEnNivel.length} salones oficiales • {alumnosDelNivel.length} alumnos matriculados en {nivelActual}.
            </p>
          </div>

          {/* Quick Level Selector Buttons */}
          <div className="flex flex-wrap items-center gap-1.5 p-1 bg-slate-100/90 rounded-2xl border border-slate-200">
            {NIVELES.map(nivel => (
              <button
                key={nivel.id}
                id={`btn-nivel-${nivel.id.toLowerCase()}`}
                onClick={() => {
                  const mapSec: Record<SeccionAcademica, FiltrosBusqueda['seccionActiva']> = {
                    'Preescolar': 'preescolar',
                    'Primaria': 'primaria',
                    'Secundaria': 'secundaria',
                    'Preparatoria': 'preparatoria'
                  };
                  setFiltros(prev => ({
                    ...prev,
                    seccionActiva: mapSec[nivel.id],
                    nivelAcademico: nivel.id,
                    gradoSeleccionado: 'Todos',
                    grupoSeleccionado: 'Todos',
                  }));
                }}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
                  filtros.nivelAcademico === nivel.id
                    ? 'bg-[#0f172a] text-white shadow-xs'
                    : 'text-slate-600 hover:text-[#0f172a] hover:bg-slate-200/70'
                }`}
              >
                {nivel.label}
              </button>
            ))}
          </div>
        </div>

        {/* Action and Group Navigation Bar */}
        <div className="pt-4 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-1.5">
            <div className="flex items-center gap-1.5 text-xs font-bold text-slate-400 uppercase tracking-wider mr-1">
              <Layers className="w-3.5 h-3.5 text-[#0f172a]" />
              <span>Salones:</span>
            </div>

            <button
              id="filter-grupo-todos"
              onClick={handleVolverAGalería}
              className={`px-3 py-1.5 text-xs rounded-xl border transition-all ${
                filtros.grupoSeleccionado === 'Todos'
                  ? 'border-[#0f172a] bg-[#0f172a] text-white font-bold shadow-xs'
                  : 'border-slate-200 bg-white text-slate-700 hover:border-slate-400'
              }`}
            >
              Todos los Salones ({gruposTotalesEnNivel.length})
            </button>

            {gruposTotalesEnNivel.map(g => (
              <button
                key={g.nombreGrupo}
                id={`filter-grupo-chip-${g.nombreGrupo.replace(/\s+/g, '-').toLowerCase()}`}
                onClick={() => handleSelectGrupoDirecto(g.nombreGrupo)}
                className={`px-3 py-1.5 text-xs rounded-xl border transition-all flex items-center gap-1.5 ${
                  filtros.grupoSeleccionado === g.nombreGrupo
                    ? 'border-[#d97706] bg-[#d97706] text-white font-bold shadow-xs'
                    : 'border-slate-200 bg-white text-slate-700 hover:border-slate-400 hover:bg-slate-50'
                }`}
              >
                <span>{g.nombreGrupo}</span>
                <span className={`text-[10px] px-1.5 py-0.2 rounded-full font-semibold ${
                  filtros.grupoSeleccionado === g.nombreGrupo
                    ? 'bg-white/20 text-white'
                    : 'bg-slate-100 text-slate-600'
                }`}>
                  {g.alumnos.length}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ==========================================
          MODO 1: VISTA DE PÁGINA DE GRUPOS POR SECCIÓN (GALERÍA DE FOTOS GRUPALES)
          Se muestra cuando "Todos" está seleccionado
          ========================================== */}
      {!isSpecificGroupSelected ? (
        <div className="space-y-6">
          {/* Section banner with gallery indicator */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-[#0f172a] uppercase tracking-wider">
                Galería de Grupos ({gruposTotalesEnNivel.length} Grupos)
              </span>
              <span className="text-xs text-slate-400">• Haz clic en un salón para ver a sus alumnos y profesores</span>
            </div>
          </div>

          {/* Grid of Group Cards with Group Panoramic Photo + Teachers */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {gruposTotalesEnNivel.map(g => (
              <GroupCard
                key={g.nombreGrupo}
                grupo={g.info}
                alumnosCount={g.alumnos.length}
                onSelectGrupo={handleSelectGrupoDirecto}
              />
            ))}
          </div>
        </div>
      ) : (
        /* ==========================================
           MODO 2: VISTA DETALLADA DEL GRUPO SELECCIONADO
           Muestra:
           1. Foto panorámica del grupo en gran formato
           2. Profesores asignados al principio del grupo (1, 2 o 3 profesores)
           3. Cuadrícula de Alumnos con Nombre, Apellidos, Grupo y Sección
           ========================================== */
        <div className="space-y-8 animate-fadeIn">
          {selectedGroupData && (
            <div className="space-y-8">
              
              {/* Back Button */}
              <div className="flex items-center justify-between">
                <button
                  onClick={handleVolverAGalería}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white hover:bg-slate-100 border border-slate-200 text-xs font-bold text-[#0f172a] shadow-xs transition"
                >
                  <ArrowLeft className="w-4 h-4 text-[#d97706]" />
                  <span>Volver a Todos los Grupos de {nivelActual}</span>
                </button>

                <div className="flex items-center gap-2">
                  <span className="text-xs font-semibold text-slate-500">
                    Mostrando Salón {selectedGroupData.nombreGrupo}
                  </span>
                </div>
              </div>

              {/* 1. Official Large Panoramic Group Photo */}
              <div className="bg-white border border-slate-200/90 rounded-3xl overflow-hidden shadow-md">
                <div className="relative aspect-[21/9] sm:aspect-[24/9] w-full overflow-hidden bg-slate-900 photo-protected-wrapper">
                  <img
                    src={normalizePhotoUrl(selectedGroupData.info.fotoGrupal)}
                    alt={`Foto Oficial de ${selectedGroupData.info.nombreGrupo}`}
                    onError={(e) => {
                      const img = e.target as HTMLImageElement;
                      const fallback = getGoogleDriveFallbackUrl(selectedGroupData.info.fotoGrupal);
                      const direct = getGoogleDriveDirectViewUrl(selectedGroupData.info.fotoGrupal);
                      if (img.src !== fallback && img.src !== direct) {
                        img.src = fallback;
                      } else if (img.src === fallback) {
                        img.src = direct;
                      } else {
                        img.src = FALLBACK_GROUP_PHOTO;
                      }
                    }}
                    referrerPolicy="no-referrer"
                    draggable={false}
                    onDragStart={(e) => e.preventDefault()}
                    className="w-full h-full object-cover pointer-events-none select-none"
                  />

                  {/* Protective Overlay */}
                  <div
                    className="photo-protected-overlay select-none cursor-default"
                    title="Fotografía grupal oficial protegida institucionalmente"
                  />

                  {/* Top Gradient & Badges */}
                  <div className="absolute top-4 left-4 z-20 flex items-center gap-2">
                    <span className="font-bold bg-[#0f172a]/95 text-white px-3.5 py-1.5 rounded-full text-xs sm:text-sm shadow-md flex items-center gap-1.5">
                      <Users className="w-4 h-4 text-[#d97706]" />
                      <span>{selectedGroupData.info.nombreGrupo}</span>
                    </span>
                    <span className="font-bold bg-[#fef3c7] text-[#d97706] border border-[#d97706]/30 px-3 py-1.5 rounded-full text-xs shadow-xs hidden sm:inline-flex">
                      {nivelActual}
                    </span>
                  </div>

                  <div className="absolute top-4 right-4 z-20">
                    <span className="inline-flex items-center gap-1 font-bold bg-black/60 backdrop-blur-xs text-white text-xs px-3 py-1.5 rounded-full border border-white/20">
                      <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                      <span>Foto Oficial de Salón</span>
                    </span>
                  </div>

                  {/* Bottom Motto & Caption inside Panoramic Photo */}
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent p-5 sm:p-7 z-20 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-widest text-[#fde68a] block">
                        Fotografía Oficial de Generación 2025 - 2026
                      </span>
                      <h2 className="text-xl sm:text-3xl font-['Poppins'] font-bold text-white leading-tight">
                        {selectedGroupData.info.nombreGrupo}
                      </h2>
                      {selectedGroupData.info.lema && (
                        <p className="text-slate-200 text-xs sm:text-sm italic mt-1 max-w-2xl">
                          "{selectedGroupData.info.lema}"
                        </p>
                      )}
                    </div>

                    <div className="text-right shrink-0">
                      <span className="text-xs font-bold text-white/90 bg-white/20 backdrop-blur-xs px-3 py-1 rounded-lg border border-white/20">
                        {selectedGroupData.alumnos.length} Alumnos Registrados
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* 2. Cuerpo Docente: Profesores al principio del grupo (1, 2 o 3 profesores) */}
              <div className="bg-white border border-slate-200/90 rounded-3xl p-5 sm:p-7 shadow-xs space-y-5">
                <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-xl bg-[#fef3c7] text-[#d97706] border border-[#d97706]/30 flex items-center justify-center font-bold">
                      <Award className="w-4 h-4" />
                    </div>
                    <div>
                      <h3 className="font-['Poppins'] font-bold text-base text-[#0f172a]">
                        Profesores y Titulares del Grupo
                      </h3>
                      <p className="text-xs text-slate-500">
                        {selectedGroupData.info.profesores.length} {selectedGroupData.info.profesores.length === 1 ? 'docente a cargo' : 'docentes a cargo'} de este salón
                      </p>
                    </div>
                  </div>
                </div>

                {/* Teachers Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-4 sm:gap-6">
                  {selectedGroupData.info.profesores.map((profesor) => (
                    <TeacherCard
                      key={profesor.id}
                      profesor={profesor}
                    />
                  ))}
                </div>
              </div>

              {/* 3. Cuadrícula de Alumnos del Grupo */}
              <div className="bg-white border border-slate-200/90 rounded-3xl p-5 sm:p-7 shadow-xs space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-2xl bg-[#0f172a] text-[#d97706] flex items-center justify-center font-bold text-sm shadow-md">
                      <GraduationCap className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h2 className="text-xl sm:text-2xl font-['Poppins'] font-bold text-[#0f172a]">
                          Alumnos de {selectedGroupData.nombreGrupo}
                        </h2>
                        <span className="text-[11px] font-bold text-[#d97706] bg-[#fef3c7] px-2.5 py-0.5 rounded-full border border-[#d97706]/30">
                          {selectedGroupData.alumnos.length} Alumnos
                        </span>
                      </div>
                      <p className="text-xs text-slate-500 mt-0.5">
                        Fotografías oficiales con nombre, apellido y grupo
                      </p>
                    </div>
                  </div>
                </div>

                {/* Grid of Student Cards */}
                {selectedGroupData.alumnos.length === 0 ? (
                  <div className="text-center py-12 border border-dashed border-slate-200 rounded-2xl p-6">
                    <Users className="w-10 h-10 text-slate-300 mx-auto mb-2" />
                    <p className="text-sm font-semibold text-slate-600">No hay alumnos registrados en este grupo</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 sm:gap-5">
                    {selectedGroupData.alumnos.map((alumno) => (
                      <StudentCard
                        key={alumno.id}
                        alumno={alumno}
                        onSelectPersona={onSelectPersona}
                      />
                    ))}
                  </div>
                )}
              </div>

            </div>
          )}
        </div>
      )}

    </div>
  );
};
