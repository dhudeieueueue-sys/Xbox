import React from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Home,
  Grid,
  ShoppingBag,
  Sparkles,
  Camera,
  Users,
  Settings,
  Power,
  Tv,
  Gamepad2,
  Volume2,
  Award,
  X,
  Radio
} from "lucide-react";
import { ActiveScreen, Profile } from "../types";
import { xboxSound } from "../sound";

interface XboxGuideDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  activeScreen: ActiveScreen;
  setActiveScreen: (screen: ActiveScreen) => void;
  profile: Profile;
  onOpenRewards: () => void;
  onOpenCaptures: () => void;
  onReboot: () => void;
}

export const XboxGuideDrawer: React.FC<XboxGuideDrawerProps> = ({
  isOpen,
  onClose,
  activeScreen,
  setActiveScreen,
  profile,
  onOpenRewards,
  onOpenCaptures,
  onReboot
}) => {
  if (!isOpen) return null;

  const handleNav = (screen: ActiveScreen) => {
    xboxSound.playAccept();
    setActiveScreen(screen);
    onClose();
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex select-none">
        {/* Backdrop overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-black/70 backdrop-blur-md"
        />

        {/* Sliding Guide Drawer */}
        <motion.div
          initial={{ x: "-100%" }}
          animate={{ x: 0 }}
          exit={{ x: "-100%" }}
          transition={{ type: "spring", stiffness: 350, damping: 30 }}
          className="relative w-96 h-full bg-[#121214] border-r border-neutral-800/80 p-6 flex flex-col justify-between z-10 shadow-[20px_0_60px_rgba(0,0,0,0.9)] text-white"
        >
          {/* Header with Xbox Logo */}
          <div className="flex items-center justify-between border-b border-neutral-800/80 pb-5">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-green-600 flex items-center justify-center shadow-[0_0_20px_rgba(34,197,94,0.5)]">
                <svg className="w-6 h-6 text-white" viewBox="0 0 512 512" fill="currentColor">
                  <path d="M256 0C114.615 0 0 114.615 0 256s114.615 256 256 256 256-114.615 256-256S397.385 0 256 0zm0 46.545c115.681 0 209.455 93.774 209.455 209.455 0 35.802-9.002 69.467-24.834 98.924L317.062 178.682c32.756-32.553 59.418-47.532 80.117-47.532 5.093 0 9.877.92 14.195 2.518C372.582 82.502 318.064 46.545 256 46.545s-116.582 35.957-155.374 87.123c4.318-1.598 9.102-2.518 14.195-2.518 20.699 0 47.361 14.979 80.117 47.532L71.379 354.924C55.547 325.467 46.545 291.802 46.545 256 46.545 140.319 140.319 46.545 256 46.545z" />
                </svg>
              </div>
              <div>
                <h3 className="font-black text-sm text-white tracking-widest uppercase">Guia Xbox</h3>
                <p className="text-[10px] text-green-400 font-bold">Series X • Sistema Ativo</p>
              </div>
            </div>

            <button
              onClick={onClose}
              className="p-2 rounded-full hover:bg-neutral-800/80 text-neutral-400 hover:text-white transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Quick Profile Pill */}
          <div className="bg-neutral-900/80 border border-neutral-800 p-3.5 rounded-2xl flex items-center justify-between my-2">
            <div className="flex items-center gap-3">
              <img
                src={profile.avatarUrl}
                alt={profile.gamertag}
                className="w-10 h-10 rounded-full border-2 border-green-500 object-cover"
                referrerPolicy="no-referrer"
              />
              <div>
                <span className="font-black text-xs text-white block">{profile.gamertag}</span>
                <span className="text-[10px] text-neutral-400 font-bold flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                  Online • {profile.gamerscore.toLocaleString()} G
                </span>
              </div>
            </div>
            <span className="text-[9px] font-black bg-green-950 text-green-400 border border-green-800/50 px-2.5 py-1 rounded-md uppercase">
              {profile.tier}
            </span>
          </div>

          {/* Guide Navigation Options */}
          <div className="flex-1 overflow-y-auto py-2 flex flex-col gap-1.5 pr-1">
            <button
              onClick={() => handleNav("dashboard")}
              className={`w-full flex items-center gap-3.5 px-4 py-3 rounded-xl font-black text-xs transition-all text-left cursor-pointer ${
                activeScreen === "dashboard"
                  ? "bg-green-600 text-white shadow-[0_0_20px_rgba(34,197,94,0.4)]"
                  : "hover:bg-neutral-800/80 text-neutral-300 hover:text-white"
              }`}
            >
              <Home className="w-4 h-4" />
              <span>Início (Dashboard)</span>
            </button>

            <button
              onClick={() => handleNav("library")}
              className={`w-full flex items-center gap-3.5 px-4 py-3 rounded-xl font-black text-xs transition-all text-left cursor-pointer ${
                activeScreen === "library"
                  ? "bg-green-600 text-white shadow-[0_0_20px_rgba(34,197,94,0.4)]"
                  : "hover:bg-neutral-800/80 text-neutral-300 hover:text-white"
              }`}
            >
              <Grid className="w-4 h-4" />
              <span>Meus Jogos e Apps</span>
            </button>

            <button
              onClick={() => handleNav("store")}
              className={`w-full flex items-center gap-3.5 px-4 py-3 rounded-xl font-black text-xs transition-all text-left cursor-pointer ${
                activeScreen === "store"
                  ? "bg-green-600 text-white shadow-[0_0_20px_rgba(34,197,94,0.4)]"
                  : "hover:bg-neutral-800/80 text-neutral-300 hover:text-white"
              }`}
            >
              <ShoppingBag className="w-4 h-4 text-purple-400" />
              <span>Xbox Store & Ofertas</span>
            </button>

            <button
              onClick={() => {
                xboxSound.playAccept();
                onOpenRewards();
                onClose();
              }}
              className="w-full flex items-center justify-between px-4 py-3 rounded-xl font-black text-xs hover:bg-neutral-800/80 text-neutral-300 hover:text-white transition-all text-left cursor-pointer"
            >
              <div className="flex items-center gap-3.5">
                <Award className="w-4 h-4 text-amber-400" />
                <span>Conquistas e Xbox Rewards</span>
              </div>
              <span className="text-[9px] bg-amber-950 text-amber-400 px-2 py-0.5 rounded font-black">
                +450 PTS
              </span>
            </button>

            <button
              onClick={() => {
                xboxSound.playAccept();
                onOpenCaptures();
                onClose();
              }}
              className="w-full flex items-center gap-3.5 px-4 py-3 rounded-xl font-black text-xs hover:bg-neutral-800/80 text-neutral-300 hover:text-white transition-all text-left cursor-pointer"
            >
              <Camera className="w-4 h-4 text-blue-400" />
              <span>Capturas & Galeria de Clips</span>
            </button>

            <button
              onClick={() => handleNav("controller_test")}
              className={`w-full flex items-center gap-3.5 px-4 py-3 rounded-xl font-black text-xs transition-all text-left cursor-pointer ${
                activeScreen === "controller_test"
                  ? "bg-green-600 text-white shadow-[0_0_20px_rgba(34,197,94,0.4)]"
                  : "hover:bg-neutral-800/80 text-neutral-300 hover:text-white"
              }`}
            >
              <Gamepad2 className="w-4 h-4 text-green-400" />
              <span>Testador de Controle Haptico</span>
            </button>

            <button
              onClick={() => handleNav("settings")}
              className={`w-full flex items-center gap-3.5 px-4 py-3 rounded-xl font-black text-xs transition-all text-left cursor-pointer ${
                activeScreen === "settings"
                  ? "bg-green-600 text-white shadow-[0_0_20px_rgba(34,197,94,0.4)]"
                  : "hover:bg-neutral-800/80 text-neutral-300 hover:text-white"
              }`}
            >
              <Settings className="w-4 h-4" />
              <span>Configurações do Console</span>
            </button>
          </div>

          {/* Footer Power Controls */}
          <div className="pt-4 border-t border-neutral-800/80 flex items-center justify-between">
            <button
              onClick={() => {
                xboxSound.playAccept();
                onReboot();
                onClose();
              }}
              className="flex items-center gap-2 text-xs font-bold text-red-400 hover:text-red-300 hover:bg-red-950/40 px-3 py-2 rounded-xl transition-all cursor-pointer"
            >
              <Power className="w-4 h-4" />
              <span>Reiniciar Console</span>
            </button>

            <div className="text-[10px] text-neutral-500 font-bold">
              v10.0.22621
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
