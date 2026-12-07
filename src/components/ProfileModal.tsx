import React, { useState, useEffect } from 'react';
import { Persona } from '../types';
import {
  normalizePhotoUrl,
  getGoogleDriveFallbackUrl,
  getGoogleDriveDirectViewUrl,
  FALLBACK_STUDENT_PHOTO,
} from '../lib/imageUtils';
import { 
  X, 
  GraduationCap, 
  Building2
} from 'lucide-react';

interface ProfileModalProps {
  persona: Persona | null;
  onClose: () => void;
  isFavorito?: boolean;
  onToggleFavorito?: (id: number) => void;
}

export const ProfileModal: React.FC<ProfileModalProps> = ({
  persona,
  onClose,
}) => {
  const [imgSrc, setImgSrc] = useState<string>(() =>
    persona ? normalizePhotoUrl(persona.foto) : FALLBACK_STUDENT_PHOTO
  );
  const [imgFailed, setImgFailed] = useState<boolean>(false);

  useEffect(() => {
    if (persona) {
      const trimmed = (persona.foto || '').trim();
      setImgSrc(trimmed ? normalizePhotoUrl(trimmed) : '');
      setImgFailed(!trimmed);
    }
  }, [persona]);

  const handleImageError = () => {
    if (!persona) return;
    const fallback = getGoogleDriveFallbackUrl(persona.foto);
    const direct = getGoogleDriveDirectViewUrl(persona.foto);
    if (imgSrc !== fallback && imgSrc !== direct && fallback !== FALLBACK_STUDENT_PHOTO) {
      setImgSrc(fallback);
    } else if (imgSrc === fallback && direct !== FALLBACK_STUDENT_PHOTO) {
      setImgSrc(direct);
    } else if (persona.tipo === 'Alumno' && imgSrc !== FALLBACK_STUDENT_PHOTO) {
      setImgSrc(FALLBACK_STUDENT_PHOTO);
    } else {
      setImgFailed(true);
    }
  };

  if (!persona) return null;

  const isAlumno = persona.tipo === 'Alumno';

  const getNombreYApellido = (p: Persona): { nombrePrincipal: string; apellidos: string } => {
    if (p.apellido) {
      return { nombrePrincipal: p.nombre, apellidos: p.apellido };
    }
    if (p.nombre.includes(',')) {
      const parts = p.nombre.split(',');
      return {
        nombrePrincipal: parts.slice(1).join(',').trim(),
        apellidos: parts[0].trim(),
      };
    }
    if (p.tipo === 'Alumno') {
      const words = p.nombre.trim().split(/\s+/);
      if (words.length >= 3) {
        return {
          nombrePrincipal: words.slice(0, -2).join(' '),
          apellidos: words.slice(-2).join(' '),
        };
      }
      if (words.length === 2) {
        return {
          nombrePrincipal: words[0],
          apellidos: words[1],
        };
      }
    }
    return { nombrePrincipal: p.nombre, apellidos: '' };
  };

  const { nombrePrincipal, apellidos } = getNombreYApellido(persona);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#0f172a]/70 backdrop-blur-xs animate-fadeIn">
      <div className="fixed inset-0" onClick={onClose} />

      <div 
        id={`modal-profile-${persona.id}`}
        className="relative z-10 w-full max-w-lg bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-2xl my-auto text-slate-800 animate-fadeIn"
      >
        {/* Top Gold / Amber Accent Bar */}
        <div className="h-2 bg-[#d97706] w-full" />

        {/* Close Button */}
        <button
          id="btn-close-profile-modal"
          onClick={onClose}
          className="absolute top-4 right-4 z-30 p-2 rounded-full bg-slate-100 hover:bg-slate-200 border border-slate-200 text-slate-500 hover:text-slate-900 transition shadow-xs"
          title="Cerrar ficha"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Modal Content: Exclusively Foto, Nombre, Apellido, Grupo y Sección */}
        <div className="p-6 sm:p-8 space-y-6">
          <div className="flex flex-col items-center text-center space-y-4 pt-2">
            
            {/* Framed Portrait with Security Layer */}
            <div className="relative photo-protected-wrapper">
              <div className="w-44 h-56 sm:w-52 sm:h-64 rounded-2xl overflow-hidden border-4 border-slate-100 shadow-xl bg-slate-100 relative">
                {!isAlumno && (imgFailed || !imgSrc) ? (
                  <div className="w-full h-full bg-gradient-to-br from-[#0f172a] via-[#1e293b] to-[#0f172a] flex flex-col items-center justify-center p-4 text-center select-none">
                    <div className="w-20 h-20 rounded-2xl bg-[#d97706]/20 border border-[#d97706]/50 flex items-center justify-center mb-3">
                      <span className="font-['Poppins'] font-bold text-2xl text-[#fef3c7] tracking-wider">
                        {`${nombrePrincipal.charAt(0)}${(apellidos || '').charAt(0)}`.toUpperCase() || 'CF'}
                      </span>
                    </div>
                    <span className="text-[11px] font-semibold uppercase tracking-widest text-slate-300">
                      {persona.grupo}
                    </span>
                  </div>
                ) : (
                  <img
                    src={imgSrc || FALLBACK_STUDENT_PHOTO}
                    alt={persona.nombre}
                    onError={handleImageError}
                    referrerPolicy="no-referrer"
                    draggable={false}
                    onDragStart={(e) => e.preventDefault()}
                    className="w-full h-full object-cover pointer-events-none select-none"
                  />
                )}
                
                {/* Mandatory Transparent Protection Layer */}
                <div 
                  className="photo-protected-overlay select-none cursor-default" 
                  title="Fotografía protegida institucionalmente"
                />
              </div>
            </div>

            {/* Information: Nombre, Apellido, Cargo / Grupo y Sección */}
            <div className="space-y-2 max-w-md">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-[#fef3c7] text-[#d97706] border border-[#d97706]/30">
                {isAlumno ? (
                  <GraduationCap className="w-3.5 h-3.5" />
                ) : (
                  <Building2 className="w-3.5 h-3.5" />
                )}
                <span>
                  {isAlumno
                    ? `${persona.seccion} • ${persona.grupo}`
                    : persona.subseccionInstitucional === 'Profesores'
                      ? `Profesores • ${persona.grupo}`
                      : persona.grupo}
                </span>
              </div>

              <div className="space-y-0.5">
                <h2 className="font-['Poppins'] font-bold text-xl sm:text-2xl text-[#0f172a] tracking-tight leading-snug">
                  {nombrePrincipal}
                </h2>
                {apellidos && (
                  <p className="text-sm sm:text-base font-medium text-slate-600">
                    {apellidos}
                  </p>
                )}
              </div>

              {!isAlumno && persona.cargo && (
                <p className="text-xs font-semibold text-[#8B7322] bg-[#fef3c7]/60 border border-[#d97706]/20 rounded-lg px-3 py-1.5 inline-block">
                  {persona.cargo}
                </p>
              )}
            </div>

          </div>

          {/* Close Action */}
          <div className="pt-4 border-t border-slate-100 flex items-center justify-center">
            <button
              onClick={onClose}
              className="w-full sm:w-auto px-8 py-2.5 rounded-xl bg-[#0f172a] hover:bg-[#1e293b] text-white font-bold text-xs transition shadow-xs"
            >
              Cerrar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
