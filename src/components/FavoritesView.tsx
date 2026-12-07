import React from 'react';
import { Persona } from '../types';
import {
  normalizePhotoUrl,
  getGoogleDriveFallbackUrl,
  getGoogleDriveDirectViewUrl,
  FALLBACK_STUDENT_PHOTO,
} from '../lib/imageUtils';
import { 
  Star, 
  Trash2, 
  ChevronRight, 
  GraduationCap, 
  ArrowLeft 
} from 'lucide-react';

interface FavoritesViewProps {
  favoritos: Persona[];
  onRemoveFavorito: (id: number) => void;
  onClearAll: () => void;
  onSelectPersona: (persona: Persona) => void;
  onGoBack: () => void;
}

export const FavoritesView: React.FC<FavoritesViewProps> = ({
  favoritos,
  onRemoveFavorito,
  onClearAll,
  onSelectPersona,
  onGoBack,
}) => {
  return (
    <div className="space-y-6 animate-fadeIn select-none">
      {/* Header Banner */}
      <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <button
            onClick={onGoBack}
            className="inline-flex items-center gap-1 text-xs font-bold text-slate-500 hover:text-[#0f172a] transition mb-2"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Volver al Directorio</span>
          </button>
          
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-xl bg-[#fef3c7] text-[#d97706]">
              <Star className="w-5 h-5 fill-[#d97706]" />
            </div>
            <h1 className="font-['Poppins'] font-bold text-2xl text-[#0f172a]">
              Mis Recuerdos Guardados
            </h1>
          </div>
          <p className="text-xs text-slate-500">
            Colección personal de tarjetas seleccionadas ({favoritos.length} guardadas)
          </p>
        </div>

        {favoritos.length > 0 && (
          <button
            onClick={onClearAll}
            className="px-4 py-2 rounded-xl text-xs font-semibold text-rose-600 bg-rose-50 hover:bg-rose-100 border border-rose-200 transition flex items-center gap-1.5"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>Vaciar Mis Recuerdos</span>
          </button>
        )}
      </div>

      {/* Empty State */}
      {favoritos.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-3xl p-12 text-center space-y-4 shadow-xs">
          <div className="w-16 h-16 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center mx-auto">
            <Star className="w-8 h-8" />
          </div>
          <div className="space-y-1 max-w-sm mx-auto">
            <h3 className="font-['Poppins'] font-bold text-lg text-[#0f172a]">
              Aún no tienes recuerdos guardados
            </h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              Explora las secciones de Preparatoria, Secundaria, Primaria y Preescolar para guardar las tarjetas de tus compañeros.
            </p>
          </div>
          <button
            onClick={onGoBack}
            className="px-6 py-2.5 bg-[#0f172a] hover:bg-[#1e293b] text-white text-xs font-bold rounded-xl shadow-xs transition"
          >
            Explorar Alumnos
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 sm:gap-5">
          {favoritos.map((persona) => (
            <div
              key={persona.id}
              onClick={() => onSelectPersona(persona)}
              className="group bg-white rounded-2xl border border-slate-200 hover:border-[#0f172a] shadow-xs hover:shadow-md transition-all duration-200 overflow-hidden flex flex-col cursor-pointer select-none relative"
            >
              {/* Photo 3:4 */}
              <div className="relative aspect-[3/4] w-full overflow-hidden bg-slate-100 photo-protected-wrapper">
                <img
                  src={normalizePhotoUrl(persona.foto)}
                  alt={persona.nombre}
                  onError={(e) => {
                    const img = e.target as HTMLImageElement;
                    const fallback = getGoogleDriveFallbackUrl(persona.foto);
                    const direct = getGoogleDriveDirectViewUrl(persona.foto);
                    if (img.src !== fallback && img.src !== direct && fallback !== FALLBACK_STUDENT_PHOTO) {
                      img.src = fallback;
                    } else if (img.src === fallback && direct !== FALLBACK_STUDENT_PHOTO) {
                      img.src = direct;
                    } else {
                      img.src = FALLBACK_STUDENT_PHOTO;
                    }
                  }}
                  referrerPolicy="no-referrer"
                  draggable={false}
                  onDragStart={(e) => e.preventDefault()}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 pointer-events-none select-none"
                />

                <div className="photo-protected-overlay select-none cursor-pointer" />

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onRemoveFavorito(persona.id);
                  }}
                  title="Quitar de recuerdos"
                  className="absolute top-2.5 right-2.5 z-20 p-1.5 rounded-full bg-white/90 hover:bg-white text-rose-500 hover:text-rose-700 shadow-xs transition"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Information: Nombre, Apellido, Grupo y Sección */}
              <div className="p-3.5 bg-white space-y-1.5 flex-1 flex flex-col justify-between">
                <div className="space-y-0.5">
                  <h3 className="font-['Poppins'] font-bold text-sm text-[#0f172a] group-hover:text-[#d97706] transition-colors leading-snug">
                    {persona.apellido
                      ? persona.nombre
                      : persona.nombre.includes(',')
                        ? persona.nombre.split(',').slice(1).join(',').trim()
                        : persona.nombre}
                  </h3>
                  {(persona.apellido || persona.nombre.includes(',')) && (
                    <p className="text-xs font-medium text-slate-600 leading-snug">
                      {persona.apellido || persona.nombre.split(',')[0].trim()}
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-1.5 pt-1">
                  <span className="font-semibold bg-[#0f172a] text-white px-2 py-0.5 rounded text-[11px] shadow-xs">
                    {persona.grupo || 'Grupo'}
                  </span>
                  <span className="font-semibold bg-[#fef3c7] text-[#d97706] border border-[#d97706]/30 px-2 py-0.5 rounded text-[11px]">
                    {persona.seccion}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
