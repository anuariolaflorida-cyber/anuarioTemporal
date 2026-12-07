import React, { useState, useEffect } from 'react';
import { ProfesorGrupo } from '../types';
import { 
  normalizePhotoUrl, 
  getGoogleDriveFallbackUrl, 
  getGoogleDriveDirectViewUrl, 
  FALLBACK_STUDENT_PHOTO 
} from '../lib/imageUtils';
import { GraduationCap, Award, BookOpen } from 'lucide-react';

interface TeacherCardProps {
  profesor: ProfesorGrupo;
}

export const TeacherCard: React.FC<TeacherCardProps> = ({ profesor }) => {
  const [imgSrc, setImgSrc] = useState(() => normalizePhotoUrl(profesor.foto));
  const [fallbackAttempt, setFallbackAttempt] = useState(0);

  useEffect(() => {
    setImgSrc(normalizePhotoUrl(profesor.foto));
    setFallbackAttempt(0);
  }, [profesor.foto]);

  const handleImageError = () => {
    if (fallbackAttempt === 0) {
      setFallbackAttempt(1);
      const fallbackUrl = getGoogleDriveFallbackUrl(profesor.foto);
      if (fallbackUrl !== imgSrc) {
        setImgSrc(fallbackUrl);
        return;
      }
    } else if (fallbackAttempt === 1) {
      setFallbackAttempt(2);
      const directUrl = getGoogleDriveDirectViewUrl(profesor.foto);
      if (directUrl !== imgSrc) {
        setImgSrc(directUrl);
        return;
      }
    }
    setImgSrc(FALLBACK_STUDENT_PHOTO);
  };

  const getRoleBadgeStyle = (rol: string) => {
    const lower = (rol || '').toLowerCase();
    if (lower === 'titular') {
      return 'bg-[#d97706] text-white shadow-xs';
    }
    if (lower.includes('titular español') || lower.includes('español')) {
      return 'bg-[#1e40af] text-white shadow-xs';
    }
    if (lower.includes('titular inglés') || lower.includes('inglés') || lower.includes('english')) {
      return 'bg-[#047857] text-white shadow-xs';
    }
    if (lower.includes('asistente')) {
      return 'bg-[#7c3aed] text-white shadow-xs';
    }
    if (lower.includes('titular')) {
      return 'bg-[#d97706] text-white shadow-xs';
    }
    return 'bg-[#0f172a] text-white';
  };

  const getTeacherDisplayName = () => {
    if (!profesor.nombre || profesor.nombre.trim() === '' || profesor.nombre.toLowerCase().includes('pendiente')) {
      return profesor.rol || 'Docente Asignado';
    }
    return profesor.nombre;
  };

  const isPendingName = !profesor.nombre || profesor.nombre.trim() === '' || profesor.nombre.toLowerCase().includes('pendiente') || profesor.nombre === 'Docente Asignado';

  return (
    <div
      id={`teacher-card-${profesor.id}`}
      className="group bg-gradient-to-b from-white to-slate-50/70 rounded-2xl border-2 border-[#d97706]/30 hover:border-[#d97706] shadow-xs hover:shadow-md transition-all duration-200 overflow-hidden flex flex-col select-none"
    >
      {/* 1. Portrait Photo in 3:4 aspect ratio with protective overlay and teacher badge */}
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-slate-100 photo-protected-wrapper">
        <img
          src={imgSrc}
          alt={profesor.nombre || 'Fotografía de Profesor'}
          onError={handleImageError}
          referrerPolicy="no-referrer"
          draggable={false}
          onDragStart={(e) => e.preventDefault()}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 pointer-events-none select-none"
        />

        {/* Protection overlay */}
        <div
          className="photo-protected-overlay select-none cursor-default"
          title="Fotografía docente protegida institucionalmente"
        />

        {/* Top Floating Badge */}
        <div className="absolute top-2.5 left-2.5 z-20">
          <span className={`inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full ${getRoleBadgeStyle(profesor.rol)}`}>
            <Award className="w-3 h-3 shrink-0" />
            <span>{profesor.rol || 'Docente'}</span>
          </span>
        </div>
      </div>

      {/* 2. Teacher Info: Nombre, Apellidos, Rol y Materia */}
      <div className="p-3.5 bg-white space-y-1.5 flex-1 flex flex-col justify-between border-t border-slate-100">
        <div>
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#d97706] block">
              Cuerpo Docente
            </span>
            {isPendingName && (
              <span className="text-[9px] font-semibold text-amber-700 bg-amber-50 px-1.5 py-0.2 rounded border border-amber-200/60">
                Foto Vinculada
              </span>
            )}
          </div>
          <h3 className="font-['Poppins'] font-bold text-sm text-[#0f172a] group-hover:text-[#d97706] transition-colors leading-snug">
            {getTeacherDisplayName()}
          </h3>
        </div>

        {profesor.materia && (
          <div className="pt-1.5 border-t border-slate-100 flex items-center gap-1.5 text-[11px] text-slate-600">
            <BookOpen className="w-3 h-3 text-[#d97706] shrink-0" />
            <span className="truncate">{profesor.materia}</span>
          </div>
        )}
      </div>
    </div>
  );
};
