import React, { useState } from "react";
import { xboxSound } from "../sound";
import { Power, Radio, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface BootScreenProps {
  onBootComplete: () => void;
}

export const BootScreen: React.FC<BootScreenProps> = ({ onBootComplete }) => {
  const [bootState, setBootState] = useState<"power_off" | "booting">("power_off");

  const startBoot = () => {
    setBootState("booting");
    
    // Play authentic Xbox startup chime sound
    xboxSound.playStartupChime();

    // After 4.2 seconds, complete boot sequence and enter Xbox Dashboard
    setTimeout(() => {
      onBootComplete();
    }, 4200);
  };

  return (
    <div className="w-full h-full bg-[#020202] flex flex-col items-center justify-center relative font-sans select-none overflow-hidden">
      {/* Background Subtle Tech Grid & Ambient Light */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(16,185,129,0.12)_0%,transparent_75%)] pointer-events-none" />
      <div className="absolute inset-0 opacity-[0.025] bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none" />

      {bootState === "power_off" && (
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 1.1 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col items-center text-center z-10"
        >
          {/* Glowing Xbox Power Button */}
          <motion.div 
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.94 }}
            onClick={startBoot}
            className="w-36 h-36 rounded-full bg-gradient-to-b from-neutral-800 to-neutral-950 border border-neutral-700/60 flex items-center justify-center shadow-[0_0_60px_rgba(34,197,94,0.15)] hover:shadow-[0_0_80px_rgba(34,197,94,0.45)] hover:border-green-500 cursor-pointer transition-all duration-300 group relative"
          >
            {/* Subtle glowing ring behind */}
            <div className="absolute inset-0 rounded-full bg-green-500/10 group-hover:bg-green-500/20 blur-xl transition-all duration-300" />
            
            {/* Real Xbox Sphere Icon inside power button */}
            <svg 
              className="w-16 h-16 text-neutral-300 group-hover:text-green-400 group-hover:scale-105 transition-all duration-300 relative z-10 filter drop-shadow-[0_0_10px_rgba(34,197,94,0.3)]" 
              viewBox="0 0 512 512" 
              fill="currentColor"
            >
              <path d="M256 0C114.615 0 0 114.615 0 256s114.615 256 256 256 256-114.615 256-256S397.385 0 256 0zm0 46.545c115.681 0 209.455 93.774 209.455 209.455 0 35.802-9.002 69.467-24.834 98.924L317.062 178.682c32.756-32.553 59.418-47.532 80.117-47.532 5.093 0 9.877.92 14.195 2.518C372.582 82.502 318.064 46.545 256 46.545s-116.582 35.957-155.374 87.123c4.318-1.598 9.102-2.518 14.195-2.518 20.699 0 47.361 14.979 80.117 47.532L71.379 354.924C55.547 325.467 46.545 291.802 46.545 256 46.545 140.319 140.319 46.545 256 46.545z" />
            </svg>
          </motion.div>

          <h1 className="mt-8 text-2xl font-black tracking-widest text-white uppercase font-sans">
            XBOX SERIES X
          </h1>
          <p className="mt-2.5 text-neutral-400 max-w-sm text-xs font-medium">
            Clique no botão do Xbox acima para ligar o console com a animação e áudio oficial.
          </p>

          <div className="mt-10 flex items-center gap-2 text-green-500/80 text-xs font-bold bg-green-950/30 border border-green-800/30 px-4 py-2 rounded-full">
            <Radio className="w-4 h-4 animate-pulse text-green-400" />
            <span>Controle Sem Fio Xbox Conectado</span>
          </div>
        </motion.div>
      )}

      {bootState === "booting" && (
        <div className="flex flex-col items-center justify-center z-10 w-full h-full relative">
          {/* Animated Green Aurora Energy Wave */}
          <motion.div 
            initial={{ scale: 0.1, opacity: 0 }}
            animate={{ scale: [0.1, 2.2, 1.8], opacity: [0, 0.75, 0.35] }}
            transition={{ duration: 3.5, ease: "easeOut" }}
            className="absolute w-[600px] h-[600px] bg-gradient-to-r from-green-500 via-emerald-400 to-green-600 rounded-full blur-[140px] pointer-events-none"
          />

          {/* Radial Light Rays / Flare Ring */}
          <motion.div
            initial={{ rotate: 0, opacity: 0 }}
            animate={{ rotate: 360, opacity: [0, 0.6, 0.2] }}
            transition={{ duration: 4, ease: "linear" }}
            className="absolute w-[500px] h-[500px] bg-[radial-gradient(circle,rgba(34,197,94,0.3)_0%,transparent_70%)] pointer-events-none"
          />

          {/* Official Animated Xbox Logo Container */}
          <div className="flex flex-col items-center relative z-20">
            <motion.div
              initial={{ scale: 0.3, opacity: 0, y: 20 }}
              animate={{ 
                scale: [0.3, 1.12, 1], 
                opacity: [0, 1, 1],
                y: [20, 0, 0]
              }}
              transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1] }}
              className="relative flex items-center justify-center"
            >
              {/* Outer Green Glow Ring */}
              <div className="absolute inset-0 rounded-full bg-green-500/40 blur-2xl animate-pulse" />

              {/* Official Xbox Logo Graphic (Image + Official SVG Vector for Crispness) */}
              <div className="relative w-52 h-52 flex items-center justify-center">
                <img
                  src="https://upload.wikimedia.org/wikipedia/commons/f/f9/Xbox_one_logo.svg"
                  alt="Official Xbox Logo"
                  className="w-48 h-48 filter drop-shadow-[0_0_35px_rgba(34,197,94,0.85)] z-10"
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    // Fallback to inline SVG if network blocks Wikimedia
                    e.currentTarget.style.display = "none";
                  }}
                />

                {/* Inline High Precision Official Vector Backup */}
                <svg 
                  className="w-48 h-48 text-white filter drop-shadow-[0_0_35px_rgba(34,197,94,0.85)] z-0 absolute" 
                  viewBox="0 0 512 512" 
                  fill="currentColor"
                >
                  <path d="M256 0C114.615 0 0 114.615 0 256s114.615 256 256 256 256-114.615 256-256S397.385 0 256 0zm0 46.545c115.681 0 209.455 93.774 209.455 209.455 0 35.802-9.002 69.467-24.834 98.924L317.062 178.682c32.756-32.553 59.418-47.532 80.117-47.532 5.093 0 9.877.92 14.195 2.518C372.582 82.502 318.064 46.545 256 46.545s-116.582 35.957-155.374 87.123c4.318-1.598 9.102-2.518 14.195-2.518 20.699 0 47.361 14.979 80.117 47.532L71.379 354.924C55.547 325.467 46.545 291.802 46.545 256 46.545 140.319 140.319 46.545 256 46.545z" />
                </svg>
              </div>
            </motion.div>

            {/* Official Xbox Text & Metallic Shine */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9, duration: 1 }}
              className="mt-8 flex flex-col items-center"
            >
              <h2 className="text-4xl font-extrabold tracking-[0.35em] text-white select-none font-sans flex items-center gap-1.5">
                XBOX
              </h2>
              <span className="text-[11px] font-black tracking-[0.4em] text-green-400 uppercase mt-1">
                SERIES X
              </span>
            </motion.div>
          </div>
        </div>
      )}
    </div>
  );
};
