import React from 'react';
import { 
  Home,
  GraduationCap, 
  Building2, 
  Video, 
  BookOpen, 
  Search, 
  Star, 
  X, 
  Award,
  Sparkles,
  Trophy
} from 'lucide-react';
import { FiltrosBusqueda, SeccionAcademica } from '../types';

interface NavbarProps {
  filtros: FiltrosBusqueda;
  setFiltros: React.Dispatch<React.SetStateAction<FiltrosBusqueda>>;
  totalResultados: number;
  totalFavoritos: number;
}

export const Navbar: React.FC<NavbarProps> = ({
  filtros,
  setFiltros,
  totalResultados,
  totalFavoritos,
}) => {
  const searchInputRef = React.useRef<HTMLInputElement>(null);

  // Keyboard shortcut '/' to search
  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === '/' && document.activeElement !== searchInputRef.current) {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleSelectNivel = (nivel: SeccionAcademica) => {
    const mapSec: Record<SeccionAcademica, FiltrosBusqueda['seccionActiva']> = {
      'Preescolar': 'preescolar',
      'Primaria': 'primaria',
      'Secundaria': 'secundaria',
      'Preparatoria': 'preparatoria'
    };
    setFiltros(prev => ({
      ...prev,
      seccionActiva: mapSec[nivel],
      nivelAcademico: nivel,
      gradoSeleccionado: 'Todos',
      grupoSeleccionado: 'Todos',
      busqueda: ''
    }));
  };

  return (
    <header className="sticky top-0 z-40 bg-[#0f172a] text-white shadow-md transition-all border-b border-slate-800 select-none">
      {/* Top Navigation Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-3 py-3">
          
          {/* Logo & School Name */}
          <div className="flex items-center justify-between w-full md:w-auto">
            <button
              id="btn-brand-home"
              onClick={() => setFiltros(prev => ({ ...prev, seccionActiva: 'inicio', busqueda: '' }))}
              className="flex items-center space-x-3 text-left group focus:outline-none rounded-lg py-1 pr-2"
            >
              {/* Amber Heraldic Crest */}
              <div className="w-10 h-10 bg-[#d97706] rounded-xl flex items-center justify-center font-['Poppins'] text-xl font-bold text-white shadow-md group-hover:scale-105 transition-transform">
                F
              </div>

              <div>
                <h1 className="text-base sm:text-lg font-['Poppins'] font-bold tracking-tight leading-none text-white">
                  COLEGIO LA FLORIDA
                </h1>
                <p className="text-[10px] uppercase tracking-widest text-[#d97706] font-bold mt-0.5">
                  Anuario Digital 2026
                </p>
              </div>
            </button>

            {/* Mobile Favorites Button */}
            <div className="flex items-center gap-1.5 md:hidden">
              <button
                id="btn-mobile-favs"
                onClick={() => setFiltros(prev => ({ ...prev, seccionActiva: 'favoritos' }))}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-semibold ${
                  filtros.seccionActiva === 'favoritos'
                    ? 'bg-[#d97706] text-white border-[#d97706] font-bold'
                    : 'bg-[#1e293b] text-white border-slate-700'
                }`}
              >
                <Star className={`w-3.5 h-3.5 ${totalFavoritos > 0 ? 'text-[#d97706] fill-[#d97706]' : ''}`} />
                <span>{totalFavoritos}</span>
              </button>
            </div>
          </div>

          {/* Center Search Bar */}
          <div className="w-full md:max-w-md relative">
            <div className="relative flex items-center">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 pointer-events-none" />
              <input
                ref={searchInputRef}
                id="input-global-search"
                type="text"
                value={filtros.busqueda}
                onChange={(e) => setFiltros(prev => ({ ...prev, busqueda: e.target.value }))}
                placeholder="Buscar por nombre, grupo, sección..."
                className="w-full bg-[#1e293b] border border-slate-700 focus:border-[#d97706] rounded-full py-1.5 pl-10 pr-20 text-xs sm:text-sm text-white placeholder:text-slate-400 focus:outline-none focus:bg-[#1e293b]/90 transition-all"
              />
              <div className="absolute right-2.5 flex items-center gap-1.5">
                {filtros.busqueda ? (
                  <button
                    id="btn-clear-search"
                    onClick={() => setFiltros(prev => ({ ...prev, busqueda: '' }))}
                    className="p-1 rounded-full text-slate-400 hover:text-white hover:bg-slate-700"
                    title="Borrar búsqueda"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                ) : (
                  <kbd className="hidden sm:inline-block px-1.5 py-0.5 text-[10px] font-mono text-slate-400 bg-slate-800 border border-slate-700 rounded shadow-xs">
                    /
                  </kbd>
                )}
                {filtros.busqueda && (
                  <span className="text-[11px] font-bold text-white bg-[#d97706] px-2 py-0.5 rounded-full">
                    {totalResultados}
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Desktop Right Controls (Favorites) */}
          <div className="hidden md:flex items-center gap-2.5">
            {/* Favorites View Button */}
            <button
              id="btn-desktop-favs"
              onClick={() => setFiltros(prev => ({ ...prev, seccionActiva: 'favoritos' }))}
              className={`flex items-center gap-2 px-3.5 py-1.5 rounded-full border text-xs font-semibold transition-all ${
                filtros.seccionActiva === 'favoritos'
                  ? 'bg-[#d97706] text-white border-[#d97706] shadow font-bold'
                  : 'bg-[#1e293b] text-white border-slate-700 hover:bg-slate-800'
              }`}
            >
              <Star className={`w-3.5 h-3.5 ${totalFavoritos > 0 ? 'text-[#d97706] fill-[#d97706]' : 'text-slate-400'}`} />
              <span>Mis Recuerdos</span>
              {totalFavoritos > 0 && (
                <span className={`text-[10px] px-1.5 py-0.2 rounded-full font-bold ${
                  filtros.seccionActiva === 'favoritos' ? 'bg-[#0f172a] text-[#d97706]' : 'bg-[#d97706] text-white'
                }`}>
                  {totalFavoritos}
                </span>
              )}
            </button>
          </div>

        </div>
      </div>

      {/* Sub-navigation Tabs */}
      <div className="bg-white border-b border-slate-200 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center space-x-4 sm:space-x-6 overflow-x-auto h-12 scrollbar-none">
            
            {/* Inicio (Cover + Director Message) */}
            <button
              id="tab-nav-inicio"
              onClick={() => setFiltros(prev => ({ ...prev, seccionActiva: 'inicio', busqueda: '' }))}
              className={`flex items-center space-x-1.5 text-xs sm:text-sm h-full border-b-2 transition-all whitespace-nowrap font-bold ${
                filtros.seccionActiva === 'inicio'
                  ? 'text-[#0f172a] border-[#0f172a]'
                  : 'text-slate-500 hover:text-[#0f172a] border-transparent font-medium'
              }`}
            >
              <Home className="w-4 h-4 text-[#0f172a]" />
              <span className="uppercase tracking-wider">Inicio</span>
            </button>

            {/* Section 1: Preescolar */}
            <button
              id="tab-nav-preescolar"
              onClick={() => handleSelectNivel('Preescolar')}
              className={`flex items-center space-x-1.5 text-xs sm:text-sm h-full border-b-2 transition-all whitespace-nowrap ${
                filtros.seccionActiva === 'preescolar' || (filtros.nivelAcademico === 'Preescolar' && ['preescolar'].includes(filtros.seccionActiva))
                  ? 'font-bold text-[#0f172a] border-[#0f172a]'
                  : 'font-medium text-slate-500 hover:text-[#0f172a] border-transparent'
              }`}
            >
              <Sparkles className="w-4 h-4 text-[#d97706]" />
              <span className="uppercase tracking-wider">Preescolar</span>
            </button>

            {/* Section 2: Primaria */}
            <button
              id="tab-nav-primaria"
              onClick={() => handleSelectNivel('Primaria')}
              className={`flex items-center space-x-1.5 text-xs sm:text-sm h-full border-b-2 transition-all whitespace-nowrap ${
                filtros.seccionActiva === 'primaria' || (filtros.nivelAcademico === 'Primaria' && ['primaria'].includes(filtros.seccionActiva))
                  ? 'font-bold text-[#0f172a] border-[#0f172a]'
                  : 'font-medium text-slate-500 hover:text-[#0f172a] border-transparent'
              }`}
            >
              <BookOpen className="w-4 h-4 text-blue-600" />
              <span className="uppercase tracking-wider">Primaria</span>
            </button>

            {/* Section 3: Secundaria */}
            <button
              id="tab-nav-secundaria"
              onClick={() => handleSelectNivel('Secundaria')}
              className={`flex items-center space-x-1.5 text-xs sm:text-sm h-full border-b-2 transition-all whitespace-nowrap ${
                filtros.seccionActiva === 'secundaria' || (filtros.nivelAcademico === 'Secundaria' && ['secundaria'].includes(filtros.seccionActiva))
                  ? 'font-bold text-[#0f172a] border-[#0f172a]'
                  : 'font-medium text-slate-500 hover:text-[#0f172a] border-transparent'
              }`}
            >
              <Award className="w-4 h-4 text-emerald-600" />
              <span className="uppercase tracking-wider">Secundaria</span>
            </button>

            {/* Section 4: Preparatoria */}
            <button
              id="tab-nav-preparatoria"
              onClick={() => handleSelectNivel('Preparatoria')}
              className={`flex items-center space-x-1.5 text-xs sm:text-sm h-full border-b-2 transition-all whitespace-nowrap ${
                filtros.seccionActiva === 'preparatoria' || (filtros.nivelAcademico === 'Preparatoria' && ['preparatoria'].includes(filtros.seccionActiva))
                  ? 'font-bold text-[#0f172a] border-[#0f172a]'
                  : 'font-medium text-slate-500 hover:text-[#0f172a] border-transparent'
              }`}
            >
              <GraduationCap className="w-4 h-4 text-[#0f172a]" />
              <span className="uppercase tracking-wider">Preparatoria</span>
            </button>

            {/* Section 5: Generaciones (Cierre de Sección & Perseverancia) */}
            <button
              id="tab-nav-generaciones"
              onClick={() => setFiltros(prev => ({ ...prev, seccionActiva: 'generaciones', busqueda: '' }))}
              className={`flex items-center space-x-1.5 text-xs sm:text-sm h-full border-b-2 transition-all whitespace-nowrap ${
                filtros.seccionActiva === 'generaciones'
                  ? 'font-bold text-[#0f172a] border-[#0f172a]'
                  : 'font-medium text-slate-500 hover:text-[#0f172a] border-transparent'
              }`}
            >
              <Trophy className="w-4 h-4 text-[#d97706]" />
              <span className="uppercase tracking-wider">Generaciones</span>
            </button>

            {/* Colaboradores */}
            <button
              id="tab-nav-institucional"
              onClick={() => setFiltros(prev => ({ ...prev, seccionActiva: 'institucional' }))}
              className={`flex items-center space-x-1.5 text-xs sm:text-sm h-full border-b-2 transition-all whitespace-nowrap ${
                filtros.seccionActiva === 'institucional'
                  ? 'font-bold text-[#0f172a] border-[#0f172a]'
                  : 'font-medium text-slate-500 hover:text-[#0f172a] border-transparent'
              }`}
            >
              <Building2 className="w-4 h-4 text-[#0f172a]" />
              <span className="uppercase tracking-wider">Colaboradores</span>
            </button>

            {/* Eventos */}
            <button
              id="tab-nav-videos"
              onClick={() => setFiltros(prev => ({ ...prev, seccionActiva: 'videos' }))}
              className={`flex items-center space-x-1.5 text-xs sm:text-sm h-full border-b-2 transition-all whitespace-nowrap ${
                filtros.seccionActiva === 'videos'
                  ? 'font-bold text-[#0f172a] border-[#0f172a]'
                  : 'font-medium text-slate-500 hover:text-[#0f172a] border-transparent'
              }`}
            >
              <Video className="w-4 h-4 text-[#0f172a]" />
              <span className="uppercase tracking-wider">Eventos</span>
            </button>

            {/* Hitos */}
            <button
              id="tab-nav-estadisticas"
              onClick={() => setFiltros(prev => ({ ...prev, seccionActiva: 'estadisticas' }))}
              className={`flex items-center space-x-1.5 text-xs sm:text-sm h-full border-b-2 transition-all whitespace-nowrap ${
                filtros.seccionActiva === 'estadisticas'
                  ? 'font-bold text-[#0f172a] border-[#0f172a]'
                  : 'font-medium text-slate-500 hover:text-[#0f172a] border-transparent'
              }`}
            >
              <Award className="w-4 h-4 text-[#0f172a]" />
              <span className="uppercase tracking-wider">Hitos 2026</span>
            </button>

          </nav>
        </div>
      </div>
    </header>
  );
};
