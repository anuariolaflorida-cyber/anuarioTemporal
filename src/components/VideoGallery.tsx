import React, { useState, useEffect } from 'react';
import { VideoHito } from '../types';
import {
  normalizePhotoUrl,
  getGoogleDriveFallbackUrl,
  getGoogleDriveDirectViewUrl,
} from '../lib/imageUtils';
import {
  Play,
  Calendar,
  Clock,
  Users,
  Eye,
  Film,
} from 'lucide-react';

interface VideoGalleryProps {
  videos: VideoHito[];
  onSelectVideo: (video: VideoHito) => void;
}

const CATEGORIAS_VIDEOS = [
  'Todos',
  'Actos Cívicos',
  'Pastoral',
  'Festivales',
  'Vida Escolar',
];

const VideoThumbnail: React.FC<{
  rawUrl: string;
  alt: string;
}> = ({ rawUrl, alt }) => {
  const [src, setSrc] = useState<string>(() => normalizePhotoUrl(rawUrl));
  const [attempt, setAttempt] = useState<number>(0);
  const [failed, setFailed] = useState<boolean>(!(rawUrl || '').trim());

  useEffect(() => {
    const trimmed = (rawUrl || '').trim();
    if (!trimmed) {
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

  if (failed || !src) {
    return (
      <div className="w-full h-full bg-gradient-to-br from-[#0B2447] to-[#1e293b] flex flex-col items-center justify-center p-4 text-center">
        <Film className="w-8 h-8 text-[#D4AF37] mb-1.5" />
        <span className="text-xs font-serif font-semibold text-white/90 line-clamp-2">
          {alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      onError={handleError}
      referrerPolicy="no-referrer"
      className="w-full h-full object-cover object-[50%_25%] group-hover:scale-105 transition-transform duration-500"
    />
  );
};

export const VideoGallery: React.FC<VideoGalleryProps> = ({
  videos,
  onSelectVideo,
}) => {
  const [categoriaSeleccionada, setCategoriaSeleccionada] = useState('Todos');

  const videosFiltrados = React.useMemo(() => {
    if (categoriaSeleccionada === 'Todos') return videos;
    return videos.filter((v) => v.categoria === categoriaSeleccionada);
  }, [videos, categoriaSeleccionada]);

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Top Banner for Events Gallery */}
      <div className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 shadow-xs">
        <div className="max-w-3xl space-y-2">
          <span className="text-[10px] font-bold text-[#8B7322] uppercase tracking-widest bg-[#D4AF37]/15 px-2 py-0.5 rounded">
            Eventos del Ciclo 2025 – 2026
          </span>
          <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#0B2447] tracking-tight">
            Eventos y Momentos Inolvidables
          </h2>
          <p className="text-slate-500 text-sm leading-relaxed">
            Revive los actos cívicos, celebraciones teresianas, festivales navideños y jornadas estudiantiles que marcaron nuestro ciclo escolar 2025 – 2026.
          </p>
        </div>

        {/* Category Filter Pills */}
        <div className="mt-5 pt-4 border-t border-slate-200 flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
          {CATEGORIAS_VIDEOS.map((cat) => {
            const isSelected = categoriaSeleccionada === cat;
            return (
              <button
                key={cat}
                id={`filter-cat-video-${cat.toLowerCase().replace(/\s+/g, '-')}`}
                onClick={() => setCategoriaSeleccionada(cat)}
                className={`px-3.5 py-1.5 rounded-md text-xs font-semibold whitespace-nowrap transition-colors ${
                  isSelected
                    ? 'bg-[#0B2447] text-white shadow-xs'
                    : 'bg-slate-100 text-slate-600 hover:text-[#0B2447] hover:bg-slate-200'
                }`}
              >
                {cat === 'Todos' ? 'Todos los Eventos' : cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* Videos Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {videosFiltrados.map((video) => (
          <div
            key={video.id}
            id={`card-video-${video.id}`}
            onClick={() => onSelectVideo(video)}
            className="group bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col justify-between cursor-pointer transition-all hover:shadow-md hover:-translate-y-0.5"
          >
            {/* Thumbnail with Play Button */}
            <div className="relative aspect-video w-full overflow-hidden bg-slate-900">
              <VideoThumbnail rawUrl={video.thumbnail} alt={video.titulo} />
              <div className="absolute inset-0 bg-[#0B2447]/20 group-hover:bg-transparent transition-colors" />

              {/* Play Badge */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-12 h-12 rounded-full bg-[#0B2447]/90 text-[#D4AF37] flex items-center justify-center shadow-lg group-hover:scale-110 group-hover:bg-[#0B2447] transition-all duration-300">
                  <Play className="w-5 h-5 fill-[#D4AF37] ml-0.5" />
                </div>
              </div>

              {/* Category Badge */}
              <div className="absolute top-2.5 left-2.5">
                <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-[#0B2447] text-white shadow-xs uppercase tracking-wider">
                  {video.categoria}
                </span>
              </div>

              {video.duracion && (
                <div className="absolute bottom-2.5 right-2.5 flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold bg-black/75 text-white">
                  <Clock className="w-3 h-3 text-[#D4AF37]" />
                  <span>{video.duracion}</span>
                </div>
              )}
            </div>

            {/* Content & Metadata */}
            <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
              <div className="space-y-1.5">
                <h3 className="font-serif font-bold text-base text-[#0B2447] group-hover:text-[#8B7322] transition-colors line-clamp-2">
                  {video.titulo}
                </h3>
                <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">
                  {video.descripcion}
                </p>
              </div>

              <div className="space-y-2 pt-3 border-t border-slate-100">
                <div className="flex items-center gap-1.5 text-[11px] text-slate-500">
                  <Users className="w-3.5 h-3.5 text-[#0B2447] shrink-0" />
                  <span className="truncate">{video.protagonistas}</span>
                </div>

                <div className="flex items-center justify-between text-xs text-slate-400">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3 h-3 text-slate-400" />
                    {video.fecha}
                  </span>
                  {video.vistas ? (
                    <span className="flex items-center gap-1 text-[11px] text-[#0B2447] font-semibold">
                      <Eye className="w-3 h-3 text-[#8B7322]" />
                      {video.vistas.toLocaleString()} vistas
                    </span>
                  ) : (
                    <span className="flex items-center gap-1 text-[11px] text-[#0B2447] font-semibold">
                      <Play className="w-3 h-3 text-[#8B7322]" />
                      Ver video
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
