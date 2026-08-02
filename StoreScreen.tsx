import React, { useState, useEffect } from "react";
import { Game } from "../types";
import { xboxSound } from "../sound";
import {
  ArrowLeft,
  ShoppingBag,
  CreditCard,
  Sparkles,
  Check,
  Download,
  Search,
  Zap,
  HardDrive,
  Gamepad2,
  CheckCircle2,
  Filter,
  Globe
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface StoreScreenProps {
  games: Game[];
  onPurchaseGame: (id: string) => void;
  onClose: () => void;
}

export const StoreScreen: React.FC<StoreScreenProps> = ({
  games,
  onPurchaseGame,
  onClose,
}) => {
  const [selectedGame, setSelectedGame] = useState<Game | null>(games[0] || null);
  const [userBalance, setUserBalance] = useState(250.00);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<string>("Todos");

  // Download Progress Modal State
  const [downloadingGame, setDownloadingGame] = useState<Game | null>(null);
  const [downloadProgress, setDownloadProgress] = useState<number>(0);
  const [downloadSpeed, setDownloadSpeed] = useState<number>(340);
  const [isDownloadComplete, setIsDownloadComplete] = useState<boolean>(false);

  const playTick = () => xboxSound.playTick();
  const playAccept = () => xboxSound.playAccept();
  const playCancel = () => {
    xboxSound.playCancel();
    onClose();
  };

  const categories = [
    "Todos",
    "Lançamentos",
    "Ação & Tiro",
    "RPG & Aventura",
    "Corrida & Esportes",
    "Luta",
    "Apps & Mídia"
  ];

  const filteredGames = games.filter((game) => {
    const matchesSearch = game.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      game.genre.toLowerCase().includes(searchQuery.toLowerCase()) ||
      game.developer.toLowerCase().includes(searchQuery.toLowerCase());

    if (!matchesSearch) return false;

    if (activeCategory === "Todos") return true;
    if (activeCategory === "Lançamentos") return game.releaseYear >= 2023;
    if (activeCategory === "Ação & Tiro") return game.genre.includes("Action") || game.genre.includes("Shooter") || game.genre.includes("Ação");
    if (activeCategory === "RPG & Aventura") return game.genre.includes("RPG") || game.genre.includes("Adventure") || game.genre.includes("Aventura");
    if (activeCategory === "Corrida & Esportes") return game.genre.includes("Racing") || game.genre.includes("Esportes") || game.genre.includes("Futebol");
    if (activeCategory === "Luta") return game.genre.includes("Luta") || game.genre.includes("Souls-like");
    if (activeCategory === "Apps & Mídia") return game.type === "app" || game.genre.includes("App");

    return true;
  });

  const startDownload = (game: Game) => {
    playAccept();
    setDownloadingGame(game);
    setDownloadProgress(0);
    setIsDownloadComplete(false);

    let current = 0;
    const interval = setInterval(() => {
      current += Math.floor(Math.random() * 12) + 8;
      // Randomize speed between 310 MB/s and 420 MB/s for Velocity Architecture effect
      setDownloadSpeed(310 + Math.floor(Math.random() * 110));

      if (current >= 100) {
        current = 100;
        setDownloadProgress(100);
        setIsDownloadComplete(true);
        clearInterval(interval);
        xboxSound.playAccept();

        // Register game installation
        onPurchaseGame(game.id);

        setTimeout(() => {
          setDownloadingGame(null);
          setSelectedGame({ ...game, installed: true });
        }, 1800);
      } else {
        setDownloadProgress(current);
      }
    }, 250);
  };

  const handleBuy = (game: Game) => {
    if (game.installed) return;
    if (userBalance < 59.90) {
      alert("Saldo insuficiente! Adicione saldo nas configurações do seu perfil.");
      return;
    }

    setUserBalance((prev) => prev - 59.90);
    startDownload(game);
  };

  return (
    <div className="w-full h-full bg-[#0a0710] text-white flex flex-col font-sans select-none animate-fade-in relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-0 right-0 w-[700px] h-[500px] bg-green-600/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[400px] bg-purple-600/10 rounded-full blur-[140px] pointer-events-none" />

      {/* Header Bar */}
      <div className="h-24 px-10 border-b border-neutral-850 bg-black/60 flex items-center justify-between backdrop-blur-md z-10 shrink-0">
        <div className="flex items-center gap-6">
          <button
            onClick={playCancel}
            className="w-10 h-10 rounded-full hover:bg-neutral-800 flex items-center justify-center border border-neutral-800 transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-5 h-5 text-neutral-300" />
          </button>
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-green-600 to-emerald-400 flex items-center justify-center shadow-lg shadow-green-600/20">
              <ShoppingBag className="w-6 h-6 text-black stroke-[2.5]" />
            </div>
            <div>
              <h1 className="text-2xl font-black tracking-wider uppercase text-white flex items-center gap-2">
                Xbox Store
                <span className="text-[10px] font-extrabold bg-green-500/20 text-green-400 border border-green-500/30 px-2 py-0.5 rounded-full uppercase tracking-widest">
                  Series X
                </span>
              </h1>
              <p className="text-xs text-neutral-400">Instale jogos e aplicativos direto no seu console</p>
            </div>
          </div>
        </div>

        {/* Search Input & Digital Balance */}
        <div className="flex items-center gap-4">
          <div className="relative w-72">
            <Search className="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Buscar jogos, apps..."
              className="w-full bg-neutral-900/90 border border-neutral-750 focus:border-green-500 rounded-xl pl-10 pr-4 py-2 text-xs text-white placeholder-neutral-500 focus:outline-none transition-colors"
            />
          </div>

          <div className="flex items-center gap-3 bg-neutral-900/90 border border-neutral-800 px-4 py-2 rounded-xl text-xs backdrop-blur-sm">
            <CreditCard className="w-4 h-4 text-green-400" />
            <div className="text-left">
              <div className="text-[9px] text-neutral-400 font-bold uppercase tracking-wider">
                Saldo Digital
              </div>
              <div className="text-sm font-black text-green-400">R$ {userBalance.toFixed(2)}</div>
            </div>
          </div>
        </div>
      </div>

      {/* Category Pills Bar */}
      <div className="px-10 py-3.5 bg-black/40 border-b border-neutral-900 flex items-center gap-2 overflow-x-auto z-10 shrink-0">
        <Filter className="w-4 h-4 text-neutral-500 mr-2 shrink-0" />
        {categories.map((cat) => {
          const isActive = activeCategory === cat;
          return (
            <button
              key={cat}
              onClick={() => {
                playTick();
                setActiveCategory(cat);
              }}
              className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
                isActive
                  ? "bg-green-600 text-white shadow-lg shadow-green-600/30 scale-105"
                  : "bg-neutral-900 hover:bg-neutral-800 text-neutral-400 border border-neutral-800"
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex overflow-hidden z-10">
        {/* Games Showcase List */}
        <div className="flex-1 p-8 overflow-y-auto">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xs font-black text-neutral-400 uppercase tracking-widest flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-green-400" />
              <span>Catálogo Disponível ({filteredGames.length})</span>
            </h2>
          </div>

          {filteredGames.length === 0 ? (
            <div className="h-64 flex flex-col items-center justify-center text-neutral-500 gap-3">
              <Gamepad2 className="w-12 h-12 stroke-[1.5]" />
              <p className="text-sm font-semibold">Nenhum jogo encontrado para "{searchQuery}"</p>
            </div>
          ) : (
            <div className="grid grid-cols-3 gap-5">
              {filteredGames.map((game) => {
                const isSelected = selectedGame?.id === game.id;
                return (
                  <button
                    key={game.id}
                    onClick={() => {
                      playTick();
                      setSelectedGame(game);
                    }}
                    className={`group relative h-48 rounded-2xl overflow-hidden border-2 text-left transition-all ${
                      isSelected
                        ? "border-green-500 scale-[1.02] shadow-[0_0_25px_rgba(34,197,94,0.3)]"
                        : "border-neutral-850 hover:border-neutral-750 hover:scale-[1.01]"
                    }`}
                  >
                    <img
                      src={game.backdropUrl || game.coverUrl}
                      alt={game.title}
                      className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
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
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent flex flex-col justify-end p-4">
                      <span className="text-[10px] font-bold text-green-400 uppercase tracking-wide">
                        {game.genre}
                      </span>
                      <h3 className="text-sm font-black text-white truncate leading-tight mt-0.5">
                        {game.title}
                      </h3>
                      <div className="flex items-center justify-between mt-2">
                        <span className="text-xs font-extrabold text-white">{game.sizeGB} GB</span>
                        {game.installed ? (
                          <span className="text-[10px] font-bold bg-green-500/20 text-green-400 border border-green-500/30 px-2 py-0.5 rounded-full flex items-center gap-1">
                            <Check className="w-3 h-3" /> Instalar
                          </span>
                        ) : (
                          <span className="text-[10px] font-bold bg-purple-500/20 text-purple-300 border border-purple-500/30 px-2 py-0.5 rounded-full flex items-center gap-1">
                            <Download className="w-3 h-3" /> Baixar
                          </span>
                        )}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Selected Game Preview & Install Panel */}
        {selectedGame && (
          <div className="w-[420px] border-l border-neutral-850 bg-black/70 p-6 flex flex-col gap-5 overflow-y-auto shrink-0">
            <div className="relative h-64 rounded-2xl overflow-hidden border border-neutral-800 shadow-2xl shrink-0 group">
              <img
                src={selectedGame.coverUrl}
                alt={selectedGame.title}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
              <div className="absolute top-3 right-3 bg-black/80 backdrop-blur-md px-2.5 py-1 rounded-full text-[10px] font-black text-green-400 border border-green-500/30">
                {selectedGame.sizeGB} GB
              </div>
            </div>

            <div>
              <h2 className="text-xl font-black tracking-wide text-white uppercase leading-snug">
                {selectedGame.title}
              </h2>
              <div className="flex gap-2 text-[10px] font-bold text-neutral-400 uppercase mt-1">
                <span>{selectedGame.genre}</span>
                <span>•</span>
                <span>{selectedGame.developer}</span>
              </div>
            </div>

            <p className="text-xs text-neutral-300 leading-relaxed bg-neutral-900/40 p-3.5 rounded-xl border border-neutral-800/60">
              {selectedGame.description}
            </p>

            <div className="bg-neutral-900/80 p-4 rounded-xl border border-neutral-800 space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="text-neutral-400 font-semibold">Preço Oficial</span>
                <span className="font-black text-green-400 text-sm">Incluso no Game Pass</span>
              </div>
              <div className="h-px bg-neutral-800" />
              <div className="flex items-center gap-2 text-[10px] text-neutral-400 font-medium">
                <HardDrive className="w-3.5 h-3.5 text-green-400" />
                <span>Xbox Velocity Architecture SSD Ultrafast</span>
              </div>
            </div>

            <div className="mt-auto space-y-2">
              {selectedGame.installed ? (
                <div className="flex flex-col gap-2">
                  <div className="flex items-center justify-center gap-2 py-3.5 bg-green-950/40 border border-green-500/40 text-green-400 rounded-xl font-bold text-xs">
                    <CheckCircle2 className="w-4 h-4 text-green-400" />
                    <span>Instalado na Tela Inicial</span>
                  </div>
                  <button
                    onClick={() => startDownload(selectedGame)}
                    className="w-full py-3 bg-neutral-850 hover:bg-neutral-800 text-neutral-200 font-extrabold text-xs rounded-xl transition-all border border-neutral-750 flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Download className="w-4 h-4 text-green-400" />
                    <span>Reinstalar / Atualizar Game</span>
                  </button>
                </div>
              ) : (
                <>
                  <button
                    onClick={() => startDownload(selectedGame)}
                    className="w-full py-4 bg-green-600 hover:bg-green-500 text-white font-extrabold text-sm rounded-xl transition-all shadow-lg shadow-green-600/30 flex items-center justify-center gap-2 cursor-pointer active:scale-98"
                  >
                    <Download className="w-5 h-5" />
                    <span>Instalar no Xbox ({selectedGame.sizeGB} GB)</span>
                  </button>

                  <button
                    onClick={() => handleBuy(selectedGame)}
                    className="w-full py-3 bg-neutral-850 hover:bg-neutral-800 text-white font-extrabold text-xs rounded-xl transition-all border border-neutral-750 flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <CreditCard className="w-4 h-4 text-purple-400" />
                    <span>Comprar Licença Definitiva</span>
                  </button>
                </>
              )}
            </div>
          </div>
        )}
      </div>

      {/* ANIMATED DOWNLOAD PROGRESS OVERLAY */}
      <AnimatePresence>
        {downloadingGame && (
          <div className="fixed inset-0 bg-black/85 backdrop-blur-md z-50 flex items-center justify-center p-6">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="w-full max-w-lg bg-[#121318] border border-green-500/40 rounded-3xl p-8 shadow-[0_0_60px_rgba(34,197,94,0.3)] text-white text-center relative overflow-hidden"
            >
              {/* Top Velocity Logo */}
              <div className="w-16 h-16 rounded-full bg-green-500/10 border border-green-500/40 flex items-center justify-center mx-auto mb-4 text-green-400 shadow-[0_0_20px_rgba(34,197,94,0.4)] animate-pulse">
                <Zap className="w-8 h-8 fill-green-400" />
              </div>

              <h2 className="text-xl font-black uppercase tracking-wider text-white">
                {isDownloadComplete ? "Instalação Concluída!" : "Baixando no Xbox..."}
              </h2>
              <p className="text-sm font-bold text-green-400 mt-1">{downloadingGame.title}</p>

              {/* Progress percentage display */}
              <div className="text-4xl font-black my-6 text-white tracking-tight">
                {downloadProgress}%
              </div>

              {/* Animated Progress Bar */}
              <div className="w-full h-3 bg-neutral-850 rounded-full overflow-hidden p-0.5 border border-neutral-750 mb-4">
                <motion.div
                  className="h-full bg-gradient-to-r from-green-500 to-emerald-300 rounded-full shadow-[0_0_15px_rgba(34,197,94,0.8)]"
                  style={{ width: `${downloadProgress}%` }}
                  transition={{ ease: "easeOut" }}
                />
              </div>

              {/* Realtime Speed Stats */}
              <div className="flex items-center justify-between text-xs font-mono text-neutral-400 bg-neutral-900/80 p-3 rounded-xl border border-neutral-800">
                <div className="flex items-center gap-1.5">
                  <Zap className="w-3.5 h-3.5 text-green-400" />
                  <span>Velocidade: <strong className="text-white">{downloadSpeed} MB/s</strong></span>
                </div>
                <div>
                  <span>Baixado: <strong className="text-white">{((downloadingGame.sizeGB * downloadProgress) / 100).toFixed(1)} GB / {downloadingGame.sizeGB} GB</strong></span>
                </div>
              </div>

              {isDownloadComplete && (
                <p className="text-xs text-green-400 font-extrabold uppercase tracking-widest mt-4 animate-bounce">
                  ✨ Jogo adicionado à sua Tela Inicial com sucesso!
                </p>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Footer Controls Guide */}
      <div className="h-12 bg-black px-10 border-t border-neutral-900 flex items-center justify-between text-xs text-neutral-500 font-semibold shrink-0">
        <div>
          <span>🎮 Selecione o jogo para iniciar o download direto no console</span>
        </div>
        <div>
          <button
            onClick={playCancel}
            className="px-4 py-1.5 bg-neutral-900 hover:bg-neutral-800 text-neutral-300 rounded-lg text-xs font-bold border border-neutral-800 transition-colors cursor-pointer"
          >
            Sair da Xbox Store
          </button>
        </div>
      </div>
    </div>
  );
};

