import React, { useState, useEffect } from "react";
import { Game, ActiveScreen, Profile, SystemSettings, AppCardSize, AppSizesMap } from "./types";
import { GAMES_DB } from "./data";
import { xboxSound } from "./sound";
import { ScreenScaler } from "./components/ScreenScaler";
import { BootScreen } from "./components/BootScreen";
import { SettingsScreen } from "./components/SettingsScreen";
import { MyGamesScreen } from "./components/MyGamesScreen";
import { StoreScreen } from "./components/StoreScreen";
import { ControllerTestScreen } from "./components/ControllerTestScreen";
import { GameLaunchScreen } from "./components/GameLaunchScreen";
import { VirtualKeyboard } from "./components/VirtualKeyboard";
import { XboxGuideDrawer } from "./components/XboxGuideDrawer";
import { RewardsModal } from "./components/RewardsModal";
import { CapturesModal } from "./components/CapturesModal";
import { ProfileModal } from "./components/ProfileModal";
import { VirtualTouchOverlay } from "./components/VirtualTouchOverlay";
import { WebBrowserScreen } from "./components/WebBrowserScreen";
import { motion, AnimatePresence } from "motion/react";

import {
  MicOff,
  Gamepad2,
  Battery,
  Search,
  Settings,
  Grid,
  ShoppingBag,
  Home,
  Layers,
  HelpCircle,
  TrendingUp,
  Sliders,
  CheckCircle,
  Menu,
  Heart,
  Sparkles,
  Award,
  Camera,
  Globe,
  Maximize2,
  Move,
  RotateCcw,
  ChevronLeft,
  ChevronRight
} from "lucide-react";

export default function App() {
  const [activeScreen, setActiveScreen] = useState<ActiveScreen>("boot");
  const [games, setGames] = useState<Game[]>(GAMES_DB);
  const [activeLaunchGame, setActiveLaunchGame] = useState<Game | null>(null);
  const [clickedGameId, setClickedGameId] = useState<string | null>(null);
  const [selectedGameNotification, setSelectedGameNotification] = useState<{
    game: Game;
    active: boolean;
  } | null>(null);

  // New Modals State
  const [isGuideOpen, setIsGuideOpen] = useState(false);
  const [isRewardsOpen, setIsRewardsOpen] = useState(false);
  const [isCapturesOpen, setIsCapturesOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  // Custom App Card Sizes Map (localStorage)
  const [appSizes, setAppSizes] = useState<AppSizesMap>(() => {
    const saved = localStorage.getItem("xbox_app_sizes");
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return {};
      }
    }
    return {
      forza_horizon_5: "wide",
      ms_edge_browser: "large",
    };
  });

  // Custom App Card Order List (localStorage)
  const [appOrder, setAppOrder] = useState<string[]>(() => {
    const saved = localStorage.getItem("xbox_app_order");
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return GAMES_DB.map((g) => g.id);
      }
    }
    return GAMES_DB.map((g) => g.id);
  });

  // Customization Modes Active State
  const [isResizeModeActive, setIsResizeModeActive] = useState(false);
  const [isReorderModeActive, setIsReorderModeActive] = useState(false);

  const handleSetAppSize = (id: string, size: AppCardSize) => {
    xboxSound.playTick();
    setAppSizes((prev) => {
      const next = { ...prev, [id]: size };
      localStorage.setItem("xbox_app_sizes", JSON.stringify(next));
      return next;
    });
  };

  const handleMoveApp = (id: string, direction: "left" | "right") => {
    xboxSound.playTick();
    setAppOrder((prev) => {
      const index = prev.indexOf(id);
      if (index === -1) return prev;
      const targetIndex = direction === "left" ? index - 1 : index + 1;
      if (targetIndex < 0 || targetIndex >= prev.length) return prev;

      const newOrder = [...prev];
      const temp = newOrder[index];
      newOrder[index] = newOrder[targetIndex];
      newOrder[targetIndex] = temp;

      localStorage.setItem("xbox_app_order", JSON.stringify(newOrder));
      return newOrder;
    });
  };

  const handleResetAppCustomizations = () => {
    xboxSound.playTick();
    localStorage.removeItem("xbox_app_sizes");
    localStorage.removeItem("xbox_app_order");
    setAppSizes({
      forza_horizon_5: "wide",
      ms_edge_browser: "large",
    });
    setAppOrder(GAMES_DB.map((g) => g.id));
    setIsResizeModeActive(false);
    setIsReorderModeActive(false);
  };

  // Profile and System State
  const [profile, setProfile] = useState<Profile>({
    gamertag: "StormYeti",
    gamerscore: 21337,
    tier: "ULTIMATE",
    avatarUrl: "https://images.unsplash.com/photo-1566492031773-4f4e44671857?q=80&w=150&auto=format&fit=crop", // greenish/dark avatar
    level: 42,
  });

  const [settings, setSettings] = useState<SystemSettings>({
    soundEnabled: true,
    theme: "dark",
    backgroundUrl: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?q=80&w=1920&auto=format&fit=crop", // Mountain Fjord
    accentColor: "bg-green-600",
    resolution: "1080p",
    storageLimitGB: 1000,
  });

  // Current Date/Time State
  const [timeStr, setTimeStr] = useState("04:55 PM");

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      let hours = now.getHours();
      const minutes = now.getMinutes();
      const ampm = hours >= 12 ? "PM" : "AM";
      hours = hours % 12;
      hours = hours ? hours : 12; // the hour '0' should be '12'
      const minStr = minutes < 10 ? "0" + minutes : minutes;
      const hrStr = hours < 10 ? "0" + hours : hours;
      setTimeStr(`${hrStr}:${minStr} ${ampm}`);
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  // Keyboard Grid Focus Coordinates
  const [focusedRow, setFocusedRow] = useState<"top_icons" | "main_row" | "middle_row" | "bottom_row" | "actions">("main_row");
  const [focusedIndex, setFocusedIndex] = useState(0);

  // Sound helpers
  const playTick = () => xboxSound.playTick();
  const playAccept = () => xboxSound.playAccept();
  const playCancel = () => xboxSound.playCancel();

  // Install / Uninstall callbacks from My Games & Apps
  const handleInstallGame = (id: string) => {
    setGames((prevGames) =>
      prevGames.map((g) => (g.id === id ? { ...g, installed: true } : g))
    );
    setAppOrder((prevOrder) => {
      if (prevOrder.includes(id)) return prevOrder;
      return [id, ...prevOrder];
    });
  };

  const handleUninstallGame = (id: string) => {
    setGames((prevGames) =>
      prevGames.map((g) => (g.id === id ? { ...g, installed: false } : g))
    );
  };

  const handlePurchaseGame = (id: string) => {
    // Adds to purchased/installed library
    setGames((prevGames) =>
      prevGames.map((g) => (g.id === id ? { ...g, installed: true } : g))
    );
    // Add to top of home screen tiles
    setAppOrder((prevOrder) => {
      if (prevOrder.includes(id)) return prevOrder;
      return [id, ...prevOrder];
    });
  };

  // Select game animation feedback (simulates selection only - per user request)
  const handleSelectGameDashboard = (game: Game) => {
    playAccept();
    
    // Set clicked game ID to trigger a premium flash/pulse on that card
    setClickedGameId(game.id);
    setTimeout(() => {
      setClickedGameId(null);
    }, 800);

    // Show a beautiful, realistic Xbox notification pop-up
    setSelectedGameNotification({
      game,
      active: true,
    });

    // Auto dismiss after 3.5 seconds
    const timer = setTimeout(() => {
      setSelectedGameNotification((prev) => {
        if (prev?.game.id === game.id) {
          return { ...prev, active: false };
        }
        return prev;
      });
    }, 3500);
  };

  // Launching a Game or App
  const handleLaunchGame = (game: Game) => {
    if (game.id === "xbox_store") {
      playAccept();
      setActiveScreen("store");
      return;
    }
    if (game.id === "ms_edge_browser") {
      playAccept();
      setActiveScreen("browser");
      return;
    }
    if (game.id === "my_games_apps") {
      playAccept();
      setActiveScreen("library");
      return;
    }

    if (!game.installed) {
      // Must buy/install first
      setActiveScreen("store");
      return;
    }

    playAccept();
    setActiveLaunchGame(game);
    setActiveScreen("game_launch");
  };

  // Gamerscore achievement callback inside active simulation
  const handleUnlockAchievement = (pts: number) => {
    setProfile((prev) => ({
      ...prev,
      gamerscore: prev.gamerscore + pts,
    }));
  };

  // Navigation Grid Configuration
  const rows = {
    top_icons: 5, // Home, Library, Store, Search, Settings
    main_row: 7,   // Forza, Starfield, Call of Duty, Halo, FlightSim, Minecraft, My Games & Apps
    middle_row: 4, // Browse Store, Discover GP, Play Like a Pro, Controller calibration
    bottom_row: 8, // Redfall, Valheim, Ravenlok, Wasteland, Forza Motorsport, Wo Long, Stalker, Age of Empires
    actions: 2,    // Customize, Search
  };

  // Keyboard navigation controller
  useEffect(() => {
    if (activeScreen !== "dashboard") return;

    const handleKeyDown = (e: KeyboardEvent) => {
      const key = e.key;

      if (key === "ArrowRight" || key.toLowerCase() === "d") {
        e.preventDefault();
        playTick();
        setFocusedIndex((prev) => {
          const max = rows[focusedRow] - 1;
          return prev < max ? prev + 1 : 0; // wrap-around within row
        });
      } else if (key === "ArrowLeft" || key.toLowerCase() === "a") {
        e.preventDefault();
        playTick();
        setFocusedIndex((prev) => {
          const max = rows[focusedRow] - 1;
          return prev > 0 ? prev - 1 : max; // wrap-around within row
        });
      } else if (key === "ArrowDown" || key.toLowerCase() === "s") {
        e.preventDefault();
        playTick();
        if (focusedRow === "top_icons") {
          setFocusedRow("main_row");
          setFocusedIndex(0);
        } else if (focusedRow === "main_row") {
          setFocusedRow("middle_row");
          // Smart column mapping from main to middle:
          // index 0 (Forza) -> middle 0
          // index 1,2 (Starfield, COD) -> middle 1
          // index 3,4 (Halo, RDR2) -> middle 2
          // index 5,6 (GTA, Store) -> middle 3
          if (focusedIndex === 0) setFocusedIndex(0);
          else if (focusedIndex === 1 || focusedIndex === 2) setFocusedIndex(1);
          else if (focusedIndex === 3 || focusedIndex === 4) setFocusedIndex(2);
          else if (focusedIndex === 5 || focusedIndex === 6) setFocusedIndex(3);
        } else if (focusedRow === "middle_row") {
          setFocusedRow("bottom_row");
          // Smart column mapping from middle to bottom:
          // middle 0 -> bottom 0
          // middle 1 -> bottom 2
          // middle 2 -> bottom 4
          // middle 3 -> bottom 6
          setFocusedIndex(focusedIndex * 2);
        } else if (focusedRow === "bottom_row") {
          setFocusedRow("actions");
          setFocusedIndex(0);
        }
      } else if (key === "ArrowUp" || key.toLowerCase() === "w") {
        e.preventDefault();
        playTick();
        if (focusedRow === "actions") {
          setFocusedRow("bottom_row");
          setFocusedIndex(0);
        } else if (focusedRow === "bottom_row") {
          setFocusedRow("middle_row");
          // Smart column mapping from bottom to middle:
          // 0,1 -> 0
          // 2,3 -> 1
          // 4,5 -> 2
          // 6,7 -> 3
          setFocusedIndex(Math.floor(focusedIndex / 2));
        } else if (focusedRow === "middle_row") {
          setFocusedRow("main_row");
          // Smart column mapping from middle to main:
          // 0 -> 0
          // 1 -> 1
          // 2 -> 3
          // 3 -> 5
          if (focusedIndex === 0) setFocusedIndex(0);
          else if (focusedIndex === 1) setFocusedIndex(1);
          else if (focusedIndex === 2) setFocusedIndex(3);
          else if (focusedIndex === 3) setFocusedIndex(5);
        } else if (focusedRow === "main_row") {
          setFocusedRow("top_icons");
          setFocusedIndex(0);
        }
      } else if (key === "Enter") {
        e.preventDefault();
        playAccept();
        triggerSelectedAction();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeScreen, focusedRow, focusedIndex]);

  // Activates the action corresponding to the currently selected card
  const triggerSelectedAction = () => {
    if (focusedRow === "top_icons") {
      if (focusedIndex === 0) {
        // Home
        setActiveScreen("dashboard");
      } else if (focusedIndex === 1) {
        // Library
        setActiveScreen("library");
      } else if (focusedIndex === 2) {
        // Store
        setActiveScreen("store");
      } else if (focusedIndex === 3) {
        // Search Keyboard
        setActiveScreen("search_keyboard");
      } else if (focusedIndex === 4) {
        // Settings
        setActiveScreen("settings");
      }
    } else if (focusedRow === "main_row") {
      if (focusedIndex < 6) {
        // Standard game launch
        const game = games[focusedIndex];
        if (game) handleLaunchGame(game);
      } else {
        // Dark green Store Card
        setActiveScreen("store");
      }
    } else if (focusedRow === "middle_row") {
      if (focusedIndex === 0) {
        setActiveScreen("store");
      } else if (focusedIndex === 1) {
        setActiveScreen("game_pass");
      } else if (focusedIndex === 2) {
        // Forza Horizon 5 (Launch game)
        const game = games.find((g) => g.id === "forza_horizon_5");
        if (game) handleLaunchGame(game);
      } else if (focusedIndex === 3) {
        setActiveScreen("controller_test");
      }
    } else if (focusedRow === "bottom_row") {
      // Bottom row (Recently Added to Game Pass - Redfall to Age of Empires)
      // Bottom row starts with game index 6 (Redfall) up to 13 (Age of Empires IV)
      const game = games[6 + focusedIndex];
      if (game) handleLaunchGame(game);
    } else if (focusedRow === "actions") {
      if (focusedIndex === 0) {
        setActiveScreen("settings");
      } else if (focusedIndex === 1) {
        setActiveScreen("search_keyboard");
      }
    }
  };

  // Keyboard focus hover simulation for mouse users
  const handleMouseHover = (row: typeof focusedRow, index: number) => {
    setFocusedRow(row);
    setFocusedIndex(index);
  };

  // Helper to determine the active backdrop URL based on current hover/focus
  const getActiveBackdrop = () => {
    if (focusedRow === "main_row") {
      if (focusedIndex === 0) return games[0]?.backdropUrl;
      if (focusedIndex >= 1 && focusedIndex <= 5) return games[focusedIndex]?.backdropUrl;
    } else if (focusedRow === "bottom_row") {
      return games[6 + focusedIndex]?.backdropUrl;
    }
    return settings.backgroundUrl;
  };
  const activeBackdropUrl = getActiveBackdrop();

  // Helper to get active selected game metadata
  const getActiveSelectedGame = () => {
    if (focusedRow === "main_row") {
      if (focusedIndex === 0) return games[0];
      if (focusedIndex >= 1 && focusedIndex <= 5) return games[focusedIndex];
    } else if (focusedRow === "bottom_row") {
      return games[6 + focusedIndex];
    }
    return null;
  };
  const activeSelectedGame = getActiveSelectedGame();

  return (
    <ScreenScaler>
      {/* 1. Boot Screen */}
      {activeScreen === "boot" && (
        <BootScreen onBootComplete={() => setActiveScreen("dashboard")} />
      )}

      {/* 2. Main Dashboard Panel */}
      {activeScreen === "dashboard" && (
        <div className="w-full h-full relative text-white flex flex-col justify-between font-sans overflow-hidden select-none">
          {/* Dynamic Wallpaper background with smooth premium crossfade transition */}
          <div className="absolute inset-0 z-0 overflow-hidden">
            <AnimatePresence initial={false}>
              <motion.img
                key={activeBackdropUrl}
                src={activeBackdropUrl}
                alt="Dynamic Dashboard Backdrop"
                initial={{ opacity: 0, scale: 1.05 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.85, ease: [0.25, 0.1, 0.25, 1.0] }}
                className="absolute inset-0 w-full h-full object-cover brightness-[0.5] saturate-[1.15]"
                referrerPolicy="no-referrer"
              />
            </AnimatePresence>
          </div>

          {/* Shadow Scrims to guarantee 100% legibility */}
          <div className="absolute inset-x-0 top-0 h-44 bg-gradient-to-b from-black/85 via-black/40 to-transparent z-1 pointer-events-none" />
          <div className="absolute inset-x-0 bottom-0 h-64 bg-gradient-to-t from-black/90 via-black/50 to-transparent z-1 pointer-events-none" />

          {/* DYNAMIC GAME DETAILS / SYSTEM GUIDE PANEL */}
          <div className="absolute left-10 top-24 z-10 flex flex-col gap-4.5 max-w-sm">
            {/* Controls Guide (Compact & Clean) */}
            <div className="bg-black/75 border border-neutral-800/40 p-4.5 rounded-2xl text-[10px] text-neutral-400 font-bold backdrop-blur-md animate-fade-in flex flex-col gap-1 shadow-2xl">
              <span className="text-[11px] text-green-500 font-black uppercase tracking-wider mb-1 flex items-center gap-1.5">
                <HelpCircle className="w-4 h-4 text-green-400 animate-pulse" />
                Guia de Controles:
              </span>
              <span>⌨ Setas / WASD : Navegar na grade</span>
              <span>⏎ Enter : Ativar simulação de seleção</span>
              <span>⌫ Backspace : Voltar de menus</span>
              <span>🖱 Mouse / Hover : Controle visual interativo</span>
            </div>

            {/* Dynamic Sliding Game Details Panel */}
            <AnimatePresence mode="wait">
              {activeSelectedGame ? (
                <motion.div
                  key={activeSelectedGame.id}
                  initial={{ opacity: 0, x: -40, scale: 0.95 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={{ opacity: 0, x: -20, scale: 0.95 }}
                  transition={{ type: "spring", stiffness: 300, damping: 25 }}
                  className="bg-black/75 border border-neutral-800/60 p-5 rounded-3xl backdrop-blur-md shadow-[0_15px_40px_rgba(0,0,0,0.8)] flex flex-col gap-3"
                >
                  <div>
                    <span
                      className="text-[9px] font-black tracking-widest px-2 py-0.5 rounded text-white shadow-sm"
                      style={{ backgroundColor: activeSelectedGame.gameplayMockup.mainColor }}
                    >
                      DESTAQUE SELECIONADO
                    </span>
                    <h2 className="text-xl font-black text-white mt-2 leading-none">
                      {activeSelectedGame.title}
                    </h2>
                    <p className="text-[10px] text-neutral-400 font-bold mt-1.5">
                      {activeSelectedGame.developer} • {activeSelectedGame.releaseYear}
                    </p>
                  </div>

                  <p className="text-[11px] text-neutral-300 leading-relaxed font-medium">
                    {activeSelectedGame.description}
                  </p>

                  {/* Meta stats badges */}
                  <div className="flex flex-wrap gap-1.5 pt-2 border-t border-neutral-800/40">
                    <span className="text-[9px] bg-neutral-900/90 border border-neutral-800 text-neutral-300 font-extrabold px-2 py-1 rounded-md">
                      🎮 {activeSelectedGame.genre}
                    </span>
                    <span className="text-[9px] bg-neutral-900/90 border border-neutral-800 text-neutral-300 font-extrabold px-2 py-1 rounded-md">
                      💾 {activeSelectedGame.sizeGB} GB
                    </span>
                    <span className="text-[9px] bg-neutral-900/90 border border-neutral-800 text-neutral-300 font-extrabold px-2 py-1 rounded-md">
                      🛡 {activeSelectedGame.rating}
                    </span>
                    <span className="text-[9px] bg-green-950/50 border border-green-800/40 text-green-400 font-extrabold px-2 py-1 rounded-md">
                      ⚡ INSTALADO NO SSD
                    </span>
                  </div>

                  <div className="text-[10px] font-black tracking-wide mt-1 italic uppercase" style={{ color: activeSelectedGame.gameplayMockup.mainColor }}>
                    "{activeSelectedGame.gameplayMockup.tagline}"
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="system-welcome"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  className="bg-black/50 border border-neutral-800/30 p-5 rounded-3xl backdrop-blur-md shadow-2xl text-left"
                >
                  <h3 className="text-xs font-black text-neutral-300 uppercase tracking-widest mb-1.5">Painel Xbox Series X</h3>
                  <p className="text-[11px] text-neutral-400 leading-relaxed">
                    Navegue pelos blocos para ativar o crossfade do wallpaper, ver as sinopses e detalhes técnicos, e ouvir efeitos sonoros reais do console.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* TOP BAR: HUD & NAVIGATION CIRCLES */}
          <header className="h-20 px-14 flex items-center justify-between z-10 relative select-none">
            {/* Left Section: Xbox Guide Button & Profile Button */}
            <div className="flex items-center gap-3">
              {/* Xbox Guide Button (Official Xbox Sphere Button) */}
              <button
                onClick={() => {
                  playAccept();
                  setIsGuideOpen(true);
                }}
                className="w-10 h-10 rounded-full bg-gradient-to-tr from-green-700 via-green-600 to-emerald-500 border border-green-400 flex items-center justify-center shadow-[0_0_20px_rgba(34,197,94,0.5)] hover:scale-105 active:scale-95 transition-all cursor-pointer group"
                title="Abrir Guia Xbox (Atalho: G)"
              >
                <svg className="w-6 h-6 text-white group-hover:scale-110 transition-transform" viewBox="0 0 512 512" fill="currentColor">
                  <path d="M256 0C114.615 0 0 114.615 0 256s114.615 256 256 256 256-114.615 256-256S397.385 0 256 0zm0 46.545c115.681 0 209.455 93.774 209.455 209.455 0 35.802-9.002 69.467-24.834 98.924L317.062 178.682c32.756-32.553 59.418-47.532 80.117-47.532 5.093 0 9.877.92 14.195 2.518C372.582 82.502 318.064 46.545 256 46.545s-116.582 35.957-155.374 87.123c4.318-1.598 9.102-2.518 14.195-2.518 20.699 0 47.361 14.979 80.117 47.532L71.379 354.924C55.547 325.467 46.545 291.802 46.545 256 46.545 140.319 140.319 46.545 256 46.545z" />
                </svg>
              </button>

              {/* Profile Button */}
              <button
                onClick={() => {
                  playAccept();
                  setIsProfileOpen(true);
                }}
                className="flex items-center gap-3.5 group bg-black/30 hover:bg-black/60 border border-neutral-800/60 hover:border-green-500/50 p-1.5 rounded-full transition-all cursor-pointer animate-fade-in"
              >
                <img
                  src={profile.avatarUrl}
                  alt="StormYeti Avatar"
                  className="w-10 h-10 rounded-full border border-green-500/80 shadow-md shadow-green-500/20 object-cover"
                />
                <div className="text-left pr-3">
                  <div className="text-sm font-black tracking-wide text-neutral-200 group-hover:text-white flex items-center gap-1.5">
                    <span>{profile.gamertag}</span>
                  </div>
                  <div className="flex items-center gap-1 text-[10px] text-neutral-400 font-bold">
                    {profile.tier === "ULTIMATE" && (
                      <span className="text-[9px] bg-amber-500 text-black font-black px-1 rounded">
                        ULTIMATE
                      </span>
                    )}
                    <span className="flex items-center gap-0.5">
                      <span className="text-green-500">G</span> {profile.gamerscore.toLocaleString()}
                    </span>
                  </div>
                </div>
              </button>
            </div>

            {/* Middle Nav Circle Icons */}
            <div className="flex items-center gap-2.5 bg-neutral-950/60 border border-neutral-800/40 py-2 px-3.5 rounded-full backdrop-blur-md shadow-lg">
              {[
                { icon: <Home className="w-4.5 h-4.5" />, label: "Início", action: () => setActiveScreen("dashboard") },
                { icon: <Layers className="w-4.5 h-4.5" />, label: "Biblioteca", action: () => setActiveScreen("library") },
                { icon: <ShoppingBag className="w-4.5 h-4.5" />, label: "Loja", action: () => setActiveScreen("store") },
                { icon: <Award className="w-4.5 h-4.5 text-amber-400" />, label: "Rewards", action: () => setIsRewardsOpen(true) },
                { icon: <Camera className="w-4.5 h-4.5 text-blue-400" />, label: "Capturas", action: () => setIsCapturesOpen(true) },
                { icon: <Search className="w-4.5 h-4.5" />, label: "Busca", action: () => setActiveScreen("search_keyboard") },
                { icon: <Settings className="w-4.5 h-4.5" />, label: "Ajustes", action: () => setActiveScreen("settings") },
              ].map((item, idx) => {
                const isSelected = focusedRow === "top_icons" && focusedIndex === idx;
                return (
                  <button
                    key={idx}
                    onMouseEnter={() => handleMouseHover("top_icons", idx)}
                    onClick={() => {
                      playAccept();
                      item.action();
                    }}
                    className={`w-9 h-9 rounded-full flex items-center justify-center transition-all relative cursor-pointer ${
                      isSelected
                        ? "bg-green-600 text-white scale-110 shadow-lg shadow-green-500/20 border border-green-500"
                        : "text-neutral-300 hover:text-white hover:bg-neutral-800/60"
                    }`}
                    title={item.label}
                  >
                    {item.icon}
                  </button>
                );
              })}
            </div>

            {/* Right System indicators */}
            <div className="flex items-center gap-5 text-neutral-300 font-semibold text-xs">
              <MicOff className="w-4 h-4 text-neutral-400" title="Microfone Mutado" />
              <Gamepad2 className="w-4.5 h-4.5 text-green-500 animate-pulse" title="Controle Pareado" />
              <div className="flex items-center gap-1" title="Bateria 100%">
                <Battery className="w-4.5 h-4.5 text-neutral-300" />
              </div>
              <span className="text-sm font-bold tracking-wider">{timeStr}</span>
            </div>
          </header>

          {/* MAIN GAMES ROW WITH INDIVIDUAL SIZING AND REORDERING MODES */}
          <main className="px-14 z-10 flex flex-col justify-end flex-1 pb-6 select-none">
            {/* DASHBOARD CUSTOMIZATION TOOLBAR */}
            <div className="flex items-center justify-between mb-3 z-20">
              <div className="flex items-center gap-2">
                <button
                  onClick={() => {
                    playTick();
                    setIsResizeModeActive(!isResizeModeActive);
                    if (isReorderModeActive) setIsReorderModeActive(false);
                  }}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-black border transition-all flex items-center gap-1.5 cursor-pointer ${
                    isResizeModeActive
                      ? "bg-green-600 border-green-400 text-white shadow-[0_0_15px_rgba(34,197,94,0.4)]"
                      : "bg-black/60 border-neutral-800/80 text-neutral-300 hover:text-white hover:bg-neutral-800"
                  }`}
                >
                  <Maximize2 className="w-3.5 h-3.5" />
                  <span>{isResizeModeActive ? "Concluir Tamanhos" : "Tamanho dos Apps"}</span>
                </button>

                <button
                  onClick={() => {
                    playTick();
                    setIsReorderModeActive(!isReorderModeActive);
                    if (isResizeModeActive) setIsResizeModeActive(false);
                  }}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-black border transition-all flex items-center gap-1.5 cursor-pointer ${
                    isReorderModeActive
                      ? "bg-blue-600 border-blue-400 text-white shadow-[0_0_15px_rgba(59,130,246,0.4)]"
                      : "bg-black/60 border-neutral-800/80 text-neutral-300 hover:text-white hover:bg-neutral-800"
                  }`}
                >
                  <Move className="w-3.5 h-3.5" />
                  <span>{isReorderModeActive ? "Concluir Posições" : "Mudar Posições"}</span>
                </button>

                <button
                  onClick={handleResetAppCustomizations}
                  className="px-3 py-1.5 rounded-full bg-black/60 hover:bg-neutral-800 border border-neutral-800/80 text-neutral-400 hover:text-white text-xs font-bold transition-colors cursor-pointer"
                  title="Resetar Layout Inicial"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
              </div>

              {(isResizeModeActive || isReorderModeActive) && (
                <div className="text-xs font-black text-amber-400 bg-amber-950/80 border border-amber-500/40 px-3.5 py-1 rounded-full animate-pulse flex items-center gap-2">
                  <Sparkles className="w-3.5 h-3.5" />
                  {isResizeModeActive
                    ? "MODO TAMANHO: Selecione o tamanho desejado no topo do card"
                    : "MODO POSIÇÃO: Alterne as posições dos aplicativos"}
                </div>
              )}
            </div>

            {/* TOP ROW: DYNAMIC 8 COLUMNS GRID */}
            <div className="grid grid-cols-8 gap-4 items-end">
              {/* Ordered games according to custom appOrder */}
              {[...games]
                .sort((a, b) => {
                  const idxA = appOrder.indexOf(a.id);
                  const idxB = appOrder.indexOf(b.id);
                  if (idxA === -1 && idxB === -1) return 0;
                  if (idxA === -1) return 1;
                  if (idxB === -1) return -1;
                  return idxA - idxB;
                })
                .slice(0, 6)
                .map((game, idx) => {
                  const isSelected = focusedRow === "main_row" && focusedIndex === idx;
                  const size = appSizes[game.id] || (idx === 0 ? "wide" : "normal");

                  // Dynamic sizing class calculation
                  let gridSpanClass = "col-span-1 aspect-[2/3]";
                  if (size === "wide") gridSpanClass = "col-span-2 aspect-[16/10]";
                  if (size === "large") gridSpanClass = "col-span-1 aspect-[2/3.4] scale-105 z-10";
                  if (size === "compact") gridSpanClass = "col-span-1 aspect-[2/2.5] scale-95";

                  return (
                    <div key={game.id} className={`relative ${gridSpanClass} transition-all duration-300 group`}>
                      <motion.button
                        onMouseEnter={() => handleMouseHover("main_row", idx)}
                        onClick={() => handleLaunchGame(game)}
                        animate={{ 
                          scale: isSelected ? 1.05 : 1,
                          zIndex: isSelected ? 10 : 1
                        }}
                        transition={{ type: "spring", stiffness: 350, damping: 25 }}
                        style={{
                          boxShadow: isSelected
                            ? `0 0 25px 4px ${game.gameplayMockup?.mainColor || "rgba(34,197,94,0.6)"}`
                            : "none",
                          borderColor: isSelected
                            ? game.gameplayMockup?.mainColor || "#22c55e"
                            : "transparent"
                        }}
                        className={`w-full h-full rounded-2xl overflow-hidden relative border-4 text-left cursor-pointer transition-colors duration-300 ${
                          isSelected ? "" : "border-transparent"
                        }`}
                      >
                        <img
                          src={size === "wide" ? (game.backdropUrl || game.coverUrl) : game.coverUrl}
                          alt={game.title}
                          className="absolute inset-0 w-full h-full object-cover transition-transform duration-700"
                          referrerPolicy="no-referrer"
                        />

                        {/* Prominent Edge Web Browser Center Icon overlay requested by user */}
                        {game.id === "ms_edge_browser" && (
                          <div className="absolute inset-0 bg-gradient-to-b from-blue-900/30 to-blue-950/70 flex items-center justify-center z-[2]">
                            <div className="w-14 h-14 rounded-2xl bg-[#0078D4] border-2 border-blue-300 flex items-center justify-center shadow-[0_10px_25px_rgba(0,120,212,0.6)] group-hover:scale-110 transition-transform duration-300">
                              <Globe className="w-8 h-8 text-white stroke-[2.5]" />
                            </div>
                          </div>
                        )}

                        {/* App Badge Tag */}
                        <div className="absolute top-3 left-3 z-10 flex items-center gap-1.5">
                          {game.type === "app" ? (
                            <span className="bg-blue-600/90 text-white font-black text-[9px] px-2 py-0.5 rounded-full border border-blue-400/50 shadow-md flex items-center gap-1">
                              <Globe className="w-3 h-3" /> APP
                            </span>
                          ) : (
                            game.id === "forza_horizon_5" && (
                              <span className="bg-black/40 backdrop-blur-sm text-white font-black text-[9px] px-2 py-0.5 rounded-full border border-white/10 flex items-center gap-1">
                                <Sparkles className="w-3 h-3 text-pink-500 animate-pulse" /> FORZA
                              </span>
                            )
                          )}
                        </div>

                        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/95 via-black/40 to-transparent p-4 flex flex-col justify-end">
                          <span className="text-[8px] text-green-400 font-bold uppercase tracking-wider">
                            {game.type === "app" ? "Aplicativo Xbox" : "Instalado no SSD"}
                          </span>
                          <h2 className="text-xs font-black tracking-wide text-white leading-tight truncate">
                            {game.title}
                          </h2>
                        </div>
                      </motion.button>

                      {/* INDIVIDUAL RESIZE CONTROLS OVERLAY */}
                      {isResizeModeActive && (
                        <div className="absolute inset-x-0 top-0 bg-black/90 border border-green-500/80 p-1.5 rounded-t-2xl z-30 flex items-center justify-center gap-1 text-[8px] font-black backdrop-blur-md">
                          <button
                            onClick={() => handleSetAppSize(game.id, "compact")}
                            className={`px-1.5 py-0.5 rounded ${size === "compact" ? "bg-green-600 text-white" : "bg-neutral-800 text-neutral-400"}`}
                          >
                            Pequeno
                          </button>
                          <button
                            onClick={() => handleSetAppSize(game.id, "normal")}
                            className={`px-1.5 py-0.5 rounded ${size === "normal" ? "bg-green-600 text-white" : "bg-neutral-800 text-neutral-400"}`}
                          >
                            Normal
                          </button>
                          <button
                            onClick={() => handleSetAppSize(game.id, "large")}
                            className={`px-1.5 py-0.5 rounded ${size === "large" ? "bg-green-600 text-white" : "bg-neutral-800 text-neutral-400"}`}
                          >
                            Grande
                          </button>
                          <button
                            onClick={() => handleSetAppSize(game.id, "wide")}
                            className={`px-1.5 py-0.5 rounded ${size === "wide" ? "bg-green-600 text-white" : "bg-neutral-800 text-neutral-400"}`}
                          >
                            Banner 2x
                          </button>
                        </div>
                      )}

                      {/* INDIVIDUAL REORDER CONTROLS OVERLAY */}
                      {isReorderModeActive && (
                        <div className="absolute inset-x-0 bottom-0 bg-black/90 border border-blue-500/80 p-1.5 rounded-b-2xl z-30 flex items-center justify-between text-[10px] font-black backdrop-blur-md">
                          <button
                            onClick={() => handleMoveApp(game.id, "left")}
                            className="p-1 rounded bg-blue-600 hover:bg-blue-500 text-white flex items-center gap-0.5 cursor-pointer"
                            title="Mover para Esquerda"
                          >
                            <ChevronLeft className="w-3.5 h-3.5" />
                          </button>
                          <span className="text-[9px] text-blue-300">Posição</span>
                          <button
                            onClick={() => handleMoveApp(game.id, "right")}
                            className="p-1 rounded bg-blue-600 hover:bg-blue-500 text-white flex items-center gap-0.5 cursor-pointer"
                            title="Mover para Direita"
                          >
                            <ChevronRight className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      )}
                    </div>
                  );
                })}

              {/* Column 7: Browser Quick Access Card */}
              <div className="col-span-1">
                <motion.button
                  onMouseEnter={() => handleMouseHover("main_row", 6)}
                  onClick={() => {
                    playAccept();
                    setActiveScreen("browser");
                  }}
                  animate={{ 
                    scale: focusedRow === "main_row" && focusedIndex === 6 ? 1.06 : 1,
                    zIndex: focusedRow === "main_row" && focusedIndex === 6 ? 10 : 1
                  }}
                  transition={{ type: "spring", stiffness: 350, damping: 25 }}
                  className={`w-full aspect-[2/3] rounded-2xl overflow-hidden relative border-4 text-left cursor-pointer transition-all duration-300 bg-gradient-to-b from-[#003865] to-[#00172d] flex flex-col justify-between p-4 ${
                    focusedRow === "main_row" && focusedIndex === 6 ? "border-blue-400 shadow-[0_0_20px_rgba(0,120,212,0.5)]" : "border-transparent"
                  }`}
                >
                  <div className="w-8 h-8 bg-blue-500/20 border border-blue-400/30 rounded-xl flex items-center justify-center">
                    <Globe className="w-4 h-4 text-blue-400" />
                  </div>
                  <div>
                    <h3 className="font-extrabold text-[10px] text-blue-400 uppercase tracking-widest leading-tight">Edge Web</h3>
                    <p className="text-[9px] text-neutral-300 font-bold mt-0.5">Navegador Xbox</p>
                  </div>
                </motion.button>
              </div>

              {/* Column 8: Dark Green Microsoft Store card */}
              <div className="col-span-1">
                <motion.button
                  onMouseEnter={() => handleMouseHover("main_row", 7)}
                  onClick={() => {
                    playAccept();
                    setActiveScreen("store");
                  }}
                  animate={{ 
                    scale: focusedRow === "main_row" && focusedIndex === 7 ? 1.06 : 1,
                    zIndex: focusedRow === "main_row" && focusedIndex === 7 ? 10 : 1
                  }}
                  transition={{ type: "spring", stiffness: 350, damping: 25 }}
                  style={{
                    boxShadow: focusedRow === "main_row" && focusedIndex === 7
                      ? "0 0 25px 4px rgba(34,197,94,0.55)"
                      : "none",
                    borderColor: focusedRow === "main_row" && focusedIndex === 7 ? "#22c55e" : "transparent"
                  }}
                  className={`w-full aspect-[2/3] rounded-2xl overflow-hidden relative border-4 text-left cursor-pointer transition-all duration-300 bg-gradient-to-b from-[#052211] to-[#011409] flex flex-col justify-between p-4 ${
                    focusedRow === "main_row" && focusedIndex === 7 ? "" : "border-transparent"
                  }`}
                >
                  <div className="w-8 h-8 bg-green-500/10 border border-green-500/20 rounded-xl flex items-center justify-center">
                    <ShoppingBag className="w-4 h-4 text-green-400" />
                  </div>
                  <div>
                    <h3 className="font-extrabold text-[10px] text-green-400 uppercase tracking-widest leading-tight">Loja Xbox</h3>
                    <p className="text-[9px] text-neutral-400 font-bold mt-0.5">Navegar Store</p>
                  </div>
                </motion.button>
              </div>
            </div>

            {/* MIDDLE ROW: 4 WIDE CARDS (Each spans exactly 2 columns) */}
            <div className="grid grid-cols-8 gap-5 mt-6">
              {/* Card 1: Browse Store (purple card) */}
              <motion.button
                onMouseEnter={() => handleMouseHover("middle_row", 0)}
                onClick={() => {
                  playAccept();
                  setActiveScreen("store");
                }}
                animate={{ 
                  scale: focusedRow === "middle_row" && focusedIndex === 0 ? 1.04 : 1,
                  zIndex: focusedRow === "middle_row" && focusedIndex === 0 ? 10 : 1
                }}
                transition={{ type: "spring", stiffness: 350, damping: 25 }}
                className={`col-span-2 h-28 rounded-2xl relative border-4 text-left cursor-pointer transition-all duration-300 p-5 overflow-hidden bg-gradient-to-br from-[#2e1a47] via-[#1a0f30] to-[#0f0921] ${
                  focusedRow === "middle_row" && focusedIndex === 0
                    ? "border-green-500 shadow-[0_0_25px_rgba(168,85,247,0.55)]"
                    : "border-transparent"
                }`}
              >
                <ShoppingBag className="absolute right-4 bottom-4 w-12 h-12 text-purple-500/20" />
                <h3 className="text-[10px] font-black text-purple-400 uppercase tracking-widest">Store</h3>
                <h2 className="text-sm font-extrabold text-white mt-1">Navegar pela Loja</h2>
                <p className="text-[10px] text-neutral-400 mt-0.5">Explore novos lançamentos</p>
              </motion.button>

              {/* Card 2: Discover Game Pass */}
              <motion.button
                onMouseEnter={() => handleMouseHover("middle_row", 1)}
                onClick={() => {
                  playAccept();
                  setActiveScreen("game_pass");
                }}
                animate={{ 
                  scale: focusedRow === "middle_row" && focusedIndex === 1 ? 1.04 : 1,
                  zIndex: focusedRow === "middle_row" && focusedIndex === 1 ? 10 : 1
                }}
                transition={{ type: "spring", stiffness: 350, damping: 25 }}
                className={`col-span-2 h-28 rounded-2xl relative border-4 text-left cursor-pointer transition-all duration-300 p-5 overflow-hidden bg-neutral-900 ${
                  focusedRow === "middle_row" && focusedIndex === 1
                    ? "border-green-500 shadow-[0_0_25px_rgba(34,197,94,0.55)]"
                    : "border-transparent"
                }`}
              >
                <div className="absolute inset-0 opacity-45">
                  <img
                    src="https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=600&auto=format&fit=crop"
                    alt="Game pass collage"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-r from-neutral-950 via-neutral-900/80 to-transparent p-5 flex flex-col justify-between">
                  <div>
                    <span className="text-[9px] bg-green-600 text-white font-black px-1.5 py-0.5 rounded tracking-wider uppercase">
                      GAME PASS
                    </span>
                    <h2 className="text-sm font-extrabold text-white mt-1.5">Descobrir</h2>
                    <p className="text-[10px] text-neutral-400">Seu próximo jogo favorito está aqui</p>
                  </div>
                </div>
              </motion.button>

              {/* Card 3: Play Like a Pro */}
              <motion.button
                onMouseEnter={() => handleMouseHover("middle_row", 2)}
                onClick={() => {
                  const game = games.find((g) => g.id === "forza_horizon_5");
                  if (game) handleLaunchGame(game);
                }}
                animate={{ 
                  scale: focusedRow === "middle_row" && focusedIndex === 2 ? 1.04 : 1,
                  zIndex: focusedRow === "middle_row" && focusedIndex === 2 ? 10 : 1
                }}
                transition={{ type: "spring", stiffness: 350, damping: 25 }}
                className={`col-span-2 h-28 rounded-2xl relative border-4 text-left cursor-pointer transition-all duration-300 p-5 overflow-hidden bg-neutral-900 ${
                  focusedRow === "middle_row" && focusedIndex === 2
                    ? "border-green-500 shadow-[0_0_25px_rgba(245,158,11,0.55)]"
                    : "border-transparent"
                }`}
              >
                <div className="absolute inset-0 opacity-40">
                  <img
                    src="https://images.unsplash.com/photo-1511512578047-dfb367046420?q=80&w=600&auto=format&fit=crop"
                    alt="Racing"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-r from-neutral-950 via-neutral-950/70 to-transparent p-5 flex flex-col justify-between">
                  <div>
                    <h3 className="text-[10px] font-black text-amber-500 uppercase tracking-widest">
                      Play Like a Pro
                    </h3>
                    <h2 className="text-sm font-extrabold text-white mt-1">Temporada 10 Chegou</h2>
                    <p className="text-[10px] text-neutral-400">Novos desafios de corrida</p>
                  </div>
                </div>
              </motion.button>

              {/* Card 4: Xbox Wireless Controller */}
              <motion.button
                onMouseEnter={() => handleMouseHover("middle_row", 3)}
                onClick={() => {
                  playAccept();
                  setActiveScreen("controller_test");
                }}
                animate={{ 
                  scale: focusedRow === "middle_row" && focusedIndex === 3 ? 1.04 : 1,
                  zIndex: focusedRow === "middle_row" && focusedIndex === 3 ? 10 : 1
                }}
                transition={{ type: "spring", stiffness: 350, damping: 25 }}
                className={`col-span-2 h-28 rounded-2xl relative border-4 text-left cursor-pointer transition-all duration-300 p-5 overflow-hidden bg-[#18181a] ${
                  focusedRow === "middle_row" && focusedIndex === 3
                    ? "border-green-500 shadow-[0_0_25px_rgba(52,211,153,0.55)]"
                    : "border-transparent"
                }`}
              >
                <div className="absolute right-2 top-2 w-28 h-28 opacity-15">
                  <Gamepad2 className="w-full h-full text-white" />
                </div>
                <h3 className="text-[10px] font-black text-green-500 uppercase tracking-widest">
                  Dispositivos
                </h3>
                <h2 className="text-sm font-extrabold text-white mt-1">Controle Sem Fio Xbox</h2>
                <p className="text-[10px] text-neutral-400">Elite Series 2 – Core</p>
              </motion.button>
            </div>

            {/* BOTTOM ROW ("Recently added to Game Pass") */}
            <div className="mt-8">
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-xs font-black text-neutral-400 uppercase tracking-widest">
                  Adicionados Recentemente ao Game Pass
                </h2>
              </div>

              <div className="grid grid-cols-8 gap-4">
                {games.slice(6, 14).map((game, idx) => {
                  const isSelected = focusedRow === "bottom_row" && focusedIndex === idx;
                  return (
                    <motion.button
                      key={game.id}
                      onMouseEnter={() => handleMouseHover("bottom_row", idx)}
                      onClick={() => handleLaunchGame(game)}
                      animate={{ 
                        scale: isSelected ? 1.06 : 1,
                        zIndex: isSelected ? 10 : 1
                      }}
                      transition={{ type: "spring", stiffness: 350, damping: 25 }}
                      style={{
                        boxShadow: isSelected
                          ? `0 0 20px 3px ${game.gameplayMockup?.mainColor || "rgba(34,197,94,0.4)"}`
                          : "none",
                        borderColor: isSelected
                          ? game.gameplayMockup?.mainColor || "#22c55e"
                          : "transparent"
                      }}
                      className={`relative aspect-[2/3] rounded-xl overflow-hidden border-4 text-left cursor-pointer transition-colors duration-300 group ${
                        isSelected ? "" : "border-transparent"
                      }`}
                    >
                      <img
                        src={game.coverUrl}
                        alt={game.title}
                        className="absolute inset-0 w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent flex flex-col justify-end p-2.5">
                        <h3 className="font-black text-[10px] text-white leading-tight truncate">
                          {game.title}
                        </h3>
                      </div>
                    </motion.button>
                  );
                })}
              </div>
            </div>
          </main>

          {/* DASHBOARD BOTTOM FOOTER BAR */}
          <footer className="h-16 px-14 border-t border-white/5 bg-black/40 backdrop-blur-md flex items-center justify-between z-10 relative select-none">
            <div className="flex items-center gap-6 text-xs text-neutral-400 font-bold">
              <span>🎮 Simulador Xbox Series X v1.4</span>
              <span>•</span>
              <span className="flex items-center gap-1.5">
                <CheckCircle className="w-4 h-4 text-green-500" />
                Sistema Operacional Completo
              </span>
            </div>

            {/* Bottom Actions Buttons (Customize & Search) */}
            <div className="flex items-center gap-3">
              <button
                onMouseEnter={() => handleMouseHover("actions", 0)}
                onClick={() => {
                  playAccept();
                  setActiveScreen("settings");
                }}
                className={`py-2 px-5 text-xs font-black rounded-full flex items-center gap-2 transition-all cursor-pointer ${
                  focusedRow === "actions" && focusedIndex === 0
                    ? "bg-green-600 text-white shadow-lg border border-green-500 scale-105"
                    : "bg-neutral-900/80 hover:bg-neutral-800 text-neutral-300 border border-neutral-800/40"
                }`}
              >
                <Sliders className="w-3.5 h-3.5" />
                <span>Customizar Painel</span>
              </button>

              <button
                onMouseEnter={() => handleMouseHover("actions", 1)}
                onClick={() => {
                  playAccept();
                  setActiveScreen("search_keyboard");
                }}
                className={`py-2 px-5 text-xs font-black rounded-full flex items-center gap-2 transition-all cursor-pointer ${
                  focusedRow === "actions" && focusedIndex === 1
                    ? "bg-green-600 text-white shadow-lg border border-green-500 scale-105"
                    : "bg-neutral-900/80 hover:bg-neutral-800 text-neutral-300 border border-neutral-800/40"
                }`}
              >
                <Search className="w-3.5 h-3.5" />
                <span>Buscar Jogos</span>
              </button>
            </div>
          </footer>

          {/* Premium Xbox Notification Toast per User Intent */}
          <AnimatePresence>
            {selectedGameNotification && selectedGameNotification.active && (
              <motion.div
                initial={{ opacity: 0, y: 100, scale: 0.8 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 80, scale: 0.8 }}
                transition={{ type: "spring", stiffness: 350, damping: 24 }}
                className="absolute bottom-24 left-1/2 -translate-x-1/2 z-50 bg-neutral-900/95 border-2 border-neutral-800 p-4.5 rounded-full flex items-center gap-4.5 backdrop-blur-xl shadow-[0_20px_50px_rgba(0,0,0,0.9)] min-w-[380px]"
                style={{
                  boxShadow: `0 15px 45px -5px ${selectedGameNotification.game.gameplayMockup?.mainColor || "rgba(0,0,0,0.5)"}`
                }}
              >
                {/* Xbox Glowing Green Ring Logo */}
                <div 
                  className="w-10 h-10 rounded-full flex items-center justify-center relative animate-pulse"
                  style={{
                    background: `radial-gradient(circle, ${selectedGameNotification.game.gameplayMockup?.mainColor || "#22c55e"} 0%, #151515 80%)`,
                    border: `2px solid ${selectedGameNotification.game.gameplayMockup?.mainColor || "#22c55e"}`
                  }}
                >
                  <span className="text-[14px] font-black text-white select-none">X</span>
                </div>

                <div className="flex-1 text-left">
                  <h4 className="text-[10px] font-black text-neutral-400 uppercase tracking-widest">
                    Simulação de Seleção
                  </h4>
                  <p className="text-xs font-black text-white leading-tight">
                    {selectedGameNotification.game.title}
                  </p>
                  <p className="text-[9px] text-green-400 font-bold">
                    Sucesso • Efeito de seleção de alta fidelidade
                  </p>
                </div>

                <button
                  onClick={() => setSelectedGameNotification(null)}
                  className="text-neutral-500 hover:text-white transition-colors text-[11px] font-black pr-2 cursor-pointer"
                >
                  FECHAR
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      )}

      {/* 3. Settings Screen Page */}
      {activeScreen === "settings" && (
        <SettingsScreen
          profile={profile}
          onUpdateProfile={(p) => setProfile((prev) => ({ ...prev, ...p }))}
          settings={settings}
          onUpdateSettings={(s) => setSettings((prev) => ({ ...prev, ...s }))}
          installedGames={games}
          onClose={() => {
            playCancel();
            setActiveScreen("dashboard");
          }}
        />
      )}

      {/* 4. My Games Library Explorer */}
      {activeScreen === "library" && (
        <MyGamesScreen
          games={games}
          onInstallGame={handleInstallGame}
          onUninstallGame={handleUninstallGame}
          onLaunchGame={handleLaunchGame}
          storageLimitGB={settings.storageLimitGB}
          appSizes={appSizes}
          onSetAppSize={handleSetAppSize}
          appOrder={appOrder}
          onMoveApp={handleMoveApp}
          onResetCustomizations={handleResetAppCustomizations}
          onClose={() => {
            playCancel();
            setActiveScreen("dashboard");
          }}
        />
      )}

      {/* 4.5. Microsoft Edge Web Browser App */}
      {activeScreen === "browser" && (
        <WebBrowserScreen
          onClose={() => {
            playCancel();
            setActiveScreen("dashboard");
          }}
          onOpenGuide={() => setIsGuideOpen(true)}
        />
      )}

      {/* 5. Xbox Digital Store */}
      {activeScreen === "store" && (
        <StoreScreen
          games={games}
          onPurchaseGame={handlePurchaseGame}
          onClose={() => {
            playCancel();
            setActiveScreen("dashboard");
          }}
        />
      )}

      {/* 6. Game Pass Showcase */}
      {activeScreen === "game_pass" && (
        <div className="w-full h-full bg-[#030d07] text-white flex flex-col font-sans select-none animate-fade-in relative">
          <div className="absolute top-0 right-0 w-[800px] h-[400px] bg-green-500/5 rounded-full blur-[130px] pointer-events-none" />
          <div className="h-24 px-12 border-b border-green-950/40 bg-black/40 flex items-center justify-between backdrop-blur-md">
            <div className="flex items-center gap-5">
              <button
                onClick={() => {
                  playCancel();
                  setActiveScreen("dashboard");
                }}
                className="w-10 h-10 rounded-full hover:bg-neutral-800 flex items-center justify-center border border-neutral-800 transition-colors"
              >
                <span>◀</span>
              </button>
              <div>
                <h1 className="text-2xl font-black text-green-400 tracking-wider uppercase">
                  Xbox Game Pass Ultimate
                </h1>
                <p className="text-xs text-green-500/80">Jogue centenas de jogos de alta qualidade</p>
              </div>
            </div>
            <span className="bg-green-600 text-white font-black py-2 px-5 rounded-full text-xs shadow-lg shadow-green-600/10">
              Assinatura Ativa
            </span>
          </div>

          <div className="flex-1 p-12 overflow-y-auto space-y-8 max-w-7xl mx-auto w-full">
            <div className="bg-neutral-900/40 border border-green-950/30 p-8 rounded-3xl flex items-center justify-between">
              <div className="max-w-xl space-y-3">
                <span className="text-xs bg-green-950 text-green-400 font-bold border border-green-500/20 px-2.5 py-1 rounded">
                  BENEFÍCIO DA CONTA
                </span>
                <h2 className="text-2xl font-black uppercase text-neutral-100">
                  Destaque do Mês: S.T.A.L.K.E.R. 2
                </h2>
                <p className="text-xs text-neutral-400 leading-relaxed">
                  Lançamento no primeiro dia! Explore a Zona de Exclusão de Chernobyl sob uma ótica fotorrealista e repleta de terror de sobrevivência tático.
                </p>
                <button
                  onClick={() => {
                    const game = games.find((g) => g.id === "stalker_2");
                    if (game) handleLaunchGame(game);
                  }}
                  className="py-3 px-6 bg-green-600 hover:bg-green-500 text-white font-extrabold text-xs rounded-xl flex items-center gap-2 transition-all shadow-lg shadow-green-600/15"
                >
                  <Gamepad2 className="w-4 h-4" />
                  <span>Instalar com Game Pass</span>
                </button>
              </div>
              <img
                src="https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1643320/header.jpg"
                alt="Stalker 2"
                className="w-96 rounded-2xl border border-neutral-800 object-cover shadow-2xl"
                referrerPolicy="no-referrer"
              />
            </div>

            <div className="space-y-4">
              <h2 className="text-sm font-black text-neutral-300 uppercase tracking-widest">
                Catálogo Geral de Jogos Inclusos
              </h2>
              <div className="grid grid-cols-4 gap-4">
                {games.map((g) => (
                  <button
                    key={g.id}
                    onClick={() => handleLaunchGame(g)}
                    className="bg-neutral-900/60 hover:bg-neutral-800/80 border border-neutral-850 p-4 rounded-2xl flex items-center gap-4 text-left transition-all group"
                  >
                    <img
                      src={g.coverUrl}
                      alt={g.title}
                      className="w-12 h-18 object-cover rounded-lg border border-neutral-800 group-hover:scale-102 transition-transform"
                      referrerPolicy="no-referrer"
                    />
                    <div>
                      <h3 className="font-extrabold text-xs text-neutral-200 group-hover:text-green-400 truncate w-40">
                        {g.title}
                      </h3>
                      <p className="text-[9px] text-neutral-500 font-semibold mt-0.5">{g.genre}</p>
                      <span className="text-[9px] text-green-400 font-bold block mt-2">
                        Jogar Grátis
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 7. Controller Test screen */}
      {activeScreen === "controller_test" && (
        <ControllerTestScreen
          onClose={() => {
            playCancel();
            setActiveScreen("dashboard");
          }}
        />
      )}

      {/* 8. Full Cinematic Game Launch Overlay & Interactive Gameplay Sandboxes */}
      {activeScreen === "game_launch" && activeLaunchGame && (
        <GameLaunchScreen
          game={activeLaunchGame}
          onUnlockAchievement={handleUnlockAchievement}
          onQuit={() => {
            setActiveLaunchGame(null);
            setActiveScreen("dashboard");
          }}
        />
      )}

      {/* 9. Virtual Search Keyboard page */}
      {activeScreen === "search_keyboard" && (
        <VirtualKeyboard
          games={games}
          onLaunchGame={handleLaunchGame}
          onClose={() => {
            playCancel();
            setActiveScreen("dashboard");
          }}
        />
      )}

      {/* Global Xbox Guide Drawer */}
      <XboxGuideDrawer
        isOpen={isGuideOpen}
        onClose={() => setIsGuideOpen(false)}
        activeScreen={activeScreen}
        setActiveScreen={setActiveScreen}
        profile={profile}
        onOpenRewards={() => setIsRewardsOpen(true)}
        onOpenCaptures={() => setIsCapturesOpen(true)}
        onReboot={() => {
          setActiveScreen("boot");
        }}
      />

      {/* Xbox Rewards & Achievements Modal */}
      <RewardsModal
        isOpen={isRewardsOpen}
        onClose={() => setIsRewardsOpen(false)}
        profile={profile}
        onClaimPoints={(pts) => {
          setProfile((prev) => ({
            ...prev,
            gamerscore: prev.gamerscore + pts
          }));
        }}
      />

      {/* Captures & Media Gallery Modal */}
      <CapturesModal
        isOpen={isCapturesOpen}
        onClose={() => setIsCapturesOpen(false)}
      />

      {/* Profile & Gamercard Modal */}
      <ProfileModal
        isOpen={isProfileOpen}
        onClose={() => setIsProfileOpen(false)}
        profile={profile}
        onUpdateProfile={(updated) => setProfile(updated)}
      />

      {/* On-Screen Virtual Touch Controller Overlay (Matches User Image Clone) */}
      {activeScreen !== "boot" && (
        <VirtualTouchOverlay
          onOpenGuide={() => setIsGuideOpen(true)}
          onOpenSettings={() => setActiveScreen("settings")}
          onNavigateHome={() => setActiveScreen("dashboard")}
        />
      )}
    </ScreenScaler>
  );
}
