import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Camera, Video, Share2, Download, Trash2, X, Play, Image as ImageIcon } from "lucide-react";
import { xboxSound } from "../sound";

interface CapturesModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CapturesModal: React.FC<CapturesModalProps> = ({ isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState<"all" | "clips" | "screenshots">("all");
  const [selectedCapture, setSelectedCapture] = useState<any | null>(null);

  if (!isOpen) return null;

  const captures = [
    {
      id: "cap1",
      title: "Forza Horizon 5 - Drift no Vulcão",
      type: "clip",
      game: "Forza Horizon 5",
      date: "Hoje às 14:22",
      duration: "0:30",
      thumbnail: "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?q=80&w=800&auto=format&fit=crop"
    },
    {
      id: "cap2",
      title: "Starfield - Pôr do Sol em Jemison",
      type: "screenshot",
      game: "Starfield",
      date: "Ontem às 21:05",
      thumbnail: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=800&auto=format&fit=crop"
    },
    {
      id: "cap3",
      title: "Halo Infinite - Killstreak Triplo em Slayer",
      type: "clip",
      game: "Halo Infinite",
      date: "29 de Julho",
      duration: "0:45",
      thumbnail: "https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=800&auto=format&fit=crop"
    }
  ];

  const filtered = captures.filter((c) => {
    if (activeTab === "clips") return c.type === "clip";
    if (activeTab === "screenshots") return c.type === "screenshot";
    return true;
  });

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-6 select-none">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-black/80 backdrop-blur-md"
        />

        <motion.div
          initial={{ scale: 0.9, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.9, opacity: 0, y: 20 }}
          className="relative w-full max-w-3xl bg-[#121316] border border-neutral-800 rounded-3xl p-7 shadow-[0_25px_60px_rgba(0,0,0,0.9)] text-white overflow-hidden z-10 flex flex-col max-h-[85vh]"
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b border-neutral-800/80 pb-5">
            <div className="flex items-center gap-3.5">
              <div className="w-11 h-11 rounded-2xl bg-blue-500/20 border border-blue-500/40 flex items-center justify-center text-blue-400 shadow-[0_0_20px_rgba(59,130,246,0.3)]">
                <Camera className="w-6 h-6" />
              </div>
              <div>
                <h2 className="text-xl font-black text-white leading-tight">Capturas & Galeria Xbox</h2>
                <p className="text-xs text-neutral-400 font-bold mt-0.5">Clips de vídeo e capturas de tela gravadas no console</p>
              </div>
            </div>

            <button
              onClick={onClose}
              className="p-2 rounded-full hover:bg-neutral-800 text-neutral-400 hover:text-white transition-colors cursor-pointer"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Filter tabs */}
          <div className="flex items-center gap-2 my-5">
            <button
              onClick={() => { xboxSound.playTick(); setActiveTab("all"); }}
              className={`px-4 py-2 rounded-xl text-xs font-black transition-all cursor-pointer ${
                activeTab === "all" ? "bg-blue-600 text-white" : "bg-neutral-900 text-neutral-400 hover:text-white"
              }`}
            >
              Todos os Mídias ({captures.length})
            </button>
            <button
              onClick={() => { xboxSound.playTick(); setActiveTab("clips"); }}
              className={`px-4 py-2 rounded-xl text-xs font-black transition-all cursor-pointer ${
                activeTab === "clips" ? "bg-blue-600 text-white" : "bg-neutral-900 text-neutral-400 hover:text-white"
              }`}
            >
              Clips de Vídeo (2)
            </button>
            <button
              onClick={() => { xboxSound.playTick(); setActiveTab("screenshots"); }}
              className={`px-4 py-2 rounded-xl text-xs font-black transition-all cursor-pointer ${
                activeTab === "screenshots" ? "bg-blue-600 text-white" : "bg-neutral-900 text-neutral-400 hover:text-white"
              }`}
            >
              Capturas de Tela (1)
            </button>
          </div>

          {/* Grid */}
          <div className="grid grid-cols-3 gap-4 overflow-y-auto pr-1">
            {filtered.map((cap) => (
              <div
                key={cap.id}
                onClick={() => { xboxSound.playAccept(); setSelectedCapture(cap); }}
                className="group relative aspect-video rounded-2xl overflow-hidden border-2 border-neutral-800 hover:border-blue-500 cursor-pointer transition-all bg-neutral-900"
              >
                <img
                  src={cap.thumbnail}
                  alt={cap.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent p-3 flex flex-col justify-between">
                  <div className="flex justify-between items-start">
                    <span className="text-[9px] font-black bg-black/60 px-2 py-0.5 rounded text-blue-400 border border-white/10 uppercase">
                      {cap.type === "clip" ? `🎥 ${cap.duration}` : "📷 4K HDR"}
                    </span>
                  </div>

                  <div>
                    <h4 className="text-xs font-black text-white truncate">{cap.title}</h4>
                    <p className="text-[9px] text-neutral-400 font-bold">{cap.date}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Selected Modal Overlay if active */}
          {selectedCapture && (
            <div className="absolute inset-0 bg-black/95 z-30 p-6 flex flex-col justify-between animate-fade-in">
              <div className="flex justify-between items-center">
                <h3 className="font-black text-sm text-white">{selectedCapture.title}</h3>
                <button
                  onClick={() => setSelectedCapture(null)}
                  className="p-2 bg-neutral-800 rounded-full text-white cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="relative aspect-video w-full rounded-2xl overflow-hidden border border-neutral-800 my-4 flex items-center justify-center">
                <img
                  src={selectedCapture.thumbnail}
                  alt={selectedCapture.title}
                  className="w-full h-full object-cover"
                />
                {selectedCapture.type === "clip" && (
                  <div className="absolute w-16 h-16 rounded-full bg-blue-600/90 text-white flex items-center justify-center shadow-[0_0_30px_rgba(59,130,246,0.6)] cursor-pointer hover:scale-110 transition-all">
                    <Play className="w-8 h-8 fill-white translate-x-0.5" />
                  </div>
                )}
              </div>

              <div className="flex items-center justify-between border-t border-neutral-800 pt-3">
                <span className="text-xs text-neutral-400 font-bold">{selectedCapture.game} • {selectedCapture.date}</span>
                <div className="flex items-center gap-3">
                  <button className="flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-black text-xs px-4 py-2 rounded-xl transition-all cursor-pointer">
                    <Share2 className="w-4 h-4" /> Compartilhar no Xbox Network
                  </button>
                  <button className="flex items-center gap-2 bg-neutral-800 hover:bg-neutral-700 text-white font-black text-xs px-4 py-2 rounded-xl transition-all cursor-pointer">
                    <Download className="w-4 h-4" /> Salvar no Smartphone
                  </button>
                </div>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
