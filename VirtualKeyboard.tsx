import React, { useState } from "react";
import { Game } from "../types";
import { xboxSound } from "../sound";
import { Search, X, CornerDownLeft, Delete } from "lucide-react";

interface VirtualKeyboardProps {
  games: Game[];
  onLaunchGame: (game: Game) => void;
  onClose: () => void;
}

export const VirtualKeyboard: React.FC<VirtualKeyboardProps> = ({
  games,
  onLaunchGame,
  onClose,
}) => {
  const [searchQuery, setSearchQuery] = useState("");

  const playTick = () => xboxSound.playTick();
  const playAccept = () => xboxSound.playAccept();
  const playCancel = () => {
    xboxSound.playCancel();
    onClose();
  };

  const keyboardRows = [
    ["1", "2", "3", "4", "5", "6", "7", "8", "9", "0"],
    ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J"],
    ["K", "L", "M", "N", "O", "P", "Q", "R", "S", "T"],
    ["U", "V", "W", "X", "Y", "Z", "-", "_", ".", "@"]
  ];

  const handleKeyClick = (char: string) => {
    playTick();
    setSearchQuery((prev) => prev + char);
  };

  const handleBackspace = () => {
    playTick();
    setSearchQuery((prev) => prev.slice(0, -1));
  };

  const handleClear = () => {
    playCancel();
    setSearchQuery("");
  };

  // Filter games based on search query
  const searchResults = games.filter((game) =>
    game.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="w-full h-full bg-[#08080c]/95 text-white flex flex-col font-sans select-none animate-fade-in z-20 absolute inset-0 backdrop-blur-md">
      {/* Search Header Bar */}
      <div className="h-20 border-b border-neutral-800/60 px-12 flex items-center justify-between bg-[#141419]/50">
        <div className="flex items-center gap-4">
          <Search className="w-5 h-5 text-green-500" />
          <h1 className="text-lg font-black tracking-wider uppercase text-neutral-200">
            Busca Global do Console
          </h1>
        </div>
        <button
          onClick={playCancel}
          className="w-10 h-10 rounded-full hover:bg-neutral-800 flex items-center justify-center text-neutral-400 hover:text-white transition-all"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <div className="flex-1 flex overflow-hidden p-12 gap-12 max-w-7xl mx-auto w-full">
        {/* Left pane: On Screen Keyboard Grid */}
        <div className="flex-1 flex flex-col gap-6 justify-center">
          {/* Active typed query bar */}
          <div className="bg-neutral-900 border-2 border-neutral-800 rounded-2xl p-5 flex items-center justify-between shadow-inner">
            <span className="text-xl font-bold tracking-wide text-neutral-100 placeholder:text-neutral-600">
              {searchQuery || "Digite o título do jogo..."}
            </span>
            {searchQuery && (
              <button
                onClick={handleClear}
                className="text-xs text-neutral-500 hover:text-white font-bold"
              >
                Limpar
              </button>
            )}
          </div>

          <div className="space-y-2">
            {keyboardRows.map((row, rIdx) => (
              <div key={rIdx} className="flex gap-2">
                {row.map((char) => (
                  <button
                    key={char}
                    onClick={() => handleKeyClick(char)}
                    className="flex-1 py-4 bg-neutral-900 hover:bg-green-600 hover:text-white text-neutral-300 font-bold text-base rounded-xl border border-neutral-850 hover:border-green-500/30 transition-all shadow-sm"
                  >
                    {char}
                  </button>
                ))}
              </div>
            ))}

            {/* Special Action Keys (Space, Backspace, Enter) */}
            <div className="flex gap-2 mt-4">
              <button
                onClick={() => handleKeyClick(" ")}
                className="flex-[2] py-4 bg-neutral-900 hover:bg-neutral-800 text-neutral-300 font-bold text-sm rounded-xl border border-neutral-850"
              >
                Espaço
              </button>
              <button
                onClick={handleBackspace}
                className="flex-1 py-4 bg-neutral-900 hover:bg-red-950 hover:text-red-400 text-neutral-300 font-bold text-sm rounded-xl border border-neutral-850 hover:border-red-500/20 flex items-center justify-center gap-1.5 transition-colors"
              >
                <Delete className="w-4 h-4" />
                <span>Apagar</span>
              </button>
              <button
                onClick={playCancel}
                className="flex-1 py-4 bg-green-600 hover:bg-green-500 text-white font-black text-sm rounded-xl flex items-center justify-center gap-1.5 shadow-lg shadow-green-600/10"
              >
                <CornerDownLeft className="w-4 h-4" />
                <span>Confirmar</span>
              </button>
            </div>
          </div>
        </div>

        {/* Right pane: Dynamic Search Results */}
        <div className="w-[450px] flex flex-col gap-4">
          <div className="text-xs font-black text-neutral-500 uppercase tracking-widest px-2">
            Resultados Correspondentes ({searchResults.length})
          </div>

          <div className="flex-1 overflow-y-auto space-y-3 pr-2">
            {searchResults.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center text-neutral-500 py-10">
                <Search className="w-10 h-10 mb-2 text-neutral-700" />
                <p className="text-xs font-bold">Nenhum jogo coincide com a busca.</p>
              </div>
            ) : (
              searchResults.map((game) => (
                <button
                  key={game.id}
                  onClick={() => {
                    playAccept();
                    onLaunchGame(game);
                  }}
                  className="w-full text-left bg-neutral-900/60 hover:bg-green-950/20 border border-neutral-850 hover:border-green-500/30 p-3.5 rounded-2xl flex gap-4 transition-all group"
                >
                  <img
                    src={game.coverUrl}
                    alt={game.title}
                    className="w-12 h-18 object-cover rounded-lg border border-neutral-800 group-hover:scale-102 transition-transform"
                    referrerPolicy="no-referrer"
                  />
                  <div className="flex-1 min-w-0 flex flex-col justify-center">
                    <h3 className="font-extrabold text-sm text-neutral-200 truncate group-hover:text-green-400">
                      {game.title}
                    </h3>
                    <p className="text-[10px] text-neutral-500 font-bold mt-0.5">{game.genre}</p>
                    <div className="flex items-center gap-2 mt-2">
                      <span className="text-[9px] font-bold text-neutral-400 uppercase">
                        {game.sizeGB} GB
                      </span>
                      {game.installed ? (
                        <span className="text-[8px] bg-green-950 text-green-400 font-bold border border-green-500/20 px-1 py-0.2 rounded">
                          Instalado
                        </span>
                      ) : (
                        <span className="text-[8px] bg-orange-950 text-orange-400 font-bold border border-orange-500/20 px-1 py-0.2 rounded">
                          Disponível
                        </span>
                      )}
                    </div>
                  </div>
                </button>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
