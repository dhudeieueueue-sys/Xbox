import React, { useState, useEffect } from "react";
import { Game, AppCardSize, AppSizesMap } from "../types";
import { xboxSound } from "../sound";
import {
  ArrowLeft,
  Gamepad2,
  Download,
  Trash2,
  ArrowUpCircle,
  Database,
  Globe,
  Sliders,
  Move,
  RotateCcw,
  Maximize2,
  ChevronLeft,
  ChevronRight,
  Sparkles
} from "lucide-react";

interface MyGamesScreenProps {
  games: Game[];
  onInstallGame: (id: string) => void;
  onUninstallGame: (id: string) => void;
  onLaunchGame: (game: Game) => void;
  onClose: () => void;
  storageLimitGB: number;
  appSizes: AppSizesMap;
  onSetAppSize: (id: string, size: AppCardSize) => void;
  appOrder: string[];
  onMoveApp: (id: string, direction: "left" | "right") => void;
  onResetCustomizations: () => void;
}

export const MyGamesScreen: React.FC<MyGamesScreenProps> = ({
  games,
  onInstallGame,
  onUninstallGame,
  onLaunchGame,
  onClose,
  storageLimitGB,
  appSizes,
  onSetAppSize,
  appOrder,
  onMoveApp,
  onResetCustomizations,
}) => {
  const [filter, setFilter] = useState<"all" | "games" | "apps" | "installed" | "ready">("all");
  const [selectedGame, setSelectedGame] = useState<Game | null>(null);
  const [downloadingId, setDownloadingId] = useState<string | null>(null);
  const [downloadProgress, setDownloadProgress] = useState(0);

  // Customization Modes State
  const [isResizeModeActive, setIsResizeModeActive] = useState(false);
  const [isReorderModeActive, setIsReorderModeActive] = useState(false);

  const playTick = () => xboxSound.playTick();
  const playAccept = () => xboxSound.playAccept();
  const playCancel = () => {
    xboxSound.playCancel();
    onClose();
  };

  // Sort games based on custom appOrder
  const orderedGames = [...games].sort((a, b) => {
    const idxA = appOrder.indexOf(a.id);
    const idxB = appOrder.indexOf(b.id);
    if (idxA === -1 && idxB === -1) return 0;
    if (idxA === -1) return 1;
    if (idxB === -1) return -1;
    return idxA - idxB;
  });

  const filteredGames = orderedGames.filter((g) => {
    if (filter === "games") return g.type !== "app";
    if (filter === "apps") return g.type === "app";
    if (filter === "installed") return g.installed;
    if (filter === "ready") return !g.installed;
    return true;
  });

  // Calculate used space
  const usedSpace = games
    .filter((g) => g.installed)
    .reduce((acc, curr) => acc + curr.sizeGB, 0);

  // Set initial selected game
  useEffect(() => {
    if (filteredGames.length > 0 && !selectedGame) {
      setSelectedGame(filteredGames[0]);
    }
  }, [filteredGames, selectedGame]);

  const handleSelectGame = (game: Game) => {
    playTick();
    setSelectedGame(game);
  };

  // Simulate game installation download progress
  const startInstallation = (game: Game) => {
    if (downloadingId) return;
    playAccept();
    setDownloadingId(game.id);
    setDownloadProgress(0);
  };

  useEffect(() => {
    let interval: any;
    if (downloadingId) {
      interval = setInterval(() => {
        setDownloadProgress((prev) => {
          if (prev >= 100) {
            clearInterval(interval);
            onInstallGame(downloadingId);
            setDownloadingId(null);
            const updated = games.find((g) => g.id === downloadingId);
            if (updated) {
              setSelectedGame({ ...updated, installed: true });
            }
            xboxSound.playAccept();
            return 0;
          }
          return prev + 8;
        });
      }, 150);
    }
    return () => clearInterval(interval);
  }, [downloadingId, games, onInstallGame]);

  return (
    <div className="w-full h-full bg-[#0d0d11] text-white flex flex-col font-sans select-none animate-fade-in relative overflow-hidden">
      {/* Header Panel */}
      <div className="h-24 px-12 border-b border-neutral-800/40 bg-[#101015] flex items-center justify-between z-10 shrink-0">
        <div className="flex items-center gap-6">
          <button
            onClick={playCancel}
            className="w-10 h-10 rounded-full hover:bg-neutral-800 flex items-center justify-center border border-neutral-800 transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-5 h-5 text-neutral-300" />
          </button>
          <div>
            <h1 className="text-2xl font-black tracking-wider uppercase text-neutral-100 flex items-center gap-2">
              <Gamepad2 className="w-6 h-6 text-green-500" />
              Meus Jogos & Apps
            </h1>
            <p className="text-xs text-neutral-500">
              Gerencie seus jogos, aplicativos e ajuste o tamanho/posição individual dos itens
            </p>
          </div>
        </div>

        {/* Action Toolbar for Resizing & Reordering */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => {
              playTick();
              setIsResizeModeActive(!isResizeModeActive);
              if (isReorderModeActive) setIsReorderModeActive(false);
            }}
            className={`px-4 py-2 rounded-xl text-xs font-black border transition-all flex items-center gap-2 cursor-pointer ${
              isResizeModeActive
                ? "bg-green-600 border-green-400 text-white shadow-[0_0_15px_rgba(34,197,94,0.4)]"
                : "bg-neutral-900 border-neutral-800 text-neutral-300 hover:text-white"
            }`}
          >
            <Maximize2 className="w-4 h-4" />
            <span>Mudar Tamanho Apps</span>
          </button>

          <button
            onClick={() => {
              playTick();
              setIsReorderModeActive(!isReorderModeActive);
              if (isResizeModeActive) setIsResizeModeActive(false);
            }}
            className={`px-4 py-2 rounded-xl text-xs font-black border transition-all flex items-center gap-2 cursor-pointer ${
              isReorderModeActive
                ? "bg-blue-600 border-blue-400 text-white shadow-[0_0_15px_rgba(59,130,246,0.4)]"
                : "bg-neutral-900 border-neutral-800 text-neutral-300 hover:text-white"
            }`}
          >
            <Move className="w-4 h-4" />
            <span>Mudar Posição Apps</span>
          </button>

          <button
            onClick={onResetCustomizations}
            className="p-2.5 rounded-xl bg-neutral-900 hover:bg-neutral-800 text-neutral-400 hover:text-white border border-neutral-800 transition-colors cursor-pointer"
            title="Resetar Tamanhos e Posições"
          >
            <RotateCcw className="w-4 h-4" />
          </button>

          {/* Mini storage gauge */}
          <div className="flex items-center gap-4 bg-neutral-900/60 border border-neutral-800/60 px-4 py-2 rounded-xl text-xs ml-3">
            <Database className="w-4 h-4 text-green-500" />
            <div className="text-left">
              <div className="font-bold text-neutral-300">
                {usedSpace.toFixed(1)} GB / {storageLimitGB} GB
              </div>
              <div className="w-24 h-1.5 bg-neutral-800 rounded-full mt-1 overflow-hidden">
                <div
                  style={{ width: `${(usedSpace / storageLimitGB) * 100}%` }}
                  className="h-full bg-green-500 rounded-full transition-all duration-300"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="flex-1 flex overflow-hidden">
        {/* Sub-Filters Left Pane */}
        <div className="w-64 border-r border-neutral-800/30 bg-[#0a0a0d] p-6 flex flex-col gap-1.5 shrink-0">
          <div className="text-[10px] font-bold text-neutral-600 uppercase tracking-widest px-3 mb-2">
            Categorias
          </div>
          {[
            { key: "all", label: "Todos os Itens", icon: "📑", count: games.length },
            { key: "games", label: "Jogos", icon: "🎮", count: games.filter((g) => g.type !== "app").length },
            { key: "apps", label: "Aplicativos", icon: "🌐", count: games.filter((g) => g.type === "app").length },
            { key: "installed", label: "Instalados", icon: "💾", count: games.filter((g) => g.installed).length },
            { key: "ready", label: "Prontos p/ Instalar", icon: "☁", count: games.filter((g) => !g.installed).length },
          ].map((item) => (
            <button
              key={item.key}
              onClick={() => {
                playTick();
                setFilter(item.key as any);
                setSelectedGame(null);
              }}
              className={`w-full text-left py-3 px-4 rounded-xl text-xs font-bold transition-all flex items-center justify-between cursor-pointer ${
                filter === item.key
                  ? "bg-neutral-800 text-white shadow-md border border-neutral-700/50"
                  : "text-neutral-400 hover:text-white hover:bg-neutral-900/40"
              }`}
            >
              <span className="flex items-center gap-2">
                <span>{item.icon}</span>
                <span>{item.label}</span>
              </span>
              <span className="bg-neutral-950/80 text-[10px] py-0.5 px-2 rounded-full font-semibold border border-neutral-800">
                {item.count}
              </span>
            </button>
          ))}
        </div>

        {/* Catalog Grid Area */}
        <div className="flex-1 p-8 overflow-y-auto bg-[#0c0c0f]">
          {filteredGames.length === 0 ? (
            <div className="w-full h-full flex flex-col items-center justify-center text-center py-20 text-neutral-500">
              <Gamepad2 className="w-12 h-12 mb-3 text-neutral-700" />
              <p className="text-sm font-semibold">Nenhum item encontrado nesta categoria.</p>
            </div>
          ) : (
            <div className="grid grid-cols-4 gap-5 pb-12 items-start">
              {filteredGames.map((game) => {
                const isSelected = selectedGame?.id === game.id;
                const isDownloading = downloadingId === game.id;
                const size = appSizes[game.id] || "normal";

                // Size modifier class
                let sizeClass = "col-span-1 aspect-[2/3]";
                if (size === "wide") sizeClass = "col-span-2 aspect-[16/9]";
                if (size === "large") sizeClass = "col-span-1 aspect-[2/3.4] scale-105 z-10";
                if (size === "compact") sizeClass = "col-span-1 aspect-[2/2.5] scale-95";

                return (
                  <div key={game.id} className={`relative group ${sizeClass} transition-all duration-300`}>
                    <button
                      onClick={() => handleSelectGame(game)}
                      className={`w-full h-full relative rounded-2xl overflow-hidden border-3 text-left transition-all ${
                        isSelected
                          ? "border-green-500 scale-102 shadow-[0_0_20px_rgba(34,197,94,0.2)]"
                          : "border-transparent hover:border-neutral-800 hover:scale-101"
                      }`}
                    >
                      {/* Cover image */}
                      <img
                        src={size === "wide" ? (game.backdropUrl || game.coverUrl) : game.coverUrl}
                        alt={game.title}
                        className="absolute inset-0 w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />

                      {/* Browser center icon overlay requested by user */}
                      {game.id === "ms_edge_browser" && (
                        <div className="absolute inset-0 bg-gradient-to-b from-blue-900/30 to-blue-950/70 flex items-center justify-center z-[2]">
                          <div className="w-14 h-14 rounded-2xl bg-[#0078D4] border border-blue-300/50 flex items-center justify-center shadow-[0_10px_25px_rgba(0,120,212,0.6)] group-hover:scale-110 transition-transform duration-300">
                            <Globe className="w-8 h-8 text-white stroke-[2.5]" />
                          </div>
                        </div>
                      )}

                      {/* App Category Badge */}
                      <div className="absolute top-2.5 left-2.5 z-10">
                        {game.type === "app" ? (
                          <span className="bg-blue-600/90 text-white font-black text-[9px] px-2 py-0.5 rounded-full border border-blue-400/50 shadow-md flex items-center gap-1">
                            <Globe className="w-3 h-3" /> APP
                          </span>
                        ) : (
                          <span className="bg-black/60 backdrop-blur-sm text-neutral-300 font-extrabold text-[9px] px-2 py-0.5 rounded-full border border-white/10">
                            JOGO
                          </span>
                        )}
                      </div>

                      {/* BottomScrim */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-transparent to-transparent flex flex-col justify-end p-4">
                        <h3 className="font-black text-xs text-white leading-tight mb-1 truncate">
                          {game.title}
                        </h3>
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] text-neutral-400 uppercase font-bold">
                            {game.sizeGB} GB
                          </span>
                          {game.installed ? (
                            <span className="text-[9px] text-green-400 font-bold bg-green-950/70 border border-green-500/30 px-1.5 py-0.5 rounded">
                              Instalado
                            </span>
                          ) : (
                            <span className="text-[9px] text-orange-400 font-bold bg-orange-950/40 border border-orange-500/20 px-1.5 py-0.5 rounded">
                              Nuvem
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Download Progress Overlay */}
                      {isDownloading && (
                        <div className="absolute inset-0 bg-black/85 flex flex-col items-center justify-center p-4 z-20">
                          <Download className="w-8 h-8 text-green-500 animate-bounce mb-2" />
                          <span className="text-[11px] font-bold text-neutral-300">Baixando...</span>
                          <div className="w-full h-1.5 bg-neutral-800 rounded-full overflow-hidden mt-2">
                            <div
                              style={{ width: `${downloadProgress}%` }}
                              className="h-full bg-green-500 rounded-full transition-all duration-150"
                            />
                          </div>
                          <span className="text-[10px] font-bold mt-1 text-green-400">
                            {downloadProgress}%
                          </span>
                        </div>
                      )}
                    </button>

                    {/* OVERLAY CONTROLS FOR INDIVIDUAL RESIZING */}
                    {isResizeModeActive && (
                      <div className="absolute inset-x-0 top-0 bg-black/90 border border-green-500/80 p-2 rounded-t-2xl z-30 flex items-center justify-center gap-1 text-[9px] font-black backdrop-blur-md">
                        <button
                          onClick={() => onSetAppSize(game.id, "compact")}
                          className={`px-1.5 py-0.5 rounded ${size === "compact" ? "bg-green-600 text-white" : "bg-neutral-800 text-neutral-400"}`}
                        >
                          Compacto
                        </button>
                        <button
                          onClick={() => onSetAppSize(game.id, "normal")}
                          className={`px-1.5 py-0.5 rounded ${size === "normal" ? "bg-green-600 text-white" : "bg-neutral-800 text-neutral-400"}`}
                        >
                          Normal
                        </button>
                        <button
                          onClick={() => onSetAppSize(game.id, "large")}
                          className={`px-1.5 py-0.5 rounded ${size === "large" ? "bg-green-600 text-white" : "bg-neutral-800 text-neutral-400"}`}
                        >
                          Grande
                        </button>
                        <button
                          onClick={() => onSetAppSize(game.id, "wide")}
                          className={`px-1.5 py-0.5 rounded ${size === "wide" ? "bg-green-600 text-white" : "bg-neutral-800 text-neutral-400"}`}
                        >
                          Banner 2x
                        </button>
                      </div>
                    )}

                    {/* OVERLAY CONTROLS FOR INDIVIDUAL REORDERING */}
                    {isReorderModeActive && (
                      <div className="absolute inset-x-0 bottom-0 bg-black/90 border border-blue-500/80 p-2 rounded-b-2xl z-30 flex items-center justify-between text-xs font-black backdrop-blur-md">
                        <button
                          onClick={() => onMoveApp(game.id, "left")}
                          className="p-1 rounded bg-blue-600 hover:bg-blue-500 text-white flex items-center gap-0.5 cursor-pointer"
                          title="Mover para Esquerda"
                        >
                          <ChevronLeft className="w-4 h-4" /> Mover
                        </button>
                        <span className="text-[10px] text-blue-300">Posição</span>
                        <button
                          onClick={() => onMoveApp(game.id, "right")}
                          className="p-1 rounded bg-blue-600 hover:bg-blue-500 text-white flex items-center gap-0.5 cursor-pointer"
                          title="Mover para Direita"
                        >
                          Mover <ChevronRight className="w-4 h-4" />
                        </button>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Selected Game Side Detail Panel */}
        {selectedGame && (
          <div className="w-[420px] border-l border-neutral-800/40 bg-[#0e0e13] p-7 flex flex-col gap-5 overflow-y-auto shrink-0">
            <div className="relative h-44 rounded-xl overflow-hidden border border-neutral-800 shadow-inner shrink-0">
              <img
                src={selectedGame.backdropUrl || selectedGame.coverUrl}
                alt={selectedGame.title}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0e0e13] via-transparent to-transparent" />
            </div>

            <div className="space-y-1">
              <div className="flex items-center gap-2">
                {selectedGame.type === "app" ? (
                  <span className="text-[9px] bg-blue-600 font-black text-white px-2 py-0.5 rounded">
                    APLICATIVO WEB
                  </span>
                ) : (
                  <span className="text-[9px] bg-green-700 font-black text-white px-2 py-0.5 rounded">
                    JOGO XBOX
                  </span>
                )}
              </div>
              <h2 className="text-xl font-black tracking-wide text-neutral-100 uppercase mt-1">
                {selectedGame.title}
              </h2>
              <div className="flex gap-2 text-[10px] font-bold text-neutral-400 uppercase">
                <span>{selectedGame.genre}</span>
                <span>•</span>
                <span>{selectedGame.developer}</span>
              </div>
            </div>

            <p className="text-xs text-neutral-400 leading-relaxed">
              {selectedGame.description}
            </p>

            <div className="grid grid-cols-2 gap-3 text-xs bg-neutral-900/40 p-3.5 rounded-xl border border-neutral-800/30">
              <div className="space-y-0.5">
                <span className="text-[9px] text-neutral-500 uppercase font-bold block">Tamanho</span>
                <span className="font-bold text-neutral-300">{selectedGame.sizeGB} GB</span>
              </div>
              <div className="space-y-0.5">
                <span className="text-[9px] text-neutral-500 uppercase font-bold block">Classificação</span>
                <span className="font-bold text-neutral-300 truncate block">
                  {selectedGame.rating}
                </span>
              </div>
            </div>

            <div className="mt-auto pt-4 border-t border-neutral-800/40 space-y-2.5">
              {selectedGame.installed ? (
                <>
                  <button
                    onClick={() => {
                      playAccept();
                      onLaunchGame(selectedGame);
                    }}
                    className="w-full py-3.5 bg-green-600 hover:bg-green-500 text-white font-extrabold text-sm rounded-xl transition-all shadow-lg shadow-green-600/20 flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <ArrowUpCircle className="w-5 h-5" />
                    <span>Abrir {selectedGame.type === "app" ? "Aplicativo" : "Jogo"}</span>
                  </button>
                  <button
                    disabled={downloadingId !== null}
                    onClick={() => {
                      playCancel();
                      onUninstallGame(selectedGame.id);
                      setSelectedGame({ ...selectedGame, installed: false });
                    }}
                    className="w-full py-2.5 bg-neutral-900 hover:bg-red-950 hover:text-red-400 text-neutral-400 font-bold text-xs rounded-xl border border-neutral-800 hover:border-red-500/20 transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                    <span>Remover da Memória</span>
                  </button>
                </>
              ) : (
                <button
                  disabled={downloadingId !== null}
                  onClick={() => startInstallation(selectedGame)}
                  className={`w-full py-3.5 font-extrabold text-sm rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer ${
                    downloadingId
                      ? "bg-neutral-800 text-neutral-500 cursor-not-allowed"
                      : "bg-neutral-100 hover:bg-white text-black shadow-lg shadow-white/5"
                  }`}
                >
                  <Download className="w-5 h-5" />
                  <span>{downloadingId ? "Baixando..." : "Instalar Grátis"}</span>
                </button>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Footer controls guide */}
      <div className="h-10 bg-neutral-950 px-12 border-t border-neutral-800/30 flex items-center justify-between text-xs text-neutral-500 font-semibold shrink-0">
        <div className="flex gap-6">
          <span>🎮 Selecione qualquer aplicativo para gerenciar ou mudar seu tamanho/posição</span>
        </div>
        <div>
          <button
            onClick={playCancel}
            className="px-3 py-1 bg-neutral-900 hover:bg-neutral-800 text-neutral-300 rounded text-[11px] font-bold border border-neutral-800 cursor-pointer"
          >
            Voltar ao Início
          </button>
        </div>
      </div>
    </div>
  );
};
