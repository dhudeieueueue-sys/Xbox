import React, { useState, useEffect, useRef } from "react";
import { Game } from "../types";
import { xboxSound } from "../sound";
import { 
  Loader2, 
  Play, 
  Award, 
  Settings, 
  X, 
  Car, 
  Gauge, 
  Tv, 
  Zap,
  ChevronRight,
  Sparkles,
  Sliders,
  FolderOpen,
  Image,
  RefreshCw,
  SlidersHorizontal
} from "lucide-react";

interface GameLaunchScreenProps {
  game: Game;
  onQuit: () => void;
  onUnlockAchievement: (points: number) => void;
}

export const GameLaunchScreen: React.FC<GameLaunchScreenProps> = ({
  game,
  onQuit,
  onUnlockAchievement,
}) => {
  const [gameState, setGameState] = useState<"launching" | "playing">("launching");
  const [loadingText, setLoadingText] = useState("Sincronizando dados com o Xbox Cloud...");
  
  // Gameplay physics
  const [activeCar, setActiveCar] = useState("Chevrolet Corvette Stingray");
  const [speed, setSpeed] = useState(0);
  const [isDriving, setIsDriving] = useState(false);
  const [achievementUnlocked, setAchievementUnlocked] = useState(false);
  const [activeTab, setActiveTab] = useState<"race" | "garage" | "stats" | "config">("race");

  // Custom Gallery Video Input States (as requested by user)
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [videoFileName, setVideoFileName] = useState<string | null>(null);
  
  // Real-time Tuning Panel States
  const [brightness, setBrightness] = useState<number>(100);    // 50% to 150%
  const [contrast, setContrast] = useState<number>(100);        // 50% to 150%
  const [saturation, setSaturation] = useState<number>(100);    // 50% to 200%
  const [resolution, setResolution] = useState<string>("1080p"); // 4K, 1080p, 720p, 480p, 240p
  const [targetFps, setTargetFps] = useState<number>(60);       // 30, 60, 120, 144
  const [aspectRatio, setAspectRatio] = useState<string>("16:9"); // 16:9, 21:9, 4:3, 1:1
  
  // Floating config panel visibility
  const [showFloatingConfig, setShowFloatingConfig] = useState<boolean>(true);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const playTick = () => xboxSound.playTick();
  const playAccept = () => xboxSound.playAccept();

  // Simulate loading steps during game launch
  useEffect(() => {
    if (gameState === "launching") {
      const texts = [
        "Sincronizando dados com o Xbox Cloud...",
        "Carregando conquistas e saves...",
        "Otimizando shaders do RDNA2...",
        "Iniciando motor de jogo..."
      ];
      
      let index = 0;
      const interval = setInterval(() => {
        index++;
        if (index < texts.length) {
          setLoadingText(texts[index]);
        } else {
          clearInterval(interval);
          setGameState("playing");
          xboxSound.playAccept();
        }
      }, 800);

      return () => clearInterval(interval);
    }
  }, [gameState]);

  // Simulate speed/telemetry changes
  useEffect(() => {
    let driveInterval: any;
    if (isDriving && gameState === "playing") {
      driveInterval = setInterval(() => {
        setSpeed((prev) => {
          const next = prev + Math.floor(Math.random() * 25) + 5;
          return next >= 320 ? 320 : next;
        });
      }, 100);
    } else {
      driveInterval = setInterval(() => {
        setSpeed((prev) => {
          if (prev <= 0) return 0;
          return prev - 15;
        });
      }, 100);
    }
    return () => clearInterval(driveInterval);
  }, [isDriving, gameState]);

  // Handle achievement unlock when speed reaches 320 safely without updating parent during render/updater
  useEffect(() => {
    if (speed >= 320 && !achievementUnlocked) {
      setAchievementUnlocked(true);
      onUnlockAchievement(150);
      xboxSound.playAccept();
    }
  }, [speed, achievementUnlocked, onUnlockAchievement]);

  const toggleDriving = () => {
    playAccept();
    setIsDriving(!isDriving);
  };

  const quitGame = () => {
    xboxSound.playCancel();
    onQuit();
  };

  // Handle local video selection (Acessar galeria para simular gameplay)
  const handleVideoFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      playAccept();
      const url = URL.createObjectURL(file);
      setVideoUrl(url);
      setVideoFileName(file.name);
      setIsDriving(true); // Automatically play and drive when video is loaded!
    }
  };

  const triggerGallerySelect = () => {
    playAccept();
    fileInputRef.current?.click();
  };

  const resetGameplayVideo = () => {
    playAccept();
    if (videoUrl) {
      URL.revokeObjectURL(videoUrl);
    }
    setVideoUrl(null);
    setVideoFileName(null);
    setIsDriving(false);
  };

  // Build the dynamic CSS filters depending on resolution, brightness, contrast, and saturation
  const getBlurFilter = () => {
    switch (resolution) {
      case "4K": return "blur(0px)";
      case "1080p": return "blur(0px)";
      case "720p": return "blur(1.2px)";
      case "480p": return "blur(3.5px)";
      case "240p": return "blur(7px) contrast(1.1)";
      default: return "blur(0px)";
    }
  };

  const gameplayFilters = {
    filter: `brightness(${brightness}%) contrast(${contrast}%) saturate(${saturation}%) ${getBlurFilter()}`,
    imageRendering: resolution === "240p" ? "pixelated" : ("auto" as any),
  };

  // Determine Aspect Ratio CSS class
  const getAspectRatioClass = () => {
    switch (aspectRatio) {
      case "16:9": return "aspect-[16/9] w-full max-w-[850px] max-h-[480px]";
      case "21:9": return "aspect-[21/9] w-full max-w-[950px] max-h-[400px]";
      case "4:3": return "aspect-[4/3] h-full max-h-[420px] w-auto";
      case "1:1": return "aspect-square h-full max-h-[400px] w-auto";
      default: return "aspect-[16/9] w-full max-w-[850px] max-h-[480px]";
    }
  };

  if (gameState === "launching") {
    return (
      <div className="w-full h-full bg-[#050505] flex flex-col items-center justify-center font-sans select-none relative animate-fade-in">
        <div className="absolute inset-0 opacity-[0.02] bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.15),transparent_70%)]" />
        
        {/* Absolute Game backdrop blurred */}
        <div className="absolute inset-0 opacity-20 filter blur-xl">
          <img src={game.coverUrl} alt="blurred backdrop" className="w-full h-full object-cover" />
        </div>

        <div className="relative flex flex-col items-center scale-95 animate-pulse z-10">
          <div className="w-52 h-76 rounded-2xl overflow-hidden shadow-2xl border border-neutral-800 transform rotate-[-2deg]">
            <img src={game.coverUrl} alt={game.title} className="w-full h-full object-cover" />
          </div>
          <h2 className="mt-8 text-2xl font-black tracking-wide text-neutral-100 uppercase text-center max-w-md">
            {game.title}
          </h2>
          <p className="text-xs text-neutral-400 font-medium uppercase tracking-widest mt-2">
            Desenvolvido por {game.developer}
          </p>

          <div className="mt-12 flex items-center gap-3">
            <Loader2 className="w-6 h-6 animate-spin text-green-500" />
            <span className="text-xs text-neutral-400 font-bold tracking-wide">
              {loadingText}
            </span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full h-full bg-[#0a0b0e] text-white flex flex-col relative font-sans select-none overflow-hidden animate-zoom-in">
      
      {/* Hidden file input for accessing user's video gallery */}
      <input
        ref={fileInputRef}
        type="file"
        accept="video/*"
        onChange={handleVideoFileChange}
        className="hidden"
        id="video-upload-input"
      />

      {/* Static visual background layer with live filter tuning so screen reacts immediately */}
      {!videoUrl && (
        <img
          src={game.backdropUrl || game.coverUrl}
          alt={game.title}
          style={gameplayFilters}
          className={`absolute inset-0 w-full h-full object-cover transition-all duration-700 opacity-20 filter blur-sm pointer-events-none`}
          referrerPolicy="no-referrer"
        />
      )}

      {/* Dark vignette overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#08090c] via-transparent to-[#0a0b0e]/90 z-0 pointer-events-none" />

      {/* Top Game Bar HUD */}
      <div className="h-16 border-b border-neutral-800/60 px-8 flex items-center justify-between bg-black/60 backdrop-blur-md z-10 shrink-0">
        <div className="flex items-center gap-3">
          <div className="bg-green-600/20 text-green-400 px-2.5 py-0.5 rounded text-[10px] font-black uppercase tracking-wider border border-green-500/20">
            XBOX LIVE
          </div>
          <span className="text-xs font-bold text-neutral-700">|</span>
          <span className="text-xs font-black tracking-wide uppercase text-neutral-200">
            {game.title} Simulated Engine
          </span>
        </div>

        {/* Live HUD counters */}
        <div className="flex items-center gap-4 text-xs font-bold text-neutral-400">
          {videoUrl && (
            <div className="flex items-center gap-2 bg-green-950/30 border border-green-500/20 text-green-400 px-3 py-1 rounded-md">
              <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-ping" />
              <span className="text-[10px] font-extrabold uppercase">Gameplay Ativa</span>
            </div>
          )}
          <div className="flex items-center gap-1.5 bg-neutral-900/80 px-3 py-1 rounded border border-neutral-800">
            <Tv className="w-3.5 h-3.5 text-green-400" />
            <span>{targetFps} FPS</span>
          </div>
          <button
            onClick={quitGame}
            className="flex items-center gap-1.5 bg-red-600/90 hover:bg-red-500 text-white font-bold px-4 py-1.5 rounded-lg transition-all text-xs cursor-pointer shadow-lg shadow-red-600/10"
          >
            <X className="w-3.5 h-3.5" />
            <span>Sair do Jogo</span>
          </button>
        </div>
      </div>

      {/* Interactive Gameplay Container */}
      <div className="flex-1 flex overflow-hidden z-10 p-8 gap-6">
        
        {/* Left Action Menu and Tuning Side-Panel */}
        <div className="w-[380px] bg-black/75 border border-neutral-800/60 rounded-3xl p-6 flex flex-col gap-5 backdrop-blur-xl shrink-0 shadow-2xl">
          <div className="space-y-1">
            <span className="text-[9px] font-black tracking-widest text-green-400 uppercase">
              {game.genre}
            </span>
            <h1 className="text-xl font-black uppercase tracking-tight text-white">{game.title}</h1>
            <p className="text-[11px] text-neutral-400 leading-relaxed">
              {game.gameplayMockup.tagline}
            </p>
          </div>

          {/* 1. EXPORTAR JOGO BUTTON (GALLERY PICKER - USER INTENT) */}
          <div className="p-3.5 bg-neutral-900/80 border border-neutral-800 rounded-2xl flex flex-col gap-2.5">
            <div className="flex items-center gap-2 text-neutral-300">
              <FolderOpen className="w-4 h-4 text-green-400" />
              <span className="text-[11px] font-black uppercase tracking-wider">Simular Galeria</span>
            </div>
            
            <button
              onClick={triggerGallerySelect}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-green-600 to-emerald-500 hover:from-green-500 hover:to-emerald-400 text-white font-black text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 shadow-lg shadow-green-600/15 cursor-pointer"
            >
              <Zap className="w-4 h-4 animate-pulse" />
              <span>Exportar Jogo</span>
            </button>
            
            <p className="text-[9px] text-neutral-400 leading-normal">
              Selecione um vídeo gravado do seu celular para simular que você está jogando {game.title}!
            </p>

            {videoFileName && (
              <div className="flex items-center justify-between bg-neutral-950 p-2.5 rounded-lg border border-neutral-850 text-[10px] text-green-400 font-mono mt-1">
                <span className="truncate max-w-[180px] font-bold">✓ {videoFileName}</span>
                <button
                  onClick={resetGameplayVideo}
                  className="text-red-400 hover:text-red-300 font-extrabold uppercase text-[9px] hover:underline cursor-pointer"
                >
                  Remover
                </button>
              </div>
            )}
          </div>

          {/* Side Tabs navigation */}
          <div className="grid grid-cols-4 gap-1 bg-neutral-900/60 p-1 rounded-xl shrink-0 border border-neutral-850">
            {[
              { id: "race", label: "Ação" },
              { id: "garage", label: "Garagem" },
              { id: "stats", label: "Status" },
              { id: "config", label: "Vídeo" },
            ].map((t) => (
              <button
                key={t.id}
                onClick={() => {
                  playTick();
                  setActiveTab(t.id as any);
                }}
                className={`py-2 rounded-lg text-[10px] font-black uppercase transition-all ${
                  activeTab === t.id
                    ? "bg-green-600 text-white shadow"
                    : "text-neutral-400 hover:text-white"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          {/* Scrollable Panel Area */}
          <div className="flex-1 overflow-y-auto pr-1 space-y-4">
            
            {activeTab === "race" && (
              <div className="space-y-4 animate-fade-in text-left">
                <div className="bg-neutral-900/40 border border-neutral-800 p-4 rounded-2xl space-y-3">
                  <div className="flex items-center justify-between text-[10px] font-black text-neutral-400 uppercase tracking-wider">
                    <span>Telemetria do Motor</span>
                    <span className="text-green-500 font-mono animate-pulse">● ONLINE</span>
                  </div>

                  <div className="flex items-center gap-4 py-1">
                    <div className="w-14 h-14 rounded-full border-4 border-neutral-800 flex flex-col items-center justify-center relative bg-black">
                      <div className="text-xs font-black tracking-tighter text-white">
                        {speed}
                      </div>
                      <div className="text-[7px] text-neutral-500 font-bold uppercase">KM/H</div>
                    </div>
                    <div className="flex-1 space-y-1">
                      <div className="text-[11px] font-extrabold text-neutral-200 truncate">
                        {activeCar}
                      </div>
                      <div className="w-full h-1.5 bg-neutral-800 rounded-full overflow-hidden">
                        <div
                          style={{ width: `${(speed / 320) * 100}%` }}
                          className={`h-full rounded-full transition-all duration-100 ${
                            speed > 250 ? "bg-red-500 animate-pulse" : "bg-green-500"
                          }`}
                        />
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={toggleDriving}
                    className={`w-full py-3 rounded-xl font-black text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 cursor-pointer ${
                      isDriving
                        ? "bg-red-600/90 hover:bg-red-500 text-white"
                        : "bg-green-500 hover:bg-green-400 text-black shadow-lg shadow-green-500/15"
                    }`}
                  >
                    <Gauge className="w-4 h-4" />
                    <span>{isDriving ? "Frear / Parar" : "Acelerar no Máximo"}</span>
                  </button>
                </div>

                <div className="space-y-1.5">
                  <span className="text-[9px] text-neutral-500 font-black uppercase tracking-wider">
                    Destaques do Jogo
                  </span>
                  <div className="space-y-1.5">
                    {game.gameplayMockup.features.map((feat, idx) => (
                      <div
                        key={idx}
                        className="flex items-start gap-2 text-[11px] text-neutral-300 font-medium"
                      >
                        <ChevronRight className="w-3.5 h-3.5 text-green-500 shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === "garage" && (
              <div className="space-y-2.5 animate-fade-in text-left">
                <span className="text-[9px] text-neutral-500 font-black uppercase tracking-wider block">
                  Escolher Veículo para o Teste
                </span>
                {[
                  { name: "Chevrolet Corvette Stingray", speed: "310 km/h", power: "495 cv" },
                  { name: "Porsche 911 GT3 RS", speed: "312 km/h", power: "518 cv" },
                  { name: "Ferrari SF90 Stradale", speed: "340 km/h", power: "986 cv" },
                  { name: "Aston Martin Valkyrie", speed: "402 km/h", power: "1139 cv" },
                ].map((car) => (
                  <button
                    key={car.name}
                    onClick={() => {
                      playAccept();
                      setActiveCar(car.name);
                    }}
                    className={`w-full text-left p-3 rounded-xl border transition-all flex items-center justify-between cursor-pointer ${
                      activeCar === car.name
                        ? "bg-green-950/20 border-green-500 text-green-400"
                        : "bg-neutral-900/40 border-neutral-800 text-neutral-300 hover:border-neutral-700"
                    }`}
                  >
                    <div>
                      <div className="text-[11px] font-extrabold flex items-center gap-1.5">
                        <Car className="w-3.5 h-3.5" />
                        <span>{car.name}</span>
                      </div>
                      <div className="text-[9px] text-neutral-500 font-bold mt-0.5">
                        Potência: {car.power}
                      </div>
                    </div>
                    <span className="text-[10px] font-mono font-bold">{car.speed}</span>
                  </button>
                ))}
              </div>
            )}

            {activeTab === "stats" && (
              <div className="space-y-3.5 animate-fade-in text-left">
                <div className="bg-neutral-900/40 border border-neutral-800 p-4 rounded-xl space-y-3">
                  <span className="text-[9px] font-black text-neutral-500 uppercase tracking-wider block">
                    Seu Progresso no Simulador
                  </span>
                  <div className="grid grid-cols-2 gap-2.5 text-center">
                    <div className="bg-neutral-950 p-3 rounded-lg border border-neutral-800">
                      <div className="text-base font-black text-green-400">14 / 20</div>
                      <div className="text-[9px] text-neutral-500 font-bold uppercase">Corridas</div>
                    </div>
                    <div className="bg-neutral-950 p-3 rounded-lg border border-neutral-800">
                      <div className="text-base font-black text-green-400">82%</div>
                      <div className="text-[9px] text-neutral-500 font-bold uppercase">Campanha</div>
                    </div>
                  </div>
                </div>

                <div className="bg-neutral-900/40 border border-neutral-800 p-4 rounded-xl space-y-2">
                  <div className="flex items-center justify-between text-xs font-bold">
                    <span className="text-neutral-300 flex items-center gap-1.5">
                      <Award className="w-4 h-4 text-green-500 animate-pulse" />
                      Velocidade Extrema
                    </span>
                    <span className="text-green-500 font-mono">150 G</span>
                  </div>
                  <p className="text-[10px] text-neutral-500 leading-normal">
                    Desbloqueado ao atingir 320 KM/H com qualquer superesportivo no simulador.
                  </p>
                  {achievementUnlocked ? (
                    <div className="text-[9px] font-black text-green-400 uppercase flex items-center gap-1 mt-1">
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>Conquistado! (+150 Gamerscore)</span>
                    </div>
                  ) : (
                    <div className="text-[9px] font-black text-neutral-600 uppercase mt-1">
                      Ainda não desbloqueado
                    </div>
                  )}
                </div>
              </div>
            )}

            {activeTab === "config" && (
              <div className="space-y-4 animate-fade-in text-left">
                <span className="text-[9px] text-neutral-500 font-black uppercase tracking-wider block">
                  Configurações do Stream de Gameplay
                </span>

                {/* Real-time slider controls inside the tab */}
                <div className="space-y-3 bg-neutral-900/40 p-4 rounded-xl border border-neutral-800 text-xs">
                  
                  {/* Saturation */}
                  <div className="space-y-1">
                    <div className="flex justify-between font-bold text-neutral-300">
                      <span>Saturação</span>
                      <span className="text-green-400 font-mono">{saturation}%</span>
                    </div>
                    <input
                      type="range"
                      min="50"
                      max="200"
                      value={saturation}
                      onChange={(e) => setSaturation(parseInt(e.target.value))}
                      className="w-full accent-green-500 cursor-pointer h-1.5 bg-neutral-800 rounded-lg"
                    />
                  </div>

                  {/* Contrast */}
                  <div className="space-y-1">
                    <div className="flex justify-between font-bold text-neutral-300">
                      <span>Contraste</span>
                      <span className="text-green-400 font-mono">{contrast}%</span>
                    </div>
                    <input
                      type="range"
                      min="50"
                      max="150"
                      value={contrast}
                      onChange={(e) => setContrast(parseInt(e.target.value))}
                      className="w-full accent-green-500 cursor-pointer h-1.5 bg-neutral-800 rounded-lg"
                    />
                  </div>

                  {/* Brightness */}
                  <div className="space-y-1">
                    <div className="flex justify-between font-bold text-neutral-300">
                      <span>Brilho</span>
                      <span className="text-green-400 font-mono">{brightness}%</span>
                    </div>
                    <input
                      type="range"
                      min="50"
                      max="150"
                      value={brightness}
                      onChange={(e) => setBrightness(parseInt(e.target.value))}
                      className="w-full accent-green-500 cursor-pointer h-1.5 bg-neutral-800 rounded-lg"
                    />
                  </div>

                  <div className="h-px bg-neutral-800 my-1.5" />

                  {/* Resolution Buttons */}
                  <div className="space-y-1.5">
                    <span className="font-bold text-neutral-300 block">Resolução Simulada</span>
                    <div className="grid grid-cols-4 gap-1 bg-neutral-950 p-1 rounded-lg">
                      {["4K", "1080p", "720p", "480p"].map((res) => (
                        <button
                          key={res}
                          onClick={() => {
                            playTick();
                            setResolution(res);
                          }}
                          className={`py-1 text-[9px] font-black rounded ${
                            resolution === res ? "bg-green-600 text-white" : "text-neutral-400 hover:text-white"
                          }`}
                        >
                          {res}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* FPS Buttons */}
                  <div className="space-y-1.5">
                    <span className="font-bold text-neutral-300 block">Frames Por Segundo</span>
                    <div className="grid grid-cols-4 gap-1 bg-neutral-950 p-1 rounded-lg">
                      {[30, 60, 120, 144].map((f) => (
                        <button
                          key={f}
                          onClick={() => {
                            playTick();
                            setTargetFps(f);
                          }}
                          className={`py-1 text-[9px] font-black rounded ${
                            targetFps === f ? "bg-green-600 text-white" : "text-neutral-400 hover:text-white"
                          }`}
                        >
                          {f}Hz
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Aspect Ratio Buttons */}
                  <div className="space-y-1.5">
                    <span className="font-bold text-neutral-300 block">Proporção da Tela</span>
                    <div className="grid grid-cols-4 gap-1 bg-neutral-950 p-1 rounded-lg">
                      {["16:9", "21:9", "4:3", "1:1"].map((asp) => (
                        <button
                          key={asp}
                          onClick={() => {
                            playTick();
                            setAspectRatio(asp);
                          }}
                          className={`py-1 text-[9px] font-black rounded ${
                            aspectRatio === asp ? "bg-green-600 text-white" : "text-neutral-400 hover:text-white"
                          }`}
                        >
                          {asp}
                        </button>
                      ))}
                    </div>
                  </div>

                </div>
              </div>
            )}

          </div>
        </div>

        {/* Right Active Simulation Visualizer Panel */}
        <div className="flex-1 relative flex flex-col items-center justify-center bg-black/40 border border-neutral-800/40 rounded-3xl p-4 overflow-hidden shadow-inner">
          
          {videoUrl ? (
            /* ACTIVE USER VIDEO PLAYBACK AREA with Real-Time Filter Tuning */
            <div className={`relative flex items-center justify-center overflow-hidden bg-black rounded-2xl border border-neutral-800/80 shadow-2xl transition-all duration-300 ${getAspectRatioClass()}`}>
              <video
                src={videoUrl}
                autoPlay
                loop
                muted
                playsInline
                style={gameplayFilters}
                className="w-full h-full object-cover"
              />
              
              {/* Gameplay telemetry speed HUD overlay */}
              {isDriving && (
                <div className="absolute bottom-4 left-4 bg-black/75 backdrop-blur-md px-4 py-2 rounded-xl border border-neutral-700/40 text-left font-mono shadow-2xl">
                  <span className="text-[8px] font-bold text-green-400 uppercase tracking-widest block">Velocidade Atual</span>
                  <div className="text-xl font-black text-white flex items-baseline gap-1">
                    {speed} <span className="text-[10px] text-neutral-400">KM/H</span>
                  </div>
                </div>
              )}

              {/* Aspect Ratio Label Overlay */}
              <div className="absolute top-4 left-4 bg-black/85 px-3 py-1 rounded-md text-[9px] font-mono border border-neutral-800 font-bold uppercase text-neutral-400 tracking-wider">
                Proporção: {aspectRatio}
              </div>

              {/* Live technical info strip */}
              <div className="absolute top-4 right-4 bg-black/85 border border-neutral-800 px-3 py-1 rounded-md text-[9px] font-mono font-bold text-green-400 flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                <span>{targetFps} FPS</span>
                <span>|</span>
                <span>{resolution}</span>
              </div>
            </div>
          ) : (
            /* FALLBACK / PROMPT AREA IF NO VIDEO HAS BEEN LOADED */
            <div className="flex flex-col items-center justify-center h-full w-full">
              {isDriving ? (
                <div className="text-center space-y-4 animate-pulse p-6">
                  <div className="text-6xl font-black text-white font-mono tracking-tighter">
                    {speed} <span className="text-xl text-neutral-400">KM/H</span>
                  </div>
                  <div className="text-xs font-black uppercase text-green-400 tracking-widest bg-black/80 border border-green-500/20 px-6 py-3 rounded-full backdrop-blur-md shadow-2xl inline-block">
                    Dirigindo {activeCar}...
                  </div>
                  <p className="text-xs text-neutral-400 max-w-sm mx-auto leading-relaxed">
                    Você pode simular que está jogando {game.title} carregando seu próprio vídeo! Clique em <strong>"Exportar Jogo"</strong> no painel esquerdo para selecionar um vídeo de sua galeria.
                  </p>
                </div>
              ) : (
                <div className="bg-neutral-900/50 border border-neutral-800/80 p-8 rounded-3xl text-center max-w-sm backdrop-blur-md flex flex-col items-center shadow-2xl animate-zoom-in">
                  <Play className="w-12 h-12 text-green-500 animate-bounce mb-3" />
                  <h3 className="text-sm font-black uppercase tracking-wide text-neutral-200">
                    Nenhum Vídeo Carregado
                  </h3>
                  <p className="text-xs text-neutral-400 leading-relaxed mt-2.5 mb-5">
                    Para jogar como se estivesse no seu celular, use o botão <strong>"Exportar Jogo"</strong> para carregar um vídeo de sua galeria!
                  </p>
                  <button
                    onClick={triggerGallerySelect}
                    className="py-2.5 px-5 bg-green-600 hover:bg-green-500 text-white font-extrabold text-xs rounded-lg transition-all flex items-center gap-2 shadow-lg shadow-green-600/10 cursor-pointer"
                  >
                    <FolderOpen className="w-3.5 h-3.5" />
                    <span>Selecionar Vídeo</span>
                  </button>
                </div>
              )}
            </div>
          )}

          {/* REAL-TIME DYNAMIC FLOATING CONFIGURATION PANEL (Tuning Over Gameplay) */}
          {showFloatingConfig && (
            <div className="absolute bottom-4 right-4 bg-black/90 border border-neutral-800 p-4 rounded-2xl w-72 backdrop-blur-md shadow-2xl text-left z-20 space-y-3">
              <div className="flex items-center justify-between border-b border-neutral-800 pb-1.5">
                <span className="text-[10px] font-black text-neutral-300 uppercase tracking-widest flex items-center gap-1.5">
                  <SlidersHorizontal className="w-3.5 h-3.5 text-green-400" />
                  <span>Configuração em Tempo Real</span>
                </span>
                <button
                  onClick={() => setShowFloatingConfig(false)}
                  className="text-neutral-500 hover:text-white transition-colors"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Sliders for fast adjusting directly on the gameplay */}
              <div className="space-y-2 text-[10px]">
                
                {/* Saturação */}
                <div className="space-y-0.5">
                  <div className="flex justify-between font-bold text-neutral-400">
                    <span>Saturação</span>
                    <span className="text-green-400 font-mono">{saturation}%</span>
                  </div>
                  <input
                    type="range"
                    min="50"
                    max="200"
                    value={saturation}
                    onChange={(e) => setSaturation(parseInt(e.target.value))}
                    className="w-full accent-green-500 cursor-pointer h-1"
                  />
                </div>

                {/* Contraste */}
                <div className="space-y-0.5">
                  <div className="flex justify-between font-bold text-neutral-400">
                    <span>Contraste</span>
                    <span className="text-green-400 font-mono">{contrast}%</span>
                  </div>
                  <input
                    type="range"
                    min="50"
                    max="150"
                    value={contrast}
                    onChange={(e) => setContrast(parseInt(e.target.value))}
                    className="w-full accent-green-500 cursor-pointer h-1"
                  />
                </div>

                {/* Brilho */}
                <div className="space-y-0.5">
                  <div className="flex justify-between font-bold text-neutral-400">
                    <span>Brilho</span>
                    <span className="text-green-400 font-mono">{brightness}%</span>
                  </div>
                  <input
                    type="range"
                    min="50"
                    max="150"
                    value={brightness}
                    onChange={(e) => setBrightness(parseInt(e.target.value))}
                    className="w-full accent-green-500 cursor-pointer h-1"
                  />
                </div>

              </div>

              {/* Presets/Status in the floating panel */}
              <div className="flex justify-between text-[9px] text-neutral-500 font-mono pt-1.5 border-t border-neutral-800">
                <span>Res: <span className="text-neutral-300 font-bold">{resolution}</span></span>
                <span>FPS: <span className="text-neutral-300 font-bold">{targetFps}Hz</span></span>
                <span>Proporção: <span className="text-neutral-300 font-bold">{aspectRatio}</span></span>
              </div>
            </div>
          )}

          {/* If floating config is minimized, show a toggle button to bring it back */}
          {!showFloatingConfig && (
            <button
              onClick={() => {
                playAccept();
                setShowFloatingConfig(true);
              }}
              className="absolute bottom-4 right-4 bg-black/90 hover:bg-neutral-900 text-white border border-neutral-800 px-3.5 py-2 rounded-xl text-[10px] font-black uppercase tracking-wider flex items-center gap-1.5 backdrop-blur-md z-20 cursor-pointer transition-all shadow-xl"
            >
              <Sliders className="w-3.5 h-3.5 text-green-500" />
              <span>Painel de Ajustes</span>
            </button>
          )}

          {/* Special Achievement unlocked overlay banner */}
          {achievementUnlocked && (
            <div className="absolute top-6 left-1/2 -translate-x-1/2 bg-neutral-900 border-2 border-green-500/50 py-3.5 px-6 rounded-2xl flex items-center gap-3.5 shadow-2xl animate-bounce z-30">
              <div className="w-10 h-10 rounded-full bg-green-500 flex items-center justify-center text-black font-extrabold text-sm">
                G
              </div>
              <div>
                <div className="text-[10px] text-green-400 font-black uppercase tracking-wider">
                  Conquista Desbloqueada!
                </div>
                <div className="text-xs font-bold text-neutral-200">Velocidade Extrema (150G)</div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Footer controls HUD */}
      <div className="h-12 bg-[#08090b] px-8 border-t border-neutral-800/60 flex items-center justify-between text-xs text-neutral-500 font-medium shrink-0">
        <div className="flex gap-6 items-center">
          <span>🎮 Controle: Use os analógicos ou clique nos botões virtuais</span>
          {videoUrl && (
            <span className="text-green-500 font-bold">• Vídeo da galeria em reprodução</span>
          )}
        </div>
        <div className="text-neutral-600">
          Versão {game.releaseYear} • Engine de Simulação Xbox v5.0 • Aspect Ratio de Vídeo Ativo
        </div>
      </div>
    </div>
  );
};
