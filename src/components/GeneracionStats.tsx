import React from 'react';
import { ESTADISTICAS_COLEGIO, HITOS_CRONOLOGICOS } from '../data/mockData';
import { 
  Users, 
  GraduationCap, 
  Building2, 
  Calendar, 
  Trophy
} from 'lucide-react';

export const GeneracionStats: React.FC = () => {
  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Banner */}
      <div className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 shadow-xs">
        <div className="max-w-3xl space-y-2">
          <span className="text-[10px] font-bold text-[#8B7322] uppercase tracking-widest bg-[#D4AF37]/15 px-2 py-0.5 rounded">
            Memoria Institucional 2025 - 2026
          </span>
          <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#0B2447] tracking-tight">
            La Generación 2026 en Números y Recuerdos
          </h2>
          <p className="text-slate-500 text-sm leading-relaxed">
            Un ciclo escolar memorable que marcó la historia del Colegio La Florida a través del esfuerzo, la amistad y los logros compartidos.
          </p>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
        <div className="bg-white border border-slate-200 rounded-xl p-5 text-center space-y-1 shadow-xs">
          <div className="w-10 h-10 rounded-lg bg-[#0B2447]/5 text-[#0B2447] flex items-center justify-center mx-auto mb-2 border border-slate-200">
            <GraduationCap className="w-5 h-5 text-[#0B2447]" />
          </div>
          <span className="font-serif font-bold text-3xl text-[#0B2447] block">
            {ESTADISTICAS_COLEGIO.totalAlumnos}
          </span>
          <span className="text-xs font-bold uppercase tracking-wider text-slate-700 block">
            Alumnos Matriculados
          </span>
          <p className="text-[11px] text-slate-400">Preescolar a Preparatoria</p>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-5 text-center space-y-1 shadow-xs">
          <div className="w-10 h-10 rounded-lg bg-[#0B2447]/5 text-[#0B2447] flex items-center justify-center mx-auto mb-2 border border-slate-200">
            <Building2 className="w-5 h-5 text-[#0B2447]" />
          </div>
          <span className="font-serif font-bold text-3xl text-[#0B2447] block">
            {ESTADISTICAS_COLEGIO.totalColaboradores}
          </span>
          <span className="text-xs font-bold uppercase tracking-wider text-slate-700 block">
            Colaboradores
          </span>
          <p className="text-[11px] text-slate-400">Docentes, Directivos y Staff</p>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-5 text-center space-y-1 shadow-xs">
          <div className="w-10 h-10 rounded-lg bg-[#0B2447]/5 text-[#0B2447] flex items-center justify-center mx-auto mb-2 border border-slate-200">
            <Users className="w-5 h-5 text-[#0B2447]" />
          </div>
          <span className="font-serif font-bold text-3xl text-[#0B2447] block">
            {ESTADISTICAS_COLEGIO.gruposTotales}
          </span>
          <span className="text-xs font-bold uppercase tracking-wider text-slate-700 block">
            Grupos Escolares
          </span>
          <p className="text-[11px] text-slate-400">Convivencia e integración</p>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-5 text-center space-y-1 shadow-xs">
          <div className="w-10 h-10 rounded-lg bg-[#0B2447]/5 text-[#0B2447] flex items-center justify-center mx-auto mb-2 border border-slate-200">
            <Trophy className="w-5 h-5 text-[#8B7322]" />
          </div>
          <span className="font-serif font-bold text-3xl text-[#0B2447] block">
            58
          </span>
          <span className="text-xs font-bold uppercase tracking-wider text-slate-700 block">
            Años de Tradición
          </span>
          <p className="text-[11px] text-slate-400">Fundado en 1968</p>
        </div>
      </div>

      {/* Distribution by Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Academic distribution */}
        <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4 shadow-xs">
          <h3 className="font-serif font-bold text-base text-[#0B2447] flex items-center gap-2 uppercase tracking-wide">
            <GraduationCap className="w-4 h-4 text-[#8B7322]" />
            <span>Alumnado por Nivel Educativo</span>
          </h3>

          <div className="space-y-3">
            {Object.entries(ESTADISTICAS_COLEGIO.alumnosPorNivel).map(([nivel, cant]) => {
              const porcentaje = Math.round((cant / ESTADISTICAS_COLEGIO.totalAlumnos) * 100);
              return (
                <div key={nivel} className="space-y-1">
                  <div className="flex justify-between text-xs font-semibold">
                    <span className="text-slate-600">{nivel}</span>
                    <span className="text-[#0B2447] font-bold">{cant} Alumnos ({porcentaje}%)</span>
                  </div>
                  <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden border border-slate-200">
                    <div
                      className="h-full bg-[#0B2447] rounded-full"
                      style={{ width: `${porcentaje}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Staff distribution */}
        <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4 shadow-xs">
          <h3 className="font-serif font-bold text-base text-[#0B2447] flex items-center gap-2 uppercase tracking-wide">
            <Building2 className="w-4 h-4 text-[#8B7322]" />
            <span>Colaboradores por Departamento</span>
          </h3>

          <div className="grid grid-cols-2 gap-2.5 text-xs">
            {Object.entries(ESTADISTICAS_COLEGIO.personalPorArea).map(([area, cant]) => (
              <div key={area} className="p-3 bg-slate-50 rounded-lg border border-slate-200 flex items-center justify-between">
                <span className="text-slate-700 font-medium truncate mr-1">{area}</span>
                <span className="font-bold text-[#0B2447] px-2 py-0.5 bg-white rounded border border-slate-200 shadow-2xs">
                  {cant}
                </span>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Timeline of Major Milestones 2025-2026 */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6 shadow-xs">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-[#0B2447]/5 border border-slate-200 text-[#0B2447]">
            <Calendar className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-serif font-bold text-lg text-[#0B2447] uppercase tracking-wide">
              Línea del Tiempo • Ciclo Escolar 2025 - 2026
            </h3>
            <p className="text-xs text-slate-500">
              Los grandes acontecimientos que marcaron nuestra memoria colectiva
            </p>
          </div>
        </div>

        <div className="relative border-l-2 border-[#D4AF37] ml-4 sm:ml-6 space-y-6 pl-6 sm:pl-8">
          {HITOS_CRONOLOGICOS.map((hito, idx) => (
            <div key={idx} className="relative group">
              {/* Dot */}
              <div className="absolute -left-[31px] sm:-left-[39px] top-1.5 w-3.5 h-3.5 rounded-full bg-white border-3 border-[#0B2447] group-hover:scale-125 transition-transform" />
              
              <div className="space-y-1 bg-slate-50 p-4 rounded-xl border border-slate-200 group-hover:border-[#0B2447]/40 transition-colors">
                <span className="inline-block text-[10px] font-bold uppercase tracking-wider text-[#8B7322] px-2 py-0.5 rounded bg-[#D4AF37]/15">
                  {hito.mes}
                </span>
                <h4 className="font-serif font-bold text-sm text-[#0B2447] uppercase tracking-tight">
                  {hito.titulo}
                </h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {hito.descripcion}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
