import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Settings,
  Move,
  RotateCcw,
  Eye,
  EyeOff,
  Maximize2,
  Sliders,
  Wifi,
  X,
  Check,
  ChevronUp,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Tv,
  Layers,
  Sparkles,
  Info,
  Gamepad2,
  Maximize,
  Minimize
} from "lucide-react";
import { xboxSound } from "../sound";

interface VirtualTouchOverlayProps {
  onOpenGuide: () => void;
  onOpenSettings: () => void;
  onNavigateHome: () => void;
}

interface ElementPositions {
  leftJoystick: { x: number; y: number };
  rightJoystick: { x: number; y: number };
  dpad: { x: number; y: number };
  abxy: { x: number; y: number };
  leftTriggers: { x: number; y: number };
  rightTriggers: { x: number; y: number };
  topMenu: { x: number; y: number };
}

const DEFAULT_POSITIONS: ElementPositions = {
  leftJoystick: { x: 32, y: 72 }, // percentage from left/top
  rightJoystick: { x: 68, y: 72 },
  dpad: { x: 18, y: 48 },
  abxy: { x: 82, y: 48 },
  leftTriggers: { x: 22, y: 12 },
  rightTriggers: { x: 78, y: 12 },
  topMenu: { x: 50, y: 10 }
};

export const VirtualTouchOverlay: React.FC<VirtualTouchOverlayProps> = ({
  onOpenGuide,
  onOpenSettings,
  onNavigateHome
}) => {
  // Config States with localStorage persistence
  const [enabled, setEnabled] = useState<boolean>(true);
  const [isEditMode, setIsEditMode] = useState<boolean>(false);
  
  const [opacity, setOpacity] = useState<number>(() => {
    const saved = localStorage.getItem("xbox_virtual_touch_opacity");
    return saved ? parseFloat(saved) : 0.85;
  });

  const [scale, setScale] = useState<number>(() => {
    const saved = localStorage.getItem("xbox_virtual_touch_scale");
    return saved ? parseFloat(saved) : 1.0;
  });

  const [showStats, setShowStats] = useState<boolean>(true);
  const [showControlsConfigModal, setShowControlsConfigModal] = useState<boolean>(false);
  const [isDraggingSlider, setIsDraggingSlider] = useState<boolean>(false);

  // Drag Positions
  const [positions, setPositions] = useState<ElementPositions>(() => {
    const saved = localStorage.getItem("xbox_virtual_touch_positions");
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return DEFAULT_POSITIONS;
      }
    }
    return DEFAULT_POSITIONS;
  });

  // Active pressed feedback visual state
  const [pressedButtons, setPressedButtons] = useState<Record<string, boolean>>({});

  // Real-time Telemetry FPS Counter
  const [fps, setFps] = useState<number>(60);
  const [ping, setPing] = useState<number>(24);
  const [bitrate, setBitrate] = useState<number>(18.4);
  const frameCountRef = useRef(0);
  const lastTimeRef = useRef(performance.now());

  // FPS calculation loop
  useEffect(() => {
    let animId: number;
    const calcFps = () => {
      frameCountRef.current++;
      const now = performance.now();
      const delta = now - lastTimeRef.current;
      if (delta >= 1000) {
        setFps(Math.round((frameCountRef.current * 1000) / delta));
        frameCountRef.current = 0;
        lastTimeRef.current = now;

        // Subtle realistic jitter for network stats
        setPing(20 + Math.floor(Math.random() * 8));
        setBitrate(17.5 + Number((Math.random() * 2).toFixed(1)));
      }
      animId = requestAnimationFrame(calcFps);
    };
    animId = requestAnimationFrame(calcFps);
    return () => cancelAnimationFrame(animId);
  }, []);

  // Save opacity & scale to localStorage
  const handleOpacityChange = (val: number) => {
    setOpacity(val);
    localStorage.setItem("xbox_virtual_touch_opacity", val.toString());
  };

  // Continuous Joystick Holding and Dragging Engine for ultra-fluid movement per User Intent
  const stickDisplacementsRef = useRef({
    LS: { x: 0, y: 0 },
    RS: { x: 0, y: 0 }
  });

  const lastAnalogTriggerRef = useRef<number>(0);

  // Interval loop for continuous joystick press simulation when held down
  useEffect(() => {
    const interval = setInterval(() => {
      const ls = stickDisplacementsRef.current.LS;
      const rs = stickDisplacementsRef.current.RS;

      // Lower deadzone threshold for hyper-responsive inputs
      const threshold = 12;

      // Handle Left Stick (navigating menus/arrows)
      if (Math.abs(ls.x) > threshold || Math.abs(ls.y) > threshold) {
        if (Math.abs(ls.x) > Math.abs(ls.y)) {
          if (ls.x < -threshold) {
            triggerKey("ArrowLeft", "ls");
          } else {
            triggerKey("ArrowRight", "ls");
          }
        } else {
          if (ls.y < -threshold) {
            triggerKey("ArrowUp", "ls");
          } else {
            triggerKey("ArrowDown", "ls");
          }
        }
      }

      // Handle Right Stick (scrolling PageUp/PageDown, arrows)
      if (Math.abs(rs.x) > threshold || Math.abs(rs.y) > threshold) {
        if (Math.abs(rs.y) > Math.abs(rs.x)) {
          if (rs.y < -threshold) {
            triggerKey("PageUp", "rs");
          } else {
            triggerKey("PageDown", "rs");
          }
        } else {
          if (rs.x < -threshold) {
            triggerKey("ArrowLeft", "rs");
          } else {
            triggerKey("ArrowRight", "rs");
          }
        }
      }
    }, 90); // 90ms cycle when pushed provides incredibly smooth navigation speed without overshooting!

    return () => clearInterval(interval);
  }, []);

  // Hardware Gamepad API polling loop for physical Xbox controllers & thumbsticks
  useEffect(() => {
    let reqId: number;

    const pollGamepad = () => {
      const gamepads = navigator.getGamepads ? navigator.getGamepads() : [];
      for (const gp of gamepads) {
        if (!gp) continue;
        const now = performance.now();

        // Left Analog stick (axes 0 = X, 1 = Y)
        const lsX = gp.axes[0] || 0;
        const lsY = gp.axes[1] || 0;
        if (now - lastAnalogTriggerRef.current > 150) {
          if (lsX < -0.4) { triggerKey("ArrowLeft"); lastAnalogTriggerRef.current = now; }
          else if (lsX > 0.4) { triggerKey("ArrowRight"); lastAnalogTriggerRef.current = now; }
          else if (lsY < -0.4) { triggerKey("ArrowUp"); lastAnalogTriggerRef.current = now; }
          else if (lsY > 0.4) { triggerKey("ArrowDown"); lastAnalogTriggerRef.current = now; }
        }

        // Right Analog stick (axes 2 = X, 3 = Y)
        const rsY = gp.axes[3] || 0;
        if (now - lastAnalogTriggerRef.current > 180) {
          if (rsY < -0.4) { triggerKey("PageUp"); lastAnalogTriggerRef.current = now; }
          else if (rsY > 0.4) { triggerKey("PageDown"); lastAnalogTriggerRef.current = now; }
        }
      }
      reqId = requestAnimationFrame(pollGamepad);
    };

    reqId = requestAnimationFrame(pollGamepad);
    return () => cancelAnimationFrame(reqId);
  }, []);

  // Handle touch / mouse dragging on Virtual Left & Right Analog Sticks
  const handleStickDrag = (stick: "LS" | "RS", x: number, y: number) => {
    stickDisplacementsRef.current[stick] = { x, y };

    // Also trigger an immediate input if they just crossed the threshold to keep it snappy!
    const now = performance.now();
    if (now - lastAnalogTriggerRef.current > 180) {
      const threshold = 14;
      if (stick === "LS") {
        if (Math.abs(x) > threshold || Math.abs(y) > threshold) {
          if (Math.abs(x) > Math.abs(y)) {
            if (x < -threshold) { triggerKey("ArrowLeft", "ls"); lastAnalogTriggerRef.current = now; }
            else { triggerKey("ArrowRight", "ls"); lastAnalogTriggerRef.current = now; }
          } else {
            if (y < -threshold) { triggerKey("ArrowUp", "ls"); lastAnalogTriggerRef.current = now; }
            else { triggerKey("ArrowDown", "ls"); lastAnalogTriggerRef.current = now; }
          }
        }
      } else {
        if (Math.abs(x) > threshold || Math.abs(y) > threshold) {
          if (Math.abs(y) > Math.abs(x)) {
            if (y < -threshold) { triggerKey("PageUp", "rs"); lastAnalogTriggerRef.current = now; }
            else { triggerKey("PageDown", "rs"); lastAnalogTriggerRef.current = now; }
          } else {
            if (x < -threshold) { triggerKey("ArrowLeft", "rs"); lastAnalogTriggerRef.current = now; }
            else { triggerKey("ArrowRight", "rs"); lastAnalogTriggerRef.current = now; }
          }
        }
      }
    }
  };

  const handleStickDragEnd = (stick: "LS" | "RS") => {
    stickDisplacementsRef.current[stick] = { x: 0, y: 0 };
  };

  const handleScaleChange = (val: number) => {
    setScale(val);
    localStorage.setItem("xbox_virtual_touch_scale", val.toString());
  };

  // Save positions to localStorage
  const updatePosition = (key: keyof ElementPositions, deltaX: number, deltaY: number) => {
    setPositions((prev) => {
      const current = prev[key];
      // Bound checking within window percentages
      const newX = Math.max(5, Math.min(95, current.x + (deltaX / window.innerWidth) * 100));
      const newY = Math.max(5, Math.min(95, current.y + (deltaY / window.innerHeight) * 100));
      const next = { ...prev, [key]: { x: newX, y: newY } };
      localStorage.setItem("xbox_virtual_touch_positions", JSON.stringify(next));
      return next;
    });
  };

  const handleResetPositions = () => {
    xboxSound.playTick();
    setPositions(DEFAULT_POSITIONS);
    handleOpacityChange(0.85);
    handleScaleChange(1.0);
    localStorage.removeItem("xbox_virtual_touch_positions");
  };

  // Dispatch synthetic Keyboard Events to navigate the whole Xbox App
  const triggerKey = (keyName: string, visualId?: string) => {
    if (visualId) {
      setPressedButtons((prev) => ({ ...prev, [visualId]: true }));
      setTimeout(() => {
        setPressedButtons((prev) => ({ ...prev, [visualId]: false }));
      }, 150);
    }

    xboxSound.playTick();

    const event = new KeyboardEvent("keydown", {
      key: keyName,
      bubbles: true,
      cancelable: true
    });
    window.dispatchEvent(event);
  };

  if (!enabled) {
    return (
      <div className="fixed top-3 left-3 z-50">
        <button
          onClick={() => {
            xboxSound.playAccept();
            setEnabled(true);
          }}
          className="bg-black/85 hover:bg-neutral-900 border border-green-500 text-green-400 font-extrabold text-[11px] px-3.5 py-2 rounded-full flex items-center gap-2 backdrop-blur-md shadow-2xl cursor-pointer transition-all"
        >
          <Gamepad2 className="w-4 h-4" />
          <span>Ativar Controles Virtuais</span>
        </button>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 pointer-events-none z-40 select-none overflow-hidden font-sans">
      {/* 1. TOP TELEMETRY STATS BAR (Matches identical screenshot style) */}
      {showStats && (
        <div className="absolute top-2.5 right-4 pointer-events-auto bg-black/85 border border-white/20 rounded-lg px-3 py-1 flex items-center gap-3 text-[10px] font-mono font-bold text-neutral-300 backdrop-blur-md shadow-md z-50">
          <div className="flex items-center gap-1">
            <span className="text-neutral-500 font-sans font-black">PING</span>
            <span className="text-green-400 font-bold">{ping}ms</span>
          </div>
          <div className="w-[1px] h-3 bg-neutral-700" />
          <div className="flex items-center gap-1">
            <span className="text-neutral-500 font-sans font-black">FPS</span>
            <span className={fps >= 55 ? "text-green-400 font-bold" : "text-amber-400 font-bold"}>
              {fps}
            </span>
          </div>
          <div className="w-[1px] h-3 bg-neutral-700" />
          <div className="flex items-center gap-1">
            <span className="text-neutral-500 font-sans font-black">BTR</span>
            <span className="text-white font-bold">{bitrate} Mbps</span>
          </div>
          <div className="w-[1px] h-3 bg-neutral-700" />
          <div className="flex items-center gap-1">
            <span className="text-neutral-500 font-sans font-black">DT</span>
            <span className="text-white font-bold">4.2ms</span>
          </div>
          <div className="w-[1px] h-3 bg-neutral-700" />
          <div className="flex items-center gap-1">
            <span className="text-neutral-500 font-sans font-black">PL</span>
            <span className="text-green-400 font-bold">0.0%</span>
          </div>

          <button
            onClick={() => {
              xboxSound.playTick();
              setShowControlsConfigModal(true);
            }}
            className="ml-1 p-1 hover:bg-neutral-800 text-neutral-400 hover:text-white rounded transition-colors cursor-pointer"
            title="Configurar Controles"
          >
            <Settings className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Quick Edit Mode Indicator Banner */}
      {isEditMode && (
        <div className="absolute top-3 left-1/2 -translate-x-1/2 pointer-events-auto bg-green-600/95 text-white font-black text-xs px-5 py-2 rounded-full shadow-[0_0_25px_rgba(34,197,94,0.6)] backdrop-blur-md flex items-center gap-2 z-50 animate-bounce">
          <Move className="w-4 h-4" />
          <span>MODO DE EDIÇÃO ATIVO: Arraste os botões para mover • Ajuste o tamanho nas opções</span>
          <button
            onClick={() => setIsEditMode(false)}
            className="ml-3 bg-black/60 hover:bg-black text-white px-2.5 py-0.5 rounded-full text-[10px] font-bold cursor-pointer"
          >
            Concluir
          </button>
        </div>
      )}

      {/* TOP LEFT QUICK TOGGLE BAR */}
      <div className="absolute top-3 left-4 pointer-events-auto flex items-center gap-2 z-50">
        <button
          onClick={() => {
            xboxSound.playTick();
            setShowControlsConfigModal(!showControlsConfigModal);
          }}
          className="p-2.5 rounded-2xl bg-black/75 hover:bg-neutral-900 border border-white/20 text-neutral-200 hover:text-white backdrop-blur-md cursor-pointer transition-all shadow-md active:scale-95"
          title="Configurações dos Controles Virtuais"
        >
          <Sliders className="w-4 h-4" />
        </button>

        <button
          onClick={() => {
            xboxSound.playTick();
            setIsEditMode(!isEditMode);
          }}
          className={`p-2.5 rounded-2xl border backdrop-blur-md cursor-pointer transition-all shadow-md active:scale-95 ${
            isEditMode
              ? "bg-green-600 border-green-400 text-white"
              : "bg-black/75 hover:bg-neutral-900 border-white/20 text-neutral-200 hover:text-white"
          }`}
          title="Mover e Redimensionar Botões"
        >
          <Move className="w-4 h-4" />
        </button>
      </div>

      {/* VIRTUAL CONTROLS LAYER (Applies user real-time opacity) */}
      <div
        className="absolute inset-0 pointer-events-none transition-opacity duration-75"
        style={{ opacity }}
      >
        {/* 2. TOP CENTER MENU PILL (View, Nexus/Home, Pause/Menu) */}
        <motion.div
          drag={isEditMode}
          dragMomentum={false}
          onDragEnd={(e, info) => updatePosition("topMenu", info.offset.x, info.offset.y)}
          className={`absolute pointer-events-auto transition-transform ${
            isEditMode ? "cursor-move ring-2 ring-green-500 rounded-full p-1 bg-black/40" : ""
          }`}
          style={{
            left: `${positions.topMenu.x}%`,
            top: `${positions.topMenu.y}%`,
            transform: `translate(-50%, -50%) scale(${scale})`
          }}
        >
          <div className="flex items-center gap-3">
            {/* View / Change View Button (⧉) */}
            <button
              onClick={() => triggerKey("v", "view")}
              className={`w-10 h-10 rounded-full border-2 border-white/40 bg-neutral-900/60 flex items-center justify-center text-white backdrop-blur-md cursor-pointer active:scale-90 transition-all ${
                pressedButtons["view"] ? "bg-white text-black scale-95" : ""
              }`}
              title="Botão Visão / View (⧉)"
            >
              <span className="text-base font-black">⧉</span>
            </button>

            {/* Glowing Xbox Nexus / Home Button (🏠) */}
            <button
              onClick={() => {
                xboxSound.playAccept();
                onOpenGuide();
              }}
              className="w-13 h-13 rounded-full bg-gradient-to-tr from-green-600 via-green-500 to-emerald-400 border-2 border-yellow-400 p-0.5 flex items-center justify-center text-white shadow-[0_0_25px_rgba(34,197,94,0.8)] cursor-pointer active:scale-90 transition-all group"
              title="Botão Xbox Nexus / Guia"
            >
              <div className="w-full h-full rounded-full bg-neutral-950/80 border border-yellow-300 flex items-center justify-center">
                <svg
                  className="w-7 h-7 text-white group-hover:text-green-400 transition-colors drop-shadow-[0_0_8px_rgba(255,255,255,0.8)]"
                  viewBox="0 0 512 512"
                  fill="currentColor"
                >
                  <path d="M256 0C114.615 0 0 114.615 0 256s114.615 256 256 256 256-114.615 256-256S397.385 0 256 0zm0 46.545c115.681 0 209.455 93.774 209.455 209.455 0 35.802-9.002 69.467-24.834 98.924L317.062 178.682c32.756-32.553 59.418-47.532 80.117-47.532 5.093 0 9.877.92 14.195 2.518C372.582 82.502 318.064 46.545 256 46.545s-116.582 35.957-155.374 87.123c4.318-1.598 9.102-2.518 14.195-2.518 20.699 0 47.361 14.979 80.117 47.532L71.379 354.924C55.547 325.467 46.545 291.802 46.545 256 46.545 140.319 140.319 46.545 256 46.545z" />
                </svg>
              </div>
            </button>

            {/* Menu / Pause Button (☰ / ▶▍) */}
            <button
              onClick={() => triggerKey("Escape", "menu")}
              className={`w-10 h-10 rounded-full border-2 border-white/40 bg-neutral-900/60 flex items-center justify-center text-white backdrop-blur-md cursor-pointer active:scale-90 transition-all ${
                pressedButtons["menu"] ? "bg-white text-black scale-95" : ""
              }`}
              title="Botão Menu / Pause (☰)"
            >
              <span className="text-base font-black">☰</span>
            </button>
          </div>
        </motion.div>

        {/* 3. TOP TRIGGERS (LT / RT Capsules Pill Shape) */}
        <motion.div
          drag={isEditMode}
          dragMomentum={false}
          onDragEnd={(e, info) => updatePosition("leftTriggers", info.offset.x, info.offset.y)}
          className={`absolute pointer-events-auto transition-transform ${
            isEditMode ? "cursor-move ring-2 ring-green-500 rounded-full p-1 bg-black/40" : ""
          }`}
          style={{
            left: `${positions.leftTriggers.x}%`,
            top: `${positions.leftTriggers.y}%`,
            transform: `translate(-50%, -50%) scale(${scale})`
          }}
        >
          <button
            onClick={() => triggerKey("PageUp", "lt")}
            className={`w-28 h-12 rounded-full border-2 border-white/40 bg-neutral-900/50 backdrop-blur-md flex items-center justify-center text-white font-extrabold text-xs shadow-lg cursor-pointer active:scale-95 transition-all ${
              pressedButtons["lt"] ? "bg-white text-black" : ""
            }`}
          >
            <div className="w-20 h-7 rounded-full border border-white/30 flex items-center justify-center">
              LT
            </div>
          </button>
        </motion.div>

        <motion.div
          drag={isEditMode}
          dragMomentum={false}
          onDragEnd={(e, info) => updatePosition("rightTriggers", info.offset.x, info.offset.y)}
          className={`absolute pointer-events-auto transition-transform ${
            isEditMode ? "cursor-move ring-2 ring-green-500 rounded-full p-1 bg-black/40" : ""
          }`}
          style={{
            left: `${positions.rightTriggers.x}%`,
            top: `${positions.rightTriggers.y}%`,
            transform: `translate(-50%, -50%) scale(${scale})`
          }}
        >
          <button
            onClick={() => triggerKey("PageDown", "rt")}
            className={`w-28 h-12 rounded-full border-2 border-white/40 bg-neutral-900/50 backdrop-blur-md flex items-center justify-center text-white font-extrabold text-xs shadow-lg cursor-pointer active:scale-95 transition-all ${
              pressedButtons["rt"] ? "bg-white text-black" : ""
            }`}
          >
            <div className="w-20 h-7 rounded-full border border-white/30 flex items-center justify-center">
              RT
            </div>
          </button>
        </motion.div>

        {/* 4. LEFT D-PAD (Joined Cross with Rounded Directional Buttons) */}
        <motion.div
          drag={isEditMode}
          dragMomentum={false}
          onDragEnd={(e, info) => updatePosition("dpad", info.offset.x, info.offset.y)}
          className={`absolute pointer-events-auto transition-transform ${
            isEditMode ? "cursor-move ring-2 ring-green-500 rounded-3xl p-1 bg-black/40" : ""
          }`}
          style={{
            left: `${positions.dpad.x}%`,
            top: `${positions.dpad.y}%`,
            transform: `translate(-50%, -50%) scale(${scale})`
          }}
        >
          <div className="relative w-44 h-44 flex items-center justify-center">
            {/* LS Stick Press Button above D-Pad */}
            <button
              onClick={() => triggerKey("Shift", "ls")}
              className="absolute -top-10 left-1/2 -translate-x-1/2 w-9 h-9 rounded-full border border-white/40 bg-neutral-900/60 text-white text-[10px] font-black flex items-center justify-center cursor-pointer hover:bg-white/20 active:scale-90"
            >
              LS
            </button>

            {/* D-Pad Container Box */}
            <div className="w-36 h-36 bg-neutral-900/40 border-2 border-white/30 rounded-3xl p-1 grid grid-cols-3 grid-rows-3 gap-1 backdrop-blur-md shadow-2xl">
              <div />
              {/* UP */}
              <button
                onClick={() => triggerKey("ArrowUp", "dpad_up")}
                className={`rounded-xl border border-white/20 bg-neutral-800/60 flex items-center justify-center text-white active:scale-90 transition-all cursor-pointer ${
                  pressedButtons["dpad_up"] ? "bg-green-500 text-black border-green-400" : "hover:bg-white/20"
                }`}
              >
                <ChevronUp className="w-7 h-7 stroke-[3]" />
              </button>
              <div />

              {/* LEFT */}
              <button
                onClick={() => triggerKey("ArrowLeft", "dpad_left")}
                className={`rounded-xl border border-white/20 bg-neutral-800/60 flex items-center justify-center text-white active:scale-90 transition-all cursor-pointer ${
                  pressedButtons["dpad_left"] ? "bg-green-500 text-black border-green-400" : "hover:bg-white/20"
                }`}
              >
                <ChevronLeft className="w-7 h-7 stroke-[3]" />
              </button>
              <div className="flex items-center justify-center">
                <div className="w-3 h-3 rounded-full bg-white/20 border border-white/30" />
              </div>
              {/* RIGHT */}
              <button
                onClick={() => triggerKey("ArrowRight", "dpad_right")}
                className={`rounded-xl border border-white/20 bg-neutral-800/60 flex items-center justify-center text-white active:scale-90 transition-all cursor-pointer ${
                  pressedButtons["dpad_right"] ? "bg-green-500 text-black border-green-400" : "hover:bg-white/20"
                }`}
              >
                <ChevronRight className="w-7 h-7 stroke-[3]" />
              </button>

              <div />
              {/* DOWN */}
              <button
                onClick={() => triggerKey("ArrowDown", "dpad_down")}
                className={`rounded-xl border border-white/20 bg-neutral-800/60 flex items-center justify-center text-white active:scale-90 transition-all cursor-pointer ${
                  pressedButtons["dpad_down"] ? "bg-green-500 text-black border-green-400" : "hover:bg-white/20"
                }`}
              >
                <ChevronDown className="w-7 h-7 stroke-[3]" />
              </button>
              <div />
            </div>
          </div>
        </motion.div>

        {/* 5. LEFT ANALOG JOYSTICK (Concentric Rings with Inner Knob) */}
        <motion.div
          drag={isEditMode}
          dragMomentum={false}
          onDragEnd={(e, info) => updatePosition("leftJoystick", info.offset.x, info.offset.y)}
          className={`absolute pointer-events-auto transition-transform ${
            isEditMode ? "cursor-move ring-2 ring-green-500 rounded-full p-1 bg-black/40" : ""
          }`}
          style={{
            left: `${positions.leftJoystick.x}%`,
            top: `${positions.leftJoystick.y}%`,
            transform: `translate(-50%, -50%) scale(${scale})`
          }}
        >
          <div className="relative w-36 h-36 rounded-full border-2 border-white/30 bg-neutral-900/30 backdrop-blur-sm flex items-center justify-center shadow-xl">
            {/* Inner Ring */}
            <div className="w-24 h-24 rounded-full border border-white/20 flex items-center justify-center">
              {/* Draggable Knob for Left Analog Stick */}
              <motion.div
                drag={!isEditMode}
                dragConstraints={{ left: -28, right: 28, top: -28, bottom: -28 }}
                dragElastic={0.1}
                dragSnapToOrigin={true}
                onDrag={(e, info) => handleStickDrag("LS", info.offset.x, info.offset.y)}
                onDragEnd={() => handleStickDragEnd("LS")}
                className="w-16 h-16 rounded-full bg-white/30 border-2 border-white/70 flex items-center justify-center text-white/80 font-black text-xs shadow-inner cursor-grab active:cursor-grabbing hover:scale-105 transition-transform"
              >
                <div className="w-6 h-6 rounded-full border border-white/50 bg-white/20" />
              </motion.div>
            </div>
          </div>
        </motion.div>

        {/* 6. RIGHT ACTION BUTTONS (A, B, X, Y Diamond Layout) */}
        <motion.div
          drag={isEditMode}
          dragMomentum={false}
          onDragEnd={(e, info) => updatePosition("abxy", info.offset.x, info.offset.y)}
          className={`absolute pointer-events-auto transition-transform ${
            isEditMode ? "cursor-move ring-2 ring-green-500 rounded-full p-1 bg-black/40" : ""
          }`}
          style={{
            left: `${positions.abxy.x}%`,
            top: `${positions.abxy.y}%`,
            transform: `translate(-50%, -50%) scale(${scale})`
          }}
        >
          <div className="relative w-44 h-44 flex items-center justify-center">
            {/* RS Stick Press Button above ABXY */}
            <button
              onClick={() => triggerKey("Control", "rs")}
              className="absolute -top-10 left-1/2 -translate-x-1/2 w-9 h-9 rounded-full border border-white/40 bg-neutral-900/60 text-white text-[10px] font-black flex items-center justify-center cursor-pointer hover:bg-white/20 active:scale-90"
            >
              RS
            </button>

            {/* Y - TOP */}
            <button
              onClick={() => triggerKey("y", "btn_y")}
              className={`absolute top-0 w-13 h-13 rounded-full border-2 border-white/40 bg-neutral-900/60 text-white font-extrabold text-xl flex items-center justify-center backdrop-blur-md cursor-pointer active:scale-90 transition-all shadow-lg ${
                pressedButtons["btn_y"] ? "bg-amber-400 text-black border-amber-300 scale-95" : "hover:border-amber-400"
              }`}
            >
              Y
            </button>

            {/* X - LEFT */}
            <button
              onClick={() => triggerKey("x", "btn_x")}
              className={`absolute left-0 w-13 h-13 rounded-full border-2 border-white/40 bg-neutral-900/60 text-white font-extrabold text-xl flex items-center justify-center backdrop-blur-md cursor-pointer active:scale-90 transition-all shadow-lg ${
                pressedButtons["btn_x"] ? "bg-blue-500 text-white border-blue-400 scale-95" : "hover:border-blue-400"
              }`}
            >
              X
            </button>

            {/* B - RIGHT */}
            <button
              onClick={() => triggerKey("Backspace", "btn_b")}
              className={`absolute right-0 w-13 h-13 rounded-full border-2 border-white/40 bg-neutral-900/60 text-white font-extrabold text-xl flex items-center justify-center backdrop-blur-md cursor-pointer active:scale-90 transition-all shadow-lg ${
                pressedButtons["btn_b"] ? "bg-red-500 text-white border-red-400 scale-95" : "hover:border-red-400"
              }`}
            >
              B
            </button>

            {/* A - BOTTOM */}
            <button
              onClick={() => triggerKey("Enter", "btn_a")}
              className={`absolute bottom-0 w-13 h-13 rounded-full border-2 border-white/40 bg-neutral-900/60 text-white font-extrabold text-xl flex items-center justify-center backdrop-blur-md cursor-pointer active:scale-90 transition-all shadow-lg ${
                pressedButtons["btn_a"] ? "bg-green-500 text-black border-green-400 scale-95" : "hover:border-green-400"
              }`}
            >
              A
            </button>
          </div>
        </motion.div>

        {/* 7. RIGHT ANALOG JOYSTICK (Concentric Rings with Inner Knob) */}
        <motion.div
          drag={isEditMode}
          dragMomentum={false}
          onDragEnd={(e, info) => updatePosition("rightJoystick", info.offset.x, info.offset.y)}
          className={`absolute pointer-events-auto transition-transform ${
            isEditMode ? "cursor-move ring-2 ring-green-500 rounded-full p-1 bg-black/40" : ""
          }`}
          style={{
            left: `${positions.rightJoystick.x}%`,
            top: `${positions.rightJoystick.y}%`,
            transform: `translate(-50%, -50%) scale(${scale})`
          }}
        >
          <div className="relative w-36 h-36 rounded-full border-2 border-white/30 bg-neutral-900/30 backdrop-blur-sm flex items-center justify-center shadow-xl">
            {/* Inner Ring */}
            <div className="w-24 h-24 rounded-full border border-white/20 flex items-center justify-center">
              {/* Draggable Knob for Right Analog Stick */}
              <motion.div
                drag={!isEditMode}
                dragConstraints={{ left: -28, right: 28, top: -28, bottom: -28 }}
                dragElastic={0.1}
                dragSnapToOrigin={true}
                onDrag={(e, info) => handleStickDrag("RS", info.offset.x, info.offset.y)}
                onDragEnd={() => handleStickDragEnd("RS")}
                className="w-16 h-16 rounded-full bg-white/30 border-2 border-white/70 flex items-center justify-center text-white/80 font-black text-xs shadow-inner cursor-grab active:cursor-grabbing hover:scale-105 transition-transform"
              >
                <div className="w-6 h-6 rounded-full border border-white/50 bg-white/20" />
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* 8. CONTROLS CONFIGURATION MODAL (Ultra Real-Time Transparent Panel) */}
      <AnimatePresence>
        {showControlsConfigModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-auto select-none">
            {/* Backdrop is subtle so user can see live buttons changing behind */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: isDraggingSlider ? 0.2 : 0.6 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowControlsConfigModal(false)}
              className="absolute inset-0 bg-black backdrop-blur-sm transition-opacity duration-200"
            />

            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="relative w-full max-w-lg bg-[#121316]/90 border border-neutral-700/80 rounded-3xl p-6 shadow-[0_25px_60px_rgba(0,0,0,0.95)] text-white overflow-hidden z-10 backdrop-blur-md"
            >
              <div className="flex items-center justify-between border-b border-neutral-800 pb-3.5">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-2xl bg-green-500/20 border border-green-500/40 flex items-center justify-center text-green-400">
                    <Sliders className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-black text-base text-white">Configuração dos Controles Virtuais</h3>
                    <p className="text-xs text-neutral-400">Ajuste o tamanho e a transparência em tempo real</p>
                  </div>
                </div>

                <button
                  onClick={() => setShowControlsConfigModal(false)}
                  className="p-2 rounded-full hover:bg-neutral-800 text-neutral-400 hover:text-white cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-6 my-5">
                {/* Opacity Slider (Expanded 0% to 100%) */}
                <div className="bg-neutral-900/80 border border-neutral-800 p-4 rounded-2xl">
                  <div className="flex justify-between items-center text-xs font-black mb-2.5">
                    <span className="text-neutral-200 flex items-center gap-1.5">
                      <Eye className="w-4 h-4 text-green-400" />
                      <span>Transparência / Opacidade</span>
                    </span>
                    <span className="text-green-400 font-mono text-sm font-black">{Math.round(opacity * 100)}%</span>
                  </div>
                  <input
                    type="range"
                    min="0.0"
                    max="1.0"
                    step="0.02"
                    value={opacity}
                    onMouseDown={() => setIsDraggingSlider(true)}
                    onMouseUp={() => setIsDraggingSlider(false)}
                    onTouchStart={() => setIsDraggingSlider(true)}
                    onTouchEnd={() => setIsDraggingSlider(false)}
                    onChange={(e) => handleOpacityChange(parseFloat(e.target.value))}
                    className="w-full accent-green-500 cursor-pointer h-2.5 bg-neutral-800 rounded-lg"
                  />
                  <div className="flex justify-between text-[10px] text-neutral-500 font-bold mt-1">
                    <span>0% (Invisível)</span>
                    <span>50%</span>
                    <span>100% (Sólido)</span>
                  </div>
                </div>

                {/* Scale Slider (Expanded 0.3x to 2.5x - Extra Big Buttons!) */}
                <div className="bg-neutral-900/80 border border-neutral-800 p-4 rounded-2xl">
                  <div className="flex justify-between items-center text-xs font-black mb-2.5">
                    <span className="text-neutral-200 flex items-center gap-1.5">
                      <Maximize2 className="w-4 h-4 text-green-400" />
                      <span>Tamanho / Escala dos Botões</span>
                    </span>
                    <span className="text-green-400 font-mono text-sm font-black">{Math.round(scale * 100)}%</span>
                  </div>
                  <input
                    type="range"
                    min="0.3"
                    max="2.5"
                    step="0.05"
                    value={scale}
                    onMouseDown={() => setIsDraggingSlider(true)}
                    onMouseUp={() => setIsDraggingSlider(false)}
                    onTouchStart={() => setIsDraggingSlider(true)}
                    onTouchEnd={() => setIsDraggingSlider(false)}
                    onChange={(e) => handleScaleChange(parseFloat(e.target.value))}
                    className="w-full accent-green-500 cursor-pointer h-2.5 bg-neutral-800 rounded-lg"
                  />
                  <div className="flex justify-between text-[10px] text-neutral-500 font-bold mt-1">
                    <span>30% (Pequeno)</span>
                    <span>100% (Padrão)</span>
                    <span>250% (Gigante)</span>
                  </div>
                </div>

                {/* Quick Presets */}
                <div>
                  <span className="text-[11px] font-black text-neutral-400 uppercase tracking-wider block mb-2">
                    Atalhos de Tamanho Pré-definidos
                  </span>
                  <div className="grid grid-cols-4 gap-2">
                    {[
                      { label: "Pequeno", s: 0.6, o: 0.7 },
                      { label: "Médio", s: 1.0, o: 0.85 },
                      { label: "Grande", s: 1.5, o: 0.95 },
                      { label: "Gigante", s: 2.2, o: 1.0 }
                    ].map((preset) => (
                      <button
                        key={preset.label}
                        onClick={() => {
                          xboxSound.playTick();
                          handleScaleChange(preset.s);
                          handleOpacityChange(preset.o);
                        }}
                        className={`py-2 px-1 rounded-xl text-xs font-black border transition-all cursor-pointer ${
                          Math.abs(scale - preset.s) < 0.1
                            ? "bg-green-600 border-green-400 text-white shadow-[0_0_12px_rgba(34,197,94,0.4)]"
                            : "bg-neutral-900 border-neutral-800 text-neutral-300 hover:bg-neutral-800 hover:text-white"
                        }`}
                      >
                        {preset.label} ({Math.round(preset.s * 100)}%)
                      </button>
                    ))}
                  </div>
                </div>

                {/* Telemetry Toggle */}
                <div className="flex items-center justify-between bg-neutral-900/80 border border-neutral-800 p-3.5 rounded-2xl">
                  <div>
                    <span className="text-xs font-black text-white block">Barra de Telemetria (FPS / PING)</span>
                    <span className="text-[10px] text-neutral-400">Estatísticas idênticas ao HUD original no topo</span>
                  </div>
                  <button
                    onClick={() => {
                      xboxSound.playTick();
                      setShowStats(!showStats);
                    }}
                    className={`px-3.5 py-1.5 rounded-xl text-xs font-black transition-all cursor-pointer ${
                      showStats ? "bg-green-600 text-white" : "bg-neutral-800 text-neutral-400"
                    }`}
                  >
                    {showStats ? "Ativo" : "Oculto"}
                  </button>
                </div>

                {/* Reposition Mode Toggle Button */}
                <div className="flex items-center justify-between bg-neutral-900/80 border border-neutral-800 p-3.5 rounded-2xl">
                  <div>
                    <span className="text-xs font-black text-white block">Modo Mover Botões na Tela</span>
                    <span className="text-[10px] text-neutral-400">Permite arrastar qualquer controle livremente</span>
                  </div>
                  <button
                    onClick={() => {
                      xboxSound.playTick();
                      setIsEditMode(!isEditMode);
                      setShowControlsConfigModal(false);
                    }}
                    className="bg-green-600 hover:bg-green-500 text-white font-black text-xs px-3.5 py-1.5 rounded-xl transition-all cursor-pointer flex items-center gap-1.5"
                  >
                    <Move className="w-4 h-4" />
                    <span>Mover Agora</span>
                  </button>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center justify-between pt-4 border-t border-neutral-800">
                <button
                  onClick={handleResetPositions}
                  className="flex items-center gap-2 text-xs font-bold text-neutral-400 hover:text-white transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>Resetar Tudo</span>
                </button>

                <button
                  onClick={() => {
                    xboxSound.playAccept();
                    setShowControlsConfigModal(false);
                  }}
                  className="bg-green-600 hover:bg-green-500 text-white font-black text-xs px-6 py-2.5 rounded-xl cursor-pointer shadow-lg active:scale-95 transition-all"
                >
                  Concluir
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
