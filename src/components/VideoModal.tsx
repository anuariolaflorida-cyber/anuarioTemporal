import React from 'react';
import { VideoHito } from '../types';
import { X, Calendar, Clock, Users, Share2, Check, Film } from 'lucide-react';

interface VideoModalProps {
  video: VideoHito | null;
  onClose: () => void;
}

export const VideoModal: React.FC<VideoModalProps> = ({ video, onClose }) => {
  const [copied, setCopied] = React.useState(false);

  if (!video) return null;

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const embedUrl = video.driveId
    ? `https://drive.google.com/file/d/${video.driveId}/preview`
    : `https://www.youtube-nocookie.com/embed/${video.youtubeId}?autoplay=1&rel=0`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-900/60 backdrop-blur-xs animate-fadeIn">
      {/* Click outside backdrop */}
      <div className="absolute inset-0" onClick={onClose} />

      <div 
        id="modal-video-container"
        className="relative z-10 w-full max-w-4xl bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-2xl flex flex-col max-h-[90vh]"
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between p-4 sm:px-6 bg-slate-50 border-b border-slate-200">
          <div className="flex items-center gap-2">
            <span className="p-1 rounded-md bg-[#0B2447] text-[#D4AF37]">
              <Film className="w-4 h-4" />
            </span>
            <span className="text-xs font-bold uppercase tracking-wider text-[#0B2447]">
              {video.categoria} • Anuario La Florida 2026
            </span>
          </div>

          <button
            id="btn-close-video-modal"
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-200 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Video Embed */}
        <div className="relative aspect-video w-full bg-black">
          <iframe
            src={embedUrl}
            title={video.titulo}
            allow="autoplay; fullscreen; accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="w-full h-full border-0"
          />
        </div>

        {/* Video Details & Meta */}
        <div className="p-6 space-y-4 overflow-y-auto bg-white">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <h2 className="font-serif font-bold text-lg sm:text-xl text-[#0B2447]">
              {video.titulo}
            </h2>
            <button
              id="btn-share-video"
              onClick={handleShare}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 border border-slate-200 text-xs font-semibold text-slate-700 transition shrink-0 self-start sm:self-auto"
            >
              {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Share2 className="w-4 h-4 text-[#0B2447]" />}
              <span>{copied ? '¡Enlace Copiado!' : 'Compartir Recuerdo'}</span>
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500 py-2 border-y border-slate-100">
            <span className="flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-[#0B2447]" />
              {video.fecha}
            </span>
            {video.duracion && (
              <span className="flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-[#0B2447]" />
                {video.duracion}
              </span>
            )}
            <span className="flex items-center gap-1.5">
              <Users className="w-3.5 h-3.5 text-[#0B2447]" />
              {video.protagonistas}
            </span>
          </div>

          <p className="text-sm text-slate-600 leading-relaxed">
            {video.descripcion}
          </p>
        </div>
      </div>
    </div>
  );
};
