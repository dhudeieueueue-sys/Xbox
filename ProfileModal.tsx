import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Shield, Trophy, Sparkles, UserCheck, Edit3, X, CheckCircle2, Flame, Layers } from "lucide-react";
import { Profile } from "../types";
import { xboxSound } from "../sound";

interface ProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  profile: Profile;
  onUpdateProfile: (updated: Profile) => void;
}

export const ProfileModal: React.FC<ProfileModalProps> = ({
  isOpen,
  onClose,
  profile,
  onUpdateProfile
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [gamertagInput, setGamertagInput] = useState(profile.gamertag);
  const [status, setStatus] = useState<"Online" | "Ocupado" | "Invisível">("Online");

  if (!isOpen) return null;

  const handleSave = () => {
    xboxSound.playAccept();
    onUpdateProfile({
      ...profile,
      gamertag: gamertagInput.trim() || profile.gamertag
    });
    setIsEditing(false);
  };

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
          className="relative w-full max-w-lg bg-[#121316] border border-neutral-800 rounded-3xl p-7 shadow-[0_25px_60px_rgba(0,0,0,0.9)] text-white overflow-hidden z-10"
        >
          {/* Top Banner Accent */}
          <div className="absolute top-0 inset-x-0 h-24 bg-gradient-to-r from-green-600 via-emerald-600 to-teal-700 opacity-80" />

          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-20 p-2 bg-black/50 rounded-full text-white hover:bg-black/80 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="relative pt-6 flex flex-col items-center text-center">
            {/* Avatar with Glow */}
            <div className="relative group">
              <img
                src={profile.avatarUrl}
                alt={profile.gamertag}
                className="w-24 h-24 rounded-full border-4 border-green-500 shadow-[0_0_30px_rgba(34,197,94,0.5)] object-cover bg-neutral-900"
                referrerPolicy="no-referrer"
              />
              <span className="absolute bottom-1 right-1 w-5 h-5 bg-green-500 border-2 border-black rounded-full" />
            </div>

            {/* Gamertag & Membership */}
            {isEditing ? (
              <div className="mt-4 flex items-center gap-2">
                <input
                  type="text"
                  value={gamertagInput}
                  onChange={(e) => setGamertagInput(e.target.value)}
                  className="bg-neutral-900 border border-green-500 px-4 py-2 rounded-xl text-lg font-black text-white text-center outline-none"
                />
                <button
                  onClick={handleSave}
                  className="bg-green-600 hover:bg-green-500 text-white font-black px-4 py-2 rounded-xl text-xs cursor-pointer"
                >
                  Salvar
                </button>
              </div>
            ) : (
              <div className="mt-4 flex items-center gap-2">
                <h2 className="text-2xl font-black text-white">{profile.gamertag}</h2>
                <button
                  onClick={() => setIsEditing(true)}
                  className="p-1.5 text-neutral-400 hover:text-green-400 transition-colors cursor-pointer"
                >
                  <Edit3 className="w-4 h-4" />
                </button>
              </div>
            )}

            <div className="flex items-center gap-2 mt-2">
              <span className="text-[10px] font-black bg-green-950 text-green-400 border border-green-800/50 px-3 py-1 rounded-full uppercase tracking-wider">
                XBOX GAME PASS {profile.tier}
              </span>
              <span className="text-[10px] font-black bg-neutral-800 text-neutral-300 px-3 py-1 rounded-full">
                NÍVEL {profile.level}
              </span>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-4 w-full my-6">
              <div className="bg-neutral-900/80 border border-neutral-800 p-4 rounded-2xl flex flex-col items-center">
                <Trophy className="w-6 h-6 text-amber-400 mb-1" />
                <span className="text-2xl font-black text-white">{profile.gamerscore.toLocaleString()} G</span>
                <span className="text-[10px] text-neutral-400 font-extrabold uppercase mt-0.5">Gamerscore</span>
              </div>

              <div className="bg-neutral-900/80 border border-neutral-800 p-4 rounded-2xl flex flex-col items-center">
                <Shield className="w-6 h-6 text-green-400 mb-1" />
                <span className="text-2xl font-black text-white">4 ANOS</span>
                <span className="text-[10px] text-neutral-400 font-extrabold uppercase mt-0.5">Xbox Live Gold</span>
              </div>
            </div>

            {/* Status selector */}
            <div className="w-full text-left bg-neutral-900/60 border border-neutral-800/80 p-4 rounded-2xl">
              <span className="text-[10px] font-black uppercase text-neutral-400 block mb-2">
                Status de Visibilidade Online
              </span>
              <div className="grid grid-cols-3 gap-2">
                {(["Online", "Ocupado", "Invisível"] as const).map((st) => (
                  <button
                    key={st}
                    onClick={() => { xboxSound.playTick(); setStatus(st); }}
                    className={`py-2 rounded-xl text-xs font-black transition-all cursor-pointer ${
                      status === st
                        ? "bg-green-600 text-white shadow-[0_0_15px_rgba(34,197,94,0.4)]"
                        : "bg-neutral-800 text-neutral-400 hover:text-white"
                    }`}
                  >
                    {st}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
