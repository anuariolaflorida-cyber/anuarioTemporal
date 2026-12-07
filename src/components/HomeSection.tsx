import React, { useState, useEffect } from 'react';
import { 
  SeccionAcademica, 
  FiltrosBusqueda, 
  Persona 
} from '../types';
import {
  INICIO_PORTADA_FOTO,
  INICIO_MENSAJE_PAULA_FOTO,
} from '../data/generacionesData';
import {
  normalizePhotoUrl,
  getGoogleDriveFallbackUrl,
  getGoogleDriveDirectViewUrl,
} from '../lib/imageUtils';
import { 
  GraduationCap, 
  Sparkles, 
  Award, 
  ArrowRight, 
  Quote, 
  BookOpen, 
  Building2, 
  Maximize2,
  ShieldCheck,
  Video,
  Trophy,
  X
} from 'lucide-react';

interface HomeSectionProps {
  setFiltros: React.Dispatch<React.SetStateAction<FiltrosBusqueda>>;
  alumnos: Persona[];
}

const ProtectedHomeImage: React.FC<{
  rawUrl: string;
  alt: string;
  className?: string;
}> = ({ rawUrl, alt, className = 'w-full h-full object-cover' }) => {
  const [src, setSrc] = useState<string>(() => normalizePhotoUrl(rawUrl));
  const [attempt, setAttempt] = useState<number>(0);

  useEffect(() => {
    setSrc(normalizePhotoUrl(rawUrl));
    setAttempt(0);
  }, [rawUrl]);

  const handleError = () => {
    if (attempt === 0) {
      setAttempt(1);
      const fallback = getGoogleDriveFallbackUrl(rawUrl);
      if (fallback !== src) {
        setSrc(fallback);
        return;
      }
    } else if (attempt === 1) {
      setAttempt(2);
      const direct = getGoogleDriveDirectViewUrl(rawUrl);
      if (direct !== src) {
        setSrc(direct);
      }
    }
  };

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

export const HomeSection: React.FC<HomeSectionProps> = ({
  setFiltros,
  alumnos,
}) => {
  const [isMensajeModalOpen, setIsMensajeModalOpen] = useState(false);

  useEffect(() => {
    if (!isMensajeModalOpen) return;
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsMensajeModalOpen(false);
    };
    window.addEventListener('keydown', onEsc);
    return () => window.removeEventListener('keydown', onEsc);
  }, [isMensajeModalOpen]);

  // Student counts per section
  const countPreescolar = alumnos.filter(a => a.seccion === 'Preescolar').length;
  const countPrimaria = alumnos.filter(a => a.seccion === 'Primaria').length;
  const countSecundaria = alumnos.filter(a => a.seccion === 'Secundaria').length;
  const countPreparatoria = alumnos.filter(a => a.seccion === 'Preparatoria').length;

  const navigateToSection = (seccion: SeccionAcademica) => {
    const mapSec: Record<SeccionAcademica, FiltrosBusqueda['seccionActiva']> = {
      'Preescolar': 'preescolar',
      'Primaria': 'primaria',
      'Secundaria': 'secundaria',
      'Preparatoria': 'preparatoria'
    };
    setFiltros(prev => ({
      ...prev,
      seccionActiva: mapSec[seccion],
      nivelAcademico: seccion,
      gradoSeleccionado: 'Todos',
      grupoSeleccionado: 'Todos',
      busqueda: ''
    }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="space-y-10 animate-fadeIn select-none">
      
      {/* ==========================================
          1. FOTO DE PORTADA DEL ANUARIO 2026
          ========================================== */}
      <section className="relative rounded-3xl overflow-hidden shadow-xl border border-slate-200/90 bg-[#0f172a] text-white">
        
        {/* Cover Photo Background with overlay */}
        <div className="relative aspect-[2/1] min-h-[260px] max-h-[580px] w-full overflow-hidden photo-protected-wrapper">
          <ProtectedHomeImage
            rawUrl={INICIO_PORTADA_FOTO}
            alt="Portada Anuario Colegio La Florida 2026"
            className="w-full h-full object-cover object-center transform scale-100 transition-transform duration-700"
          />
          {/* Subtle Institutional Gradients */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#0f172a]/90 via-[#0f172a]/30 to-transparent" />
          <div className="absolute inset-0 bg-radial from-transparent to-[#0f172a]/40" />

          {/* Security Overlay for Cover */}
          <div className="photo-protected-overlay" title="Fotografía de Portada Oficial" />
        </div>

        {/* Cover Details Floating Over Image */}
        <div className="absolute inset-0 flex flex-col justify-between p-6 sm:p-10 z-20 pointer-events-none">
          {/* Top Bar with Badges */}
          <div className="flex items-center justify-between pointer-events-auto">
            <div className="flex items-center gap-2 bg-[#0f172a]/80 backdrop-blur-md border border-slate-700/80 px-3.5 py-1.5 rounded-full text-xs font-semibold shadow-md">
              <span className="w-2 h-2 rounded-full bg-[#d97706] animate-pulse" />
              <span className="text-[#fef3c7] font-bold tracking-wider uppercase text-[11px]">
                Edición Oficial 58° Aniversario
              </span>
            </div>
          </div>

          {/* Bottom Title & Subtitle */}
          <div className="max-w-3xl space-y-2 pointer-events-auto">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#d97706] text-white text-xs font-bold uppercase tracking-widest shadow-md">
              <GraduationCap className="w-4 h-4" />
              <span>Generación 2025 – 2026</span>
            </div>
            
            <h1 className="text-3xl sm:text-5xl font-['Poppins'] font-bold text-white tracking-tight leading-tight drop-shadow-md">
              COLEGIO LA FLORIDA
            </h1>
            
            <p className="text-slate-200 text-sm sm:text-base font-medium max-w-2xl drop-shadow-sm">
              « Scientia, Virtus et Concordia » • Anuario Digital Conmemorativo que reúne los rostros, recuerdos, amistades e hitos de toda nuestra comunidad escolar.
            </p>
          </div>
        </div>
      </section>

      {/* ==========================================
          2. MENSAJE DE LA DIRECTORA GENERAL (MTRA. PAULA SÁNCHEZ CASADO)
          ========================================== */}
      <section className="bg-white border border-slate-200/90 rounded-3xl overflow-hidden shadow-sm relative">
        {/* Accent Golden Top Line */}
        <div className="h-2 bg-gradient-to-r from-[#d97706] via-[#f59e0b] to-[#d97706]" />

        <div className="p-6 sm:p-8 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest text-[#d97706]">
                <Quote className="w-4 h-4 -scale-x-100" />
                <span>Mensaje de la Directora General</span>
              </span>
              <span className="inline-flex items-center gap-1 text-[11px] text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-full font-semibold">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                <span>Edición Oficial 2026</span>
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl font-['Poppins'] font-bold text-[#0f172a] tracking-tight">
              Mtra. Paula Sánchez Casado
            </h2>
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
              Directora General • Colegio La Florida • Ciclo 2025 – 2026
            </p>
          </div>

          <button
            type="button"
            onClick={() => setIsMensajeModalOpen(true)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs font-bold text-[#0f172a] transition self-start sm:self-auto shrink-0"
          >
            <Maximize2 className="w-3.5 h-3.5 text-[#d97706]" />
            <span>Ampliar Mensaje</span>
          </button>
        </div>

        {/* Official Message Image */}
        <div className="bg-slate-50 p-4 sm:p-6 lg:p-8 border-b border-slate-100">
          <button
            type="button"
            onClick={() => setIsMensajeModalOpen(true)}
            className="block w-full max-w-4xl mx-auto rounded-2xl overflow-hidden border border-slate-200 bg-white shadow-md photo-protected-wrapper relative group cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0f172a]"
            title="Ampliar mensaje de la Mtra. Paula Sánchez Casado"
          >
            <ProtectedHomeImage
              rawUrl={INICIO_MENSAJE_PAULA_FOTO}
              alt="Mensaje de la Directora General Mtra. Paula Sánchez Casado - Anuario 2026"
              className="w-full h-auto max-h-[680px] object-contain mx-auto block"
            />
            <div className="photo-protected-overlay" title="Fotografía protegida" />
            <span className="absolute bottom-3 right-3 z-20 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0f172a]/85 text-white text-xs font-semibold opacity-0 group-hover:opacity-100 transition-opacity">
              <Maximize2 className="w-3.5 h-3.5" />
              <span>Ver en tamaño completo</span>
            </span>
          </button>
        </div>

        {/* Footer Actions */}
        <div className="px-6 py-4 sm:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-white">
          <div className="flex items-center gap-2 text-xs text-slate-600">
            <Award className="w-4 h-4 text-[#d97706] shrink-0" />
            <span className="font-medium">
              Palabras de la Dirección General para toda la Comunidad La Florida
            </span>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => navigateToSection('Preparatoria')}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#0f172a] hover:bg-[#1e293b] text-white text-xs font-bold transition shadow-xs"
            >
              <span>Explorar Alumnos</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#d97706]" />
            </button>
          </div>
        </div>
      </section>

      {/* ==========================================
          3. ACCESOS DIRECTOS A LAS 4 SECCIONES ACADÉMICAS
          ========================================== */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl sm:text-2xl font-['Poppins'] font-bold text-[#0f172a]">
              Secciones Académicas y Grupos 2026
            </h2>
            <p className="text-xs sm:text-sm text-slate-500">
              Selecciona una sección para ver a todos los alumnos organizados dentro de sus respectivos grupos.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-5">
          
          {/* Preescolar Card */}
          <div 
            onClick={() => navigateToSection('Preescolar')}
            className="group bg-white border border-slate-200/90 hover:border-[#d97706] rounded-2xl p-5 shadow-xs hover:shadow-lg transition-all duration-300 cursor-pointer flex flex-col justify-between"
          >
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/20 text-[#d97706] flex items-center justify-center group-hover:scale-110 transition-transform">
                <Sparkles className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[10px] font-bold text-[#d97706] uppercase tracking-wider">
                  Kínder 1, K2 y K3
                </span>
                <h3 className="text-lg font-['Poppins'] font-bold text-[#0f172a] group-hover:text-[#d97706] transition-colors">
                  Preescolar
                </h3>
                <p className="text-xs text-slate-500 mt-1">
                  Los primeros descubrimientos, juego guiado y creatividad en la etapa formativa inicial.
                </p>
              </div>
            </div>

            <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between text-xs">
              <span className="font-semibold text-slate-700 bg-slate-100 px-2.5 py-1 rounded-md">
                {countPreescolar} Alumnos
              </span>
              <span className="text-[#0f172a] font-bold group-hover:translate-x-1 transition-transform flex items-center gap-1">
                Ver Grupos <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </div>
          </div>

          {/* Primaria Card */}
          <div 
            onClick={() => navigateToSection('Primaria')}
            className="group bg-white border border-slate-200/90 hover:border-[#d97706] rounded-2xl p-5 shadow-xs hover:shadow-lg transition-all duration-300 cursor-pointer flex flex-col justify-between"
          >
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-xl bg-blue-500/10 border border-blue-500/20 text-blue-600 flex items-center justify-center group-hover:scale-110 transition-transform">
                <BookOpen className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[10px] font-bold text-blue-600 uppercase tracking-wider">
                  1° a 6° Grado
                </span>
                <h3 className="text-lg font-['Poppins'] font-bold text-[#0f172a] group-hover:text-[#d97706] transition-colors">
                  Primaria
                </h3>
                <p className="text-xs text-slate-500 mt-1">
                  Crecimiento académico, valores, talleres artísticos y fortalecimiento de amistades.
                </p>
              </div>
            </div>

            <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between text-xs">
              <span className="font-semibold text-slate-700 bg-slate-100 px-2.5 py-1 rounded-md">
                {countPrimaria} Alumnos
              </span>
              <span className="text-[#0f172a] font-bold group-hover:translate-x-1 transition-transform flex items-center gap-1">
                Ver Grupos <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </div>
          </div>

          {/* Secundaria Card */}
          <div 
            onClick={() => navigateToSection('Secundaria')}
            className="group bg-white border border-slate-200/90 hover:border-[#d97706] rounded-2xl p-5 shadow-xs hover:shadow-lg transition-all duration-300 cursor-pointer flex flex-col justify-between"
          >
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 flex items-center justify-center group-hover:scale-110 transition-transform">
                <Award className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[10px] font-bold text-emerald-600 uppercase tracking-wider">
                  1° a 3° Grado
                </span>
                <h3 className="text-lg font-['Poppins'] font-bold text-[#0f172a] group-hover:text-[#d97706] transition-colors">
                  Secundaria
                </h3>
                <p className="text-xs text-slate-500 mt-1">
                  Desarrollo de pensamiento crítico, proyectos científicos, liderazgo y deportes.
                </p>
              </div>
            </div>

            <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between text-xs">
              <span className="font-semibold text-slate-700 bg-slate-100 px-2.5 py-1 rounded-md">
                {countSecundaria} Alumnos
              </span>
              <span className="text-[#0f172a] font-bold group-hover:translate-x-1 transition-transform flex items-center gap-1">
                Ver Grupos <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </div>
          </div>

          {/* Preparatoria Card */}
          <div 
            onClick={() => navigateToSection('Preparatoria')}
            className="group bg-white border border-slate-200/90 hover:border-[#d97706] rounded-2xl p-5 shadow-xs hover:shadow-lg transition-all duration-300 cursor-pointer flex flex-col justify-between"
          >
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-xl bg-[#0f172a]/10 border border-[#0f172a]/20 text-[#0f172a] flex items-center justify-center group-hover:scale-110 transition-transform">
                <GraduationCap className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[10px] font-bold text-[#d97706] uppercase tracking-wider">
                  4°, 5° y 6° Bachillerato
                </span>
                <h3 className="text-lg font-['Poppins'] font-bold text-[#0f172a] group-hover:text-[#d97706] transition-colors">
                  Preparatoria
                </h3>
                <p className="text-xs text-slate-500 mt-1">
                  Etapa de bachillerato con metas universitarias, liderazgo y recuerdos inolvidables.
                </p>
              </div>
            </div>

            <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between text-xs">
              <span className="font-semibold text-slate-700 bg-slate-100 px-2.5 py-1 rounded-md">
                {countPreparatoria} Alumnos
              </span>
              <span className="text-[#0f172a] font-bold group-hover:translate-x-1 transition-transform flex items-center gap-1">
                Ver Grupos <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </div>
          </div>

          {/* Generaciones 2026 Card */}
          <div 
            onClick={() => {
              setFiltros(prev => ({ ...prev, seccionActiva: 'generaciones', busqueda: '' }));
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="group bg-white border border-slate-200/90 hover:border-[#d97706] rounded-2xl p-5 shadow-xs hover:shadow-lg transition-all duration-300 cursor-pointer flex flex-col justify-between"
          >
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/20 text-[#d97706] flex items-center justify-center group-hover:scale-110 transition-transform">
                <Trophy className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[10px] font-bold text-[#d97706] uppercase tracking-wider">
                  Cierre y Perseverancia
                </span>
                <h3 className="text-lg font-['Poppins'] font-bold text-[#0f172a] group-hover:text-[#d97706] transition-colors">
                  Generaciones
                </h3>
                <p className="text-xs text-slate-500 mt-1">
                  Fotos de los 4 grados que terminan su sección y reconocimiento a la perseverancia escolar.
                </p>
              </div>
            </div>

            <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between text-xs">
              <span className="font-semibold text-slate-700 bg-slate-100 px-2.5 py-1 rounded-md">
                4 Grados + Perseverancia
              </span>
              <span className="text-[#0f172a] font-bold group-hover:translate-x-1 transition-transform flex items-center gap-1">
                Ver <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </div>
          </div>

        </div>
      </section>

      {/* ==========================================
          4. OTRAS SECCIONES DESTACADAS
          ========================================== */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div 
          onClick={() => setFiltros(prev => ({ ...prev, seccionActiva: 'institucional' }))}
          className="bg-white border border-slate-200/90 rounded-2xl p-5 hover:border-[#0f172a] shadow-xs hover:shadow-md transition-all cursor-pointer flex items-center gap-4"
        >
          <div className="p-3 bg-[#0f172a]/5 text-[#0f172a] rounded-xl">
            <Building2 className="w-6 h-6" />
          </div>
          <div>
            <h4 className="font-['Poppins'] font-bold text-sm text-[#0f172a]">Colaboradores</h4>
            <p className="text-xs text-slate-500">Conoce al equipo docente, directivos, Hermanas Teresianas y familias.</p>
          </div>
        </div>

        <div 
          onClick={() => setFiltros(prev => ({ ...prev, seccionActiva: 'videos' }))}
          className="bg-white border border-slate-200/90 rounded-2xl p-5 hover:border-[#0f172a] shadow-xs hover:shadow-md transition-all cursor-pointer flex items-center gap-4"
        >
          <div className="p-3 bg-red-50 text-red-600 rounded-xl">
            <Video className="w-6 h-6" />
          </div>
          <div>
            <h4 className="font-['Poppins'] font-bold text-sm text-[#0f172a]">Eventos</h4>
            <p className="text-xs text-slate-500">Graduaciones, festivales, viajes y momentos emotivos del ciclo.</p>
          </div>
        </div>

        <div 
          onClick={() => setFiltros(prev => ({ ...prev, seccionActiva: 'estadisticas' }))}
          className="bg-white border border-slate-200/90 rounded-2xl p-5 hover:border-[#0f172a] shadow-xs hover:shadow-md transition-all cursor-pointer flex items-center gap-4"
        >
          <div className="p-3 bg-amber-50 text-[#d97706] rounded-xl">
            <Award className="w-6 h-6" />
          </div>
          <div>
            <h4 className="font-['Poppins'] font-bold text-sm text-[#0f172a]">Hitos 2026</h4>
            <p className="text-xs text-slate-500">Recorrido cronológico, logros y estadísticas de nuestra comunidad.</p>
          </div>
        </div>
      </section>

      {/* Lightbox Modal for Directora General Message */}
      {isMensajeModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#0f172a]/85 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setIsMensajeModalOpen(false)}
        >
          <div
            className="bg-white rounded-2xl border border-slate-200 shadow-2xl max-w-5xl w-full max-h-[92vh] overflow-y-auto flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between gap-4">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-widest text-[#d97706]">
                  Directora General • Colegio La Florida 2026
                </p>
                <h3 className="text-lg font-['Poppins'] font-bold text-[#0f172a]">
                  Mensaje de la Mtra. Paula Sánchez Casado
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setIsMensajeModalOpen(false)}
                className="p-2 rounded-lg text-slate-500 hover:text-[#0f172a] hover:bg-slate-100 transition-colors"
                aria-label="Cerrar mensaje ampliado"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="bg-slate-50 p-4 sm:p-6 photo-protected-wrapper relative">
              <ProtectedHomeImage
                rawUrl={INICIO_MENSAJE_PAULA_FOTO}
                alt="Mensaje de la Directora General Mtra. Paula Sánchez Casado"
                className="w-full h-auto max-h-[76vh] object-contain mx-auto rounded-lg"
              />
              <div className="photo-protected-overlay" />
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
