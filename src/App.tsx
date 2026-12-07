import React, { useState, useMemo, useEffect } from 'react';
import { 
  Persona, 
  VideoHito, 
  FiltrosBusqueda,
  SeccionAcademica,
  GrupoDetalle
} from './types';
import { 
  PERSONAS_MOCK, 
  VIDEOS_HITOS_MOCK
} from './data/mockData';
import { GRUPOS_OFICIALES_MOCK, sanitizeAndDeduplicateGrupos } from './data/gruposData';
import { Navbar } from './components/Navbar';
import { HomeSection } from './components/HomeSection';
import { AcademicSection } from './components/AcademicSection';
import { GeneracionesSection } from './components/GeneracionesSection';
import { InstitutionalSection } from './components/InstitutionalSection';
import { VideoGallery } from './components/VideoGallery';
import { GeneracionStats } from './components/GeneracionStats';
import { FavoritesView } from './components/FavoritesView';
import { ProfileModal } from './components/ProfileModal';
import { VideoModal } from './components/VideoModal';
import { 
  Search, 
  ArrowUp,
  MapPin,
  Phone,
  Mail,
  Shield
} from 'lucide-react';

export default function App() {
  // State for search and active views (default to 'inicio' for cover + director message)
  const [filtros, setFiltros] = useState<FiltrosBusqueda>({
    busqueda: '',
    seccionActiva: 'inicio',
    nivelAcademico: 'Preparatoria',
    gradoSeleccionado: 'Todos',
    grupoSeleccionado: 'Todos',
    subseccionInstSeleccionada: 'Todos',
    categoriaVideoSeleccionada: 'Todos',
    modoVista: 'tarjetas',
  });

  // Official read-only institutional roster & groups
  const personasList: Persona[] = PERSONAS_MOCK;
  const gruposList: GrupoDetalle[] = useMemo(
    () => sanitizeAndDeduplicateGrupos(GRUPOS_OFICIALES_MOCK),
    []
  );

  // Selected modals
  const [personaSeleccionada, setPersonaSeleccionada] = useState<Persona | null>(null);
  const [videoSeleccionado, setVideoSeleccionado] = useState<VideoHito | null>(null);

  // Favorites state persisted in localStorage
  const [favoritosIds, setFavoritosIds] = useState<number[]>(() => {
    try {
      const saved = localStorage.getItem('laflorida_anuario_favs');
      return saved ? JSON.parse(saved) : [1, 1001, 1070];
    } catch {
      return [1, 1001, 1070];
    }
  });

  // Scroll to top button visibility
  const [showScrollTop, setShowScrollTop] = useState(false);

  // Mandatory Security & Anti-Inspection Protections
  useEffect(() => {
    // 1. Prevent Context Menu (Right Click)
    const handleContextMenu = (e: MouseEvent) => {
      e.preventDefault();
      return false;
    };

    // 2. Prevent Dragging of Images
    const handleDragStart = (e: DragEvent) => {
      const target = e.target as HTMLElement;
      if (target && (target.tagName === 'IMG' || target.closest('img'))) {
        e.preventDefault();
        return false;
      }
    };

    // 3. Block Developer Tools & Source Code Shortcuts (F12, Ctrl+S, Ctrl+U, Ctrl+Shift+I/J/C)
    const handleKeyDown = (e: KeyboardEvent) => {
      if (
        e.key === 'F12' ||
        ((e.ctrlKey || e.metaKey) && (e.key === 's' || e.key === 'S')) ||
        ((e.ctrlKey || e.metaKey) && (e.key === 'u' || e.key === 'U')) ||
        ((e.ctrlKey || e.metaKey) && e.shiftKey && (e.key === 'I' || e.key === 'i' || e.key === 'J' || e.key === 'j' || e.key === 'C' || e.key === 'c'))
      ) {
        e.preventDefault();
        return false;
      }
    };

    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };

    document.addEventListener('contextmenu', handleContextMenu);
    document.addEventListener('dragstart', handleDragStart);
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('scroll', handleScroll);

    return () => {
      document.removeEventListener('contextmenu', handleContextMenu);
      document.removeEventListener('dragstart', handleDragStart);
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  // Ensure any legacy editable localStorage overrides are cleared so visitors always see official data
  useEffect(() => {
    try {
      localStorage.removeItem('laflorida_anuario_alumnos_custom');
      localStorage.removeItem('laflorida_anuario_alumnos_v2');
      localStorage.removeItem('laflorida_anuario_grupos_custom');
      localStorage.removeItem('laflorida_anuario_grupos_v2');
      localStorage.removeItem('laflorida_anuario_grupos_v3');
      localStorage.removeItem('laflorida_anuario_grupos_v5');
      localStorage.removeItem('laflorida_anuario_dedicatorias');
      localStorage.removeItem('laflorida_portada_url');
      localStorage.removeItem('laflorida_portada_url_v2');
    } catch {
      // Ignore storage errors
    }
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Toggle favorite
  const handleToggleFavorito = (id: number) => {
    setFavoritosIds((prev) => {
      const next = prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id];
      try {
        localStorage.setItem('laflorida_anuario_favs', JSON.stringify(next));
      } catch (err) {
        console.error(err);
      }
      return next;
    });
  };

  const handleClearAllFavoritos = () => {
    setFavoritosIds([]);
    try {
      localStorage.removeItem('laflorida_anuario_favs');
    } catch (err) {
      console.error(err);
    }
  };

  // Global search filtering
  const personasFiltradas = useMemo(() => {
    const term = filtros.busqueda.trim().toLowerCase();
    if (!term) return personasList;

    return personasList.filter((p) => {
      const nombreMatch = p.nombre.toLowerCase().includes(term);
      const apellidoMatch = p.apellido?.toLowerCase().includes(term) ?? false;
      const fraseMatch = p.frase?.toLowerCase().includes(term) ?? false;
      const grupoMatch = p.grupo.toLowerCase().includes(term);
      const seccionMatch = p.seccion.toLowerCase().includes(term);
      const cargoMatch = p.cargo?.toLowerCase().includes(term) ?? false;
      const apodoMatch = p.apodo?.toLowerCase().includes(term) ?? false;
      const hobbiesMatch = p.hobbies?.some(h => h.toLowerCase().includes(term)) ?? false;
      const metaMatch = p.metaFutura?.toLowerCase().includes(term) ?? false;
      const recMatch = p.recuerdoFavorito?.toLowerCase().includes(term) ?? false;

      return (
        nombreMatch || 
        apellidoMatch ||
        fraseMatch || 
        grupoMatch || 
        seccionMatch || 
        cargoMatch || 
        apodoMatch || 
        hobbiesMatch || 
        metaMatch || 
        recMatch
      );
    });
  }, [filtros.busqueda, personasList]);

  // Alumnos vs Colaboradores
  const alumnosList = useMemo(() => {
    return personasFiltradas.filter(p => p.tipo === 'Alumno');
  }, [personasFiltradas]);

  const colaboradoresList = useMemo(() => {
    return personasFiltradas.filter(p => p.tipo !== 'Alumno');
  }, [personasFiltradas]);

  const favoritosPersonas = useMemo(() => {
    return personasList.filter(p => favoritosIds.includes(p.id));
  }, [favoritosIds, personasList]);

  // Helper to switch to specific academic section
  const handleGoToNivel = (nivel: SeccionAcademica) => {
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
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const isAcademicActive = ['preescolar', 'primaria', 'secundaria', 'preparatoria'].includes(filtros.seccionActiva);

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-800 font-sans selection:bg-[#d97706] selection:text-white flex flex-col justify-between select-none">
      
      {/* Top Navigation */}
      <Navbar
        filtros={filtros}
        setFiltros={setFiltros}
        totalResultados={personasFiltradas.length}
        totalFavoritos={favoritosIds.length}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
        
        {/* Global Search Result Summary Header (if searching) */}
        {filtros.busqueda.trim() && (
          <div className="mb-6 p-4 sm:p-5 bg-white border border-slate-200 rounded-2xl shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4 animate-fadeIn">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-[#0f172a]/5 rounded-xl text-[#0f172a] border border-slate-200">
                <Search className="w-5 h-5 text-[#0f172a]" />
              </div>
              <div>
                <h3 className="font-['Poppins'] font-bold text-base sm:text-lg text-[#0f172a]">
                  Resultados para: <span className="italic text-[#d97706]">"{filtros.busqueda}"</span>
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  {personasFiltradas.length} coincidencias encontradas ({alumnosList.length} alumnos, {colaboradoresList.length} colaboradores)
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setFiltros(prev => ({ ...prev, seccionActiva: 'preparatoria', nivelAcademico: 'Preparatoria' }))}
                className="px-3.5 py-1.5 rounded-lg text-xs font-bold bg-[#0f172a] text-white shadow-xs"
              >
                Ver Alumnos ({alumnosList.length})
              </button>
              <button
                onClick={() => setFiltros(prev => ({ ...prev, seccionActiva: 'institucional' }))}
                className="px-3.5 py-1.5 rounded-lg text-xs font-bold bg-slate-100 text-slate-700 hover:bg-slate-200"
              >
                Ver Colaboradores ({colaboradoresList.length})
              </button>
            </div>
          </div>
        )}

        {/* View 1: Inicio (Cover Photo + Director's Message + Quick Nav) */}
        {filtros.seccionActiva === 'inicio' && !filtros.busqueda.trim() && (
          <HomeSection
            setFiltros={setFiltros}
            alumnos={alumnosList}
          />
        )}

        {/* View 2: Academic Sections (Preescolar, Primaria, Secundaria, Preparatoria) */}
        {(isAcademicActive || (filtros.busqueda.trim() && filtros.seccionActiva === 'inicio')) && (
          <AcademicSection
            alumnos={alumnosList}
            gruposInfo={gruposList}
            filtros={filtros}
            setFiltros={setFiltros}
            onSelectPersona={setPersonaSeleccionada}
            favoritosIds={favoritosIds}
            onToggleFavorito={handleToggleFavorito}
          />
        )}

        {/* View 2B: Generaciones (4 Grados de Cierre & Perseverancia) */}
        {filtros.seccionActiva === 'generaciones' && (
          <GeneracionesSection
            alumnos={personasList.filter(p => p.tipo === 'Alumno')}
          />
        )}

        {/* View 3: Colaboradores */}
        {filtros.seccionActiva === 'institucional' && (
          <InstitutionalSection
            colaboradores={colaboradoresList}
            filtros={filtros}
            setFiltros={setFiltros}
            onSelectPersona={setPersonaSeleccionada}
            favoritosIds={favoritosIds}
            onToggleFavorito={handleToggleFavorito}
          />
        )}

        {/* View 4: Eventos */}
        {filtros.seccionActiva === 'videos' && (
          <VideoGallery
            videos={VIDEOS_HITOS_MOCK}
            onSelectVideo={setVideoSeleccionado}
          />
        )}

        {/* View 5: Generacion Stats & Milestones */}
        {filtros.seccionActiva === 'estadisticas' && (
          <GeneracionStats />
        )}

        {/* View 7: Favorites */}
        {filtros.seccionActiva === 'favoritos' && (
          <FavoritesView
            favoritos={favoritosPersonas}
            onSelectPersona={setPersonaSeleccionada}
            onRemoveFavorito={handleToggleFavorito}
            onClearAll={handleClearAllFavoritos}
            onGoBack={() => setFiltros(prev => ({ ...prev, seccionActiva: 'preparatoria', nivelAcademico: 'Preparatoria' }))}
          />
        )}

      </main>

      {/* Floating Scroll-to-Top Button */}
      {showScrollTop && (
        <button
          id="btn-scroll-top"
          onClick={scrollToTop}
          className="fixed bottom-6 right-6 z-40 p-3 rounded-full bg-[#0f172a] text-[#d97706] border border-[#d97706]/40 shadow-xl hover:bg-[#1e293b] transition-all duration-300 transform hover:scale-105 focus:outline-none"
          title="Subir al inicio"
        >
          <ArrowUp className="w-5 h-5" />
        </button>
      )}

      {/* Profile Detail Modal */}
      <ProfileModal
        persona={personaSeleccionada}
        onClose={() => setPersonaSeleccionada(null)}
        isFavorito={personaSeleccionada ? favoritosIds.includes(personaSeleccionada.id) : false}
        onToggleFavorito={handleToggleFavorito}
      />

      {/* Video Player Modal */}
      <VideoModal
        video={videoSeleccionado}
        onClose={() => setVideoSeleccionado(null)}
      />

      {/* Bottom Status Info Bar */}
      <div className="bg-white border-t border-slate-200 py-3 text-xs text-slate-500 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] tracking-wide font-medium">
          <div className="flex items-center gap-2">
            <span className="font-bold text-[#0f172a] uppercase tracking-wider">
              ANUARIO DIGITAL 2026
            </span>
            <span className="text-slate-300">|</span>
            <span>{alumnosList.length} ALUMNOS & {colaboradoresList.length} COLABORADORES</span>
          </div>

          <div className="flex items-center gap-4 text-slate-400">
            <span className="flex items-center gap-1 text-emerald-700">
              <Shield className="w-3.5 h-3.5 text-emerald-600" />
              Protección de Fotos Activa
            </span>
            <span className="text-slate-300">|</span>
            <span>EDICIÓN 58° ANIVERSARIO</span>
          </div>
        </div>
      </div>

      {/* Institutional Navy Footer */}
      <footer className="bg-[#0f172a] text-slate-300 text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            
            <div className="space-y-3 md:col-span-2">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-[#d97706] rounded-xl flex items-center justify-center font-['Poppins'] text-xl font-bold text-white shadow-md">
                  F
                </div>
                <div>
                  <h4 className="font-['Poppins'] font-bold text-base text-white">
                    Colegio La Florida
                  </h4>
                  <p className="text-[11px] text-[#d97706] font-bold uppercase tracking-wider">
                    « Scientia, Virtus et Concordia » • Fundado en 1968
                  </p>
                </div>
              </div>
              <p className="text-slate-300 text-xs leading-relaxed max-w-md">
                El Anuario Digital 2026 rinde homenaje al talento, empeño y amistad de nuestros estudiantes y docentes que formaron parte de esta gran historia.
              </p>
            </div>

            {/* Academic Sections Footer Links */}
            <div className="space-y-2">
              <h5 className="font-['Poppins'] font-bold text-white uppercase tracking-wider text-xs">
                Secciones Escolares
              </h5>
              <ul className="space-y-1.5 text-xs text-slate-300">
                <li>
                  <button 
                    onClick={() => handleGoToNivel('Preescolar')}
                    className="hover:text-[#d97706] transition"
                  >
                    • Preescolar (K1, K2, K3)
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => handleGoToNivel('Primaria')}
                    className="hover:text-[#d97706] transition"
                  >
                    • Primaria (1° a 6°)
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => handleGoToNivel('Secundaria')}
                    className="hover:text-[#d97706] transition"
                  >
                    • Secundaria (1° a 3°)
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => handleGoToNivel('Preparatoria')}
                    className="hover:text-[#d97706] transition"
                  >
                    • Preparatoria (Bachillerato)
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => {
                      setFiltros(prev => ({ ...prev, seccionActiva: 'generaciones', busqueda: '' }));
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="hover:text-[#d97706] transition"
                  >
                    • Generaciones 2026 (Cierres y Perseverancia)
                  </button>
                </li>
              </ul>
            </div>

            {/* Direct Contact & Location */}
            <div className="space-y-2">
              <h5 className="font-['Poppins'] font-bold text-white uppercase tracking-wider text-xs">
                Sede Institucional
              </h5>
              <div className="space-y-1.5 text-xs text-slate-300">
                <p className="flex items-start gap-2">
                  <MapPin className="w-3.5 h-3.5 text-[#d97706] shrink-0 mt-0.5" />
                  <span>Av. De las Rosas 450, Col. La Florida</span>
                </p>
                <p className="flex items-center gap-2">
                  <Phone className="w-3.5 h-3.5 text-[#d97706] shrink-0" />
                  <span>(55) 5684-2026 / (55) 5684-2027</span>
                </p>
                <p className="flex items-center gap-2">
                  <Mail className="w-3.5 h-3.5 text-[#d97706] shrink-0" />
                  <span>anuario2026@colegiolaflorida.edu.mx</span>
                </p>
              </div>
            </div>

          </div>

          {/* Bottom Bar */}
          <div className="pt-6 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-slate-400">
            <p>© 2026 Colegio La Florida. Todos los derechos reservados. Edición Digital Conmemorativa.</p>
            <div className="flex items-center gap-4">
              <span className="flex items-center gap-1 text-slate-300">
                <Shield className="w-3.5 h-3.5 text-[#d97706]" />
                Portal Seguro de Memorias • Solo Lectura
              </span>
            </div>
          </div>

        </div>
      </footer>

    </div>
  );
}
