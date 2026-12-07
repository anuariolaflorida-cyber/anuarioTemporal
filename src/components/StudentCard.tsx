import React, { useState, useEffect } from 'react';
import { Persona } from '../types';
import {
  normalizePhotoUrl,
  getGoogleDriveFallbackUrl,
  getGoogleDriveDirectViewUrl,
  FALLBACK_STUDENT_PHOTO,
} from '../lib/imageUtils';

interface StudentCardProps {
  alumno: Persona;
  onSelectPersona?: (persona: Persona) => void;
}

export const StudentCard: React.FC<StudentCardProps> = ({
  alumno,
  onSelectPersona,
}) => {
  const [imgSrc, setImgSrc] = useState(() => normalizePhotoUrl(alumno.foto));

  useEffect(() => {
    setImgSrc(normalizePhotoUrl(alumno.foto));
  }, [alumno.foto]);

  const handleImageError = () => {
    const fallback = getGoogleDriveFallbackUrl(alumno.foto);
    const direct = getGoogleDriveDirectViewUrl(alumno.foto);
    if (imgSrc !== fallback && imgSrc !== direct && fallback !== FALLBACK_STUDENT_PHOTO) {
      setImgSrc(fallback);
    } else if (imgSrc === fallback && direct !== FALLBACK_STUDENT_PHOTO) {
      setImgSrc(direct);
    } else if (imgSrc !== FALLBACK_STUDENT_PHOTO) {
      setImgSrc(FALLBACK_STUDENT_PHOTO);
    }
  };

  // Helper to extract and display First Name & Last Name (Nombre y Apellido) clearly
  const formatNombreCompleto = (raw: string) => {
    if (raw.includes(',')) {
      const parts = raw.split(',');
      const apellidos = parts[0].trim();
      const nombres = parts.slice(1).join(',').trim();
      return {
        nombrePrincipal: nombres,
        apellidos: apellidos,
        formatoReverso: false
      };
    }
    
    // Check if it's already "Nombre Apellido(s)"
    const words = raw.trim().split(/\s+/);
    if (words.length >= 3) {
      // Typically: [Nombre(s)] [Apellido Paterno] [Apellido Materno]
      const apellidos = words.slice(-2).join(' ');
      const nombres = words.slice(0, -2).join(' ');
      return {
        nombrePrincipal: nombres,
        apellidos: apellidos,
        formatoReverso: false
      };
    } else if (words.length === 2) {
      return {
        nombrePrincipal: words[0],
        apellidos: words[1],
        formatoReverso: false
      };
    }

    return {
      nombrePrincipal: raw,
      apellidos: '',
      formatoReverso: false
    };
  };

  const { nombrePrincipal, apellidos } = alumno.apellido
    ? { nombrePrincipal: alumno.nombre, apellidos: alumno.apellido }
    : formatNombreCompleto(alumno.nombre);

  return (
    <div
      id={`student-card-${alumno.id}`}
      onClick={() => onSelectPersona?.(alumno)}
      className="group bg-white rounded-2xl border border-slate-200/90 hover:border-[#0f172a] shadow-xs hover:shadow-md transition-all duration-200 overflow-hidden flex flex-col cursor-pointer select-none"
    >
      {/* 1. Foto: Proporción vertical 3:4 con capa protectora institucional contra descarga y clic derecho */}
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-slate-100 photo-protected-wrapper">
        <img
          src={imgSrc}
          alt={alumno.nombre}
          onError={handleImageError}
          referrerPolicy="no-referrer"
          draggable={false}
          onDragStart={(e) => e.preventDefault()}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 pointer-events-none select-none"
        />

        {/* Capa de protección institucional */}
        <div 
          className="photo-protected-overlay select-none cursor-pointer" 
          title="Fotografía protegida institucionalmente"
        />
      </div>

      {/* 2. Contenido Exclusivo: Nombre y Apellido, Grupo y Sección */}
      <div className="p-3.5 bg-white space-y-2 flex-1 flex flex-col justify-between">
        {/* Nombre y Apellido */}
        <div className="space-y-0.5">
          <h3 className="font-['Poppins'] font-bold text-sm text-[#0f172a] group-hover:text-[#d97706] transition-colors leading-snug">
            {nombrePrincipal}
          </h3>
          {apellidos && (
            <p className="text-xs font-medium text-slate-600 leading-snug">
              {apellidos}
            </p>
          )}
        </div>

        {/* Grupo y Sección */}
        <div className="flex flex-wrap items-center gap-1.5 pt-1">
          <span className="font-semibold bg-[#0f172a] text-white px-2 py-0.5 rounded text-[11px] shadow-xs">
            {alumno.grupo || 'Grupo'}
          </span>
          <span className="font-semibold bg-[#fef3c7] text-[#d97706] border border-[#d97706]/30 px-2 py-0.5 rounded text-[11px]">
            {alumno.seccion}
          </span>
        </div>
      </div>
    </div>
  );
};
