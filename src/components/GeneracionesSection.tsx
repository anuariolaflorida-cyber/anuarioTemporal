import React, { useState, useEffect, useMemo } from 'react';
import { Persona, GeneracionCierreItem } from '../types';
import {
  GENERACIONES_CIERRE_DATA,
  PERSEVERANCIA_DATA,
} from '../data/generacionesData';
import {
  normalizePhotoUrl,
  getGoogleDriveFallbackUrl,
  getGoogleDriveDirectViewUrl,
} from '../lib/imageUtils';
import {
  Award,
  Camera,
  Film,
  GraduationCap,
  Heart,
  Maximize2,
  Play,
  Sparkles,
  Users,
  X,
} from 'lucide-react';

interface GeneracionesSectionProps {
  alumnos: Persona[];
}

interface LightboxItem {
  rawUrl: string;
  titulo: string;
  subtitulo: string;
  descripcion: string;
}

const ProtectedGenerationPhoto: React.FC<{
  rawUrl: string;
  alt: string;
  className?: string;
}> = ({ rawUrl, alt, className = 'w-full h-full object-cover' }) => {
  const [src, setSrc] = useState<string>(() => {
    const trimmed = (rawUrl || '').trim();
    return trimmed ? normalizePhotoUrl(trimmed) : '';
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
    setSrc(normalizePhotoUrl(trimmed));
    setAttempt(0);
    setFailed(false);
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
        return;
      }
    }
    setFailed(true);
  };

  if (failed || !src) return null;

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

export const GeneracionesSection: React.FC<GeneracionesSectionProps> = ({
  alumnos,
}) => {
  const [vistaFiltro, setVistaFiltro] = useState<'todas' | 'cierres' | 'perseverancia'>('todas');
  const [lightbox, setLightbox] = useState<LightboxItem | null>(null);
  const [isPlayingPerseverancia, setIsPlayingPerseverancia] = useState(false);

  useEffect(() => {
    if (!lightbox) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightbox(null);
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [lightbox]);

  const conteosPorCierre = useMemo(() => {
    const map: Record<string, number> = {};
    for (const item of GENERACIONES_CIERRE_DATA) {
      map[item.id] = alumnos.filter(
        (a) => a.seccion === item.nivel && a.grado === item.gradoCierre
      ).length;
    }
    return map;
  }, [alumnos]);

  const openPhotoLightbox = (item: GeneracionCierreItem) => {
    if (!item.foto.trim()) return;
    setLightbox({
      rawUrl: item.foto,
      titulo: item.titulo,
      subtitulo: item.subtitulo,
      descripcion: item.descripcion,
    });
  };

  return (
    <div className="space-y-8 animate-fadeIn select-none">
      {/* Header Card */}
      <div className="bg-white border border-slate-200/90 rounded-3xl p-5 sm:p-7 shadow-xs">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-5 border-b border-slate-100">
          <div>
            <div className="flex items-center gap-2 mb-1.5">
              <span className="text-[10px] font-bold text-[#d97706] uppercase tracking-widest bg-[#fef3c7] px-2.5 py-0.5 rounded-md border border-[#d97706]/20">
                Ciclo 2025 – 2026
              </span>
              <span className="text-xs text-slate-300">•</span>
              <span className="text-xs text-slate-500 font-medium">
                Cierre de Etapa y Perseverancia
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-['Poppins'] font-bold text-[#0f172a] tracking-tight">
              Generaciones 2026
            </h1>

            <p className="text-slate-500 text-xs sm:text-sm mt-1 max-w-2xl">
              Conmemoración de los cuatro grados que concluyen su sección —3° de Preescolar, 6° de Primaria, 3° de Secundaria y 6° de Preparatoria— y homenaje a nuestros alumnos de Perseverancia.
            </p>
          </div>

          {/* Sub-filter Pills */}
          <div className="flex flex-wrap items-center gap-1.5 p-1 bg-slate-100/90 rounded-2xl border border-slate-200 self-start lg:self-auto">
            <button
              type="button"
              onClick={() => setVistaFiltro('todas')}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
                vistaFiltro === 'todas'
                  ? 'bg-[#0f172a] text-white shadow-xs'
                  : 'text-slate-600 hover:text-[#0f172a] hover:bg-slate-200/70'
              }`}
            >
              Ver Todo
            </button>
            <button
              type="button"
              onClick={() => setVistaFiltro('cierres')}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
                vistaFiltro === 'cierres'
                  ? 'bg-[#0f172a] text-white shadow-xs'
                  : 'text-slate-600 hover:text-[#0f172a] hover:bg-slate-200/70'
              }`}
            >
              4 Grados de Cierre
            </button>
            <button
              type="button"
              onClick={() => setVistaFiltro('perseverancia')}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
                vistaFiltro === 'perseverancia'
                  ? 'bg-[#d97706] text-white shadow-xs'
                  : 'text-slate-600 hover:text-[#0f172a] hover:bg-slate-200/70'
              }`}
            >
              Perseverancia
            </button>
          </div>
        </div>
      </div>

      {/* =========================================================
          BLOQUE 1: 4 FOTOS DE GENERACIÓN POR GRADO QUE TERMINA
         ========================================================= */}
      {(vistaFiltro === 'todas' || vistaFiltro === 'cierres') && (
        <section className="space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-[#0f172a] text-[#d97706] flex items-center justify-center shadow-xs">
                <GraduationCap className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-lg sm:text-xl font-['Poppins'] font-bold text-[#0f172a]">
                  Fotografías por Grado que Culmina su Sección
                </h2>
                <p className="text-xs text-slate-500">
                  Una fotografía conmemorativa por cada nivel: 3° Preescolar, 6° Primaria, 3° Secundaria y 6° Preparatoria
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {GENERACIONES_CIERRE_DATA.map((item) => {
              const hasFoto = Boolean(item.foto.trim());
              const totalEnGrado = conteosPorCierre[item.id] ?? 0;

              return (
                <article
                  key={item.id}
                  id={`card-${item.id}`}
                  className="bg-white border border-slate-200/90 rounded-3xl overflow-hidden shadow-xs hover:shadow-md transition-all flex flex-col"
                >
                  {/* Photo Frame (2:1 Panoramic) */}
                  {hasFoto ? (
                    <button
                      type="button"
                      onClick={() => openPhotoLightbox(item)}
                      className="relative aspect-[2/1] w-full overflow-hidden bg-slate-900 photo-protected-wrapper group text-left cursor-pointer focus:outline-none"
                      title={`Ampliar fotografía de ${item.titulo}`}
                    >
                      <ProtectedGenerationPhoto
                        rawUrl={item.foto}
                        alt={`Fotografía oficial de ${item.titulo}`}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="photo-protected-overlay" />

                      <div className="absolute top-3.5 left-3.5 z-20 flex items-center gap-2">
                        <span className="px-3 py-1 rounded-full text-[11px] font-bold bg-[#0f172a]/90 text-white shadow-xs">
                          {item.nivel}
                        </span>
                        {item.esGraduacion && (
                          <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-[#d97706] text-white uppercase tracking-wider shadow-xs">
                            Graduados 2026
                          </span>
                        )}
                      </div>

                      <span className="absolute bottom-3 right-3 z-20 inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-black/70 text-white text-[11px] font-semibold opacity-0 group-hover:opacity-100 transition-opacity">
                        <Maximize2 className="w-3 h-3" />
                        <span>Ampliar</span>
                      </span>
                    </button>
                  ) : (
                    <div className="relative aspect-[2/1] w-full bg-slate-50 border-b border-slate-200 p-6 flex flex-col items-center justify-center text-center">
                      <div className="absolute top-3.5 left-3.5 flex items-center gap-2">
                        <span className="px-3 py-1 rounded-full text-[11px] font-bold bg-[#0f172a] text-white shadow-xs">
                          {item.nivel}
                        </span>
                        {item.esGraduacion && (
                          <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-[#d97706] text-white uppercase tracking-wider shadow-xs">
                            Graduados 2026
                          </span>
                        )}
                      </div>

                      <div className="w-12 h-12 rounded-2xl bg-white border border-slate-200 shadow-xs flex items-center justify-center mb-3">
                        <Camera className="w-6 h-6 text-[#d97706]" />
                      </div>
                      <p className="text-sm font-['Poppins'] font-bold text-[#0f172a]">
                        Fotografía Oficial · {item.titulo}
                      </p>
                      <p className="text-xs text-slate-500 mt-1 max-w-xs leading-relaxed">
                        Espacio reservado para la fotografía conmemorativa de {item.titulo}.
                      </p>
                    </div>
                  )}

                  {/* Details */}
                  <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between space-y-3">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[11px] font-bold uppercase tracking-widest text-[#d97706]">
                          {item.subtitulo}
                        </span>
                        <span className="text-[11px] font-semibold text-slate-600 bg-slate-100 px-2.5 py-0.5 rounded-full inline-flex items-center gap-1">
                          <Users className="w-3 h-3 text-[#0f172a]" />
                          {totalEnGrado} alumnos
                        </span>
                      </div>

                      <h3 className="text-lg sm:text-xl font-['Poppins'] font-bold text-[#0f172a] mt-1">
                        {item.titulo}
                      </h3>

                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mt-1.5">
                        {item.descripcion}
                      </p>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      )}

      {/* =========================================================
          BLOQUE 2: PERSEVERANCIA (DESDE PEQUEÑOS EN EL COLEGIO)
         ========================================================= */}
      {(vistaFiltro === 'todas' || vistaFiltro === 'perseverancia') && (
        <section
          id="section-perseverancia"
          className="bg-white border border-slate-200/90 rounded-3xl overflow-hidden shadow-xs"
        >
          <div className="h-1.5 bg-gradient-to-r from-[#0f172a] via-[#d97706] to-[#0f172a]" />

          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            {/* Video / Photo Slot */}
            <div className="lg:col-span-7 bg-slate-50 border-b lg:border-b-0 lg:border-r border-slate-200 p-6 sm:p-8 flex flex-col items-center justify-center min-h-[280px]">
              {PERSEVERANCIA_DATA.videoDriveId ? (
                <div className="w-full space-y-2.5">
                  <div className="w-full aspect-video rounded-2xl overflow-hidden border border-slate-200 bg-slate-900 shadow-md relative">
                    {isPlayingPerseverancia ? (
                      <iframe
                        src={`https://drive.google.com/file/d/${PERSEVERANCIA_DATA.videoDriveId}/preview`}
                        title="Video Oficial · Perseverancia Escolar 2026"
                        allow="autoplay; fullscreen"
                        allowFullScreen
                        className="w-full h-full border-0"
                      />
                    ) : (
                      <button
                        type="button"
                        onClick={() => setIsPlayingPerseverancia(true)}
                        className="w-full h-full relative group cursor-pointer focus:outline-none text-left photo-protected-wrapper"
                        title="Reproducir video conmemorativo de Perseverancia Escolar 2026"
                      >
                        <ProtectedGenerationPhoto
                          rawUrl={PERSEVERANCIA_DATA.foto}
                          alt="Miniatura del Video de Perseverancia Escolar 2026 - Colegio La Florida"
                          className="w-full h-full object-cover object-[50%_15%] group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="photo-protected-overlay" />
                        <div className="absolute inset-0 bg-[#0f172a]/20 group-hover:bg-[#0f172a]/10 transition-colors" />

                        <div className="absolute inset-0 flex flex-col items-center justify-center z-20 gap-2">
                          <div className="w-16 h-16 rounded-full bg-[#0f172a]/90 text-[#d97706] border-2 border-[#d97706]/80 flex items-center justify-center shadow-xl group-hover:scale-110 group-hover:bg-[#0f172a] transition-all duration-300">
                            <Play className="w-7 h-7 fill-[#d97706] ml-0.5" />
                          </div>
                          <span className="px-3.5 py-1 rounded-full bg-[#0f172a]/85 backdrop-blur-xs text-white text-xs font-bold tracking-wide shadow-md">
                            Reproducir Video
                          </span>
                        </div>
                      </button>
                    )}
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-[11px] font-medium text-slate-500 flex items-center gap-1.5">
                      <Film className="w-3.5 h-3.5 text-[#d97706]" />
                      <span>Video Conmemorativo · Perseverancia Escolar 2026</span>
                    </p>
                    {isPlayingPerseverancia && (
                      <button
                        type="button"
                        onClick={() => setIsPlayingPerseverancia(false)}
                        className="text-[11px] font-semibold text-[#0f172a] hover:text-[#d97706] transition-colors"
                      >
                        Volver a la portada
                      </button>
                    )}
                  </div>
                </div>
              ) : PERSEVERANCIA_DATA.foto.trim() ? (
                <button
                  type="button"
                  onClick={() =>
                    setLightbox({
                      rawUrl: PERSEVERANCIA_DATA.foto,
                      titulo: PERSEVERANCIA_DATA.titulo,
                      subtitulo: PERSEVERANCIA_DATA.subtitulo,
                      descripcion: PERSEVERANCIA_DATA.descripcion,
                    })
                  }
                  className="w-full aspect-[16/9] rounded-2xl overflow-hidden border border-slate-200 bg-slate-900 photo-protected-wrapper relative group cursor-pointer focus:outline-none"
                >
                  <ProtectedGenerationPhoto
                    rawUrl={PERSEVERANCIA_DATA.foto}
                    alt="Fotografía de Alumnos de Perseverancia - Colegio La Florida"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="photo-protected-overlay" />
                  <span className="absolute bottom-3 right-3 z-20 inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-black/70 text-white text-[11px] font-semibold opacity-0 group-hover:opacity-100 transition-opacity">
                    <Maximize2 className="w-3 h-3" />
                    <span>Ampliar</span>
                  </span>
                </button>
              ) : (
                <div className="w-full max-w-xl aspect-[16/9] rounded-2xl border border-dashed border-slate-300 bg-white flex flex-col items-center justify-center p-6 text-center">
                  <div className="w-12 h-12 rounded-2xl bg-[#fef3c7] border border-[#d97706]/30 flex items-center justify-center mb-3">
                    <Heart className="w-6 h-6 text-[#d97706]" />
                  </div>
                  <p className="text-sm font-['Poppins'] font-bold text-[#0f172a]">
                    Fotografía Oficial · Perseverancia 2026
                  </p>
                  <p className="text-xs text-slate-500 mt-1 max-w-sm leading-relaxed">
                    Espacio reservado para la fotografía grupal de los alumnos que han permanecido en el Colegio La Florida desde pequeños.
                  </p>
                </div>
              )}
            </div>

            {/* Editorial Details & Student List */}
            <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-center space-y-4">
              <div className="inline-flex items-center gap-1.5 w-fit px-3 py-1 rounded-full bg-[#fef3c7] text-[#d97706] border border-[#d97706]/30 text-[11px] font-bold uppercase tracking-wider">
                <Award className="w-3.5 h-3.5" />
                <span>Reconocimiento Especial</span>
              </div>

              <div>
                <p className="text-[11px] font-bold uppercase tracking-widest text-[#d97706]">
                  {PERSEVERANCIA_DATA.subtitulo}
                </p>
                <h2 className="text-2xl font-['Poppins'] font-bold text-[#0f172a] mt-1">
                  {PERSEVERANCIA_DATA.titulo}
                </h2>
              </div>

              <p className="text-sm text-slate-600 leading-relaxed">
                {PERSEVERANCIA_DATA.descripcion}
              </p>

              <div className="pt-4 border-t border-slate-200 space-y-2.5">
                <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#0f172a]">
                  <Sparkles className="w-3.5 h-3.5 text-[#d97706]" />
                  <span>Alumnos Distinguidos por Perseverancia</span>
                </div>

                {PERSEVERANCIA_DATA.alumnos.length > 0 ? (
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {PERSEVERANCIA_DATA.alumnos.map((al, idx) => (
                      <li
                        key={idx}
                        className="text-xs font-medium text-slate-700 bg-slate-50 border border-slate-200 rounded-xl px-3 py-2"
                      >
                        <span className="font-bold text-[#0f172a] block">
                          {al.nombre}
                        </span>
                        {al.detalle && (
                          <span className="text-[11px] text-slate-500">
                            {al.detalle}
                          </span>
                        )}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Disfruta el video homenaje dedicado a los estudiantes que han crecido junto al Colegio La Florida desde sus primeros años escolares.
                  </p>
                )}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Lightbox Modal */}
      {lightbox && (
        <div
          className="fixed inset-0 z-50 bg-[#0f172a]/80 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setLightbox(null)}
        >
          <div
            className="bg-white rounded-2xl border border-slate-200 shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between gap-4">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-widest text-[#d97706]">
                  {lightbox.subtitulo}
                </p>
                <h3 className="text-lg font-['Poppins'] font-bold text-[#0f172a]">
                  {lightbox.titulo}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setLightbox(null)}
                className="p-2 rounded-lg text-slate-500 hover:text-[#0f172a] hover:bg-slate-100 transition-colors"
                aria-label="Cerrar vista ampliada"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="bg-slate-50 p-4 sm:p-6 photo-protected-wrapper relative">
              <ProtectedGenerationPhoto
                rawUrl={lightbox.rawUrl}
                alt={lightbox.titulo}
                className="w-full h-auto max-h-[62vh] object-contain mx-auto rounded-lg"
              />
              <div className="photo-protected-overlay" />
            </div>

            <div className="px-6 py-4 border-t border-slate-200 bg-white">
              <p className="text-sm text-slate-700 leading-relaxed">
                {lightbox.descripcion}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
