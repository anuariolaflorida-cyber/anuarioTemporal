import React, { useState, useEffect } from 'react';
import { GrupoDetalle, Persona } from '../types';
import { 
  normalizePhotoUrl, 
  getGoogleDriveFallbackUrl, 
  getGoogleDriveDirectViewUrl, 
  FALLBACK_STUDENT_PHOTO, 
  FALLBACK_GROUP_PHOTO 
} from '../lib/imageUtils';
import { Users, GraduationCap, ArrowRight, ShieldCheck } from 'lucide-react';

interface GroupCardProps {
  grupo: GrupoDetalle;
  alumnosCount: number;
  onSelectGrupo: (grupoId: string) => void;
}

export const GroupCard: React.FC<GroupCardProps> = ({
  grupo,
  alumnosCount,
  onSelectGrupo,
}) => {
  const [fotoGrupalSrc, setFotoGrupalSrc] = useState(() => normalizePhotoUrl(grupo.fotoGrupal));
  const [fallbackAttempt, setFallbackAttempt] = useState(0);

  useEffect(() => {
    setFotoGrupalSrc(normalizePhotoUrl(grupo.fotoGrupal));
    setFallbackAttempt(0);
  }, [grupo.fotoGrupal]);

  const handleGroupImgError = () => {
    if (fallbackAttempt === 0) {
      setFallbackAttempt(1);
      const fallbackUrl = getGoogleDriveFallbackUrl(grupo.fotoGrupal);
      if (fallbackUrl !== fotoGrupalSrc) {
        setFotoGrupalSrc(fallbackUrl);
        return;
      }
    } else if (fallbackAttempt === 1) {
      setFallbackAttempt(2);
      const directUrl = getGoogleDriveDirectViewUrl(grupo.fotoGrupal);
      if (directUrl !== fotoGrupalSrc) {
        setFotoGrupalSrc(directUrl);
        return;
      }
    }
    setFotoGrupalSrc(FALLBACK_GROUP_PHOTO);
  };

  return (
    <div
      id={`group-card-${grupo.id}`}
      onClick={() => onSelectGrupo(grupo.grupo)}
      className="group bg-white rounded-3xl border border-slate-200 hover:border-[#0f172a] shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col cursor-pointer select-none"
    >
      {/* 1. Official Group Photo (Panoramic 16:9) with protective layer */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100 photo-protected-wrapper">
        <img
          src={fotoGrupalSrc}
          alt={grupo.nombreGrupo}
          onError={handleGroupImgError}
          referrerPolicy="no-referrer"
          draggable={false}
          onDragStart={(e) => e.preventDefault()}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 pointer-events-none select-none"
        />

        {/* Protection layer */}
        <div 
          className="photo-protected-overlay select-none cursor-pointer"
          title="Fotografía grupal protegida institucionalmente"
        />

        {/* Overlay Badges */}
        <div className="absolute top-3 left-3 z-20 flex items-center gap-1.5">
          <span className="font-bold bg-[#0f172a] text-white px-3 py-1 rounded-full text-xs shadow-md">
            {grupo.nombreGrupo}
          </span>
        </div>

        <div className="absolute top-3 right-3 z-20">
          <span className="font-bold bg-white/90 backdrop-blur-xs text-[#0f172a] border border-slate-200 px-2.5 py-1 rounded-full text-xs shadow-xs flex items-center gap-1">
            <Users className="w-3.5 h-3.5 text-[#d97706]" />
            <span>{alumnosCount} Alumnos</span>
          </span>
        </div>

        {/* Bottom Banner inside Image */}
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0f172a]/80 via-[#0f172a]/40 to-transparent p-4 z-20 flex items-end justify-between">
          <div className="text-white">
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#fde68a] block">
              Foto Oficial de Generación
            </span>
            <h3 className="font-['Poppins'] font-bold text-lg text-white leading-tight">
              {grupo.nombreGrupo}
            </h3>
          </div>
        </div>
      </div>

      {/* 2. Body: Profesores Asignados (1, 2 o 3 profesores) */}
      <div className="p-5 flex-1 flex flex-col justify-between space-y-4 bg-white">
        
        {/* Teachers Avatars & Roles */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs font-bold text-slate-500 uppercase tracking-wider">
            <span>Cuerpo Docente ({grupo.profesores.length} {grupo.profesores.length === 1 ? 'Profesor' : 'Profesores'})</span>
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
          </div>

          <div className="space-y-2">
            {grupo.profesores.map((prof) => (
              <div
                key={prof.id}
                className="flex items-center gap-3 p-2 rounded-xl bg-slate-50 border border-slate-100 hover:bg-slate-100/80 transition"
              >
                <div className="w-9 h-11 rounded-lg overflow-hidden border border-slate-200 bg-white shrink-0">
                  <img
                    src={normalizePhotoUrl(prof.foto)}
                    alt={prof.nombre}
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = FALLBACK_STUDENT_PHOTO;
                    }}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <h4 className="font-['Poppins'] font-bold text-xs text-[#0f172a] truncate">
                    {prof.nombre}
                  </h4>
                  <div className="flex items-center gap-1.5 mt-0.5">
                    <span className="text-[10px] font-semibold px-1.5 py-0.2 rounded bg-[#fef3c7] text-[#d97706] border border-[#d97706]/30">
                      {prof.rol}
                    </span>
                    {prof.materia && (
                      <span className="text-[10px] text-slate-500 truncate hidden sm:inline">
                        • {prof.materia}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 3. Action Footer: Entrar al Grupo */}
        <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
          <span className="text-xs font-semibold text-slate-500">
            {alumnosCount} alumnos registrados
          </span>

          <span className="inline-flex items-center gap-1 text-xs font-bold text-[#d97706] group-hover:text-[#0f172a] transition-colors">
            <span>Ver Alumnos</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </span>
        </div>

      </div>
    </div>
  );
};
