import React, { useState } from "react";
import { Profile, SystemSettings, Game } from "../types";
import { AVATAR_PRESETS, BACKGROUND_PRESETS } from "../data";
import { xboxSound } from "../sound";
import { 
  User, 
  Palette, 
  Volume2, 
  Cpu, 
  ArrowLeft, 
  Check, 
  Sliders, 
  Database,
  Grid
} from "lucide-react";

interface SettingsScreenProps {
  profile: Profile;
  onUpdateProfile: (p: Partial<Profile>) => void;
  settings: SystemSettings;
  onUpdateSettings: (s: Partial<SystemSettings>) => void;
  onClose: () => void;
  installedGames: Game[];
}

type TabType = "personalization" | "audio" | "system";

export const SettingsScreen: React.FC<SettingsScreenProps> = ({
  profile,
  onUpdateProfile,
  settings,
  onUpdateSettings,
  onClose,
  installedGames,
}) => {
  const [activeTab, setActiveTab] = useState<TabType>("personalization");
  const [customBg, setCustomBg] = useState("");

  const playTick = () => xboxSound.playTick();
  const playAccept = () => xboxSound.playAccept();
  const playCancel = () => {
    xboxSound.playCancel();
    onClose();
  };

  const totalUsedSpace = installedGames
    .filter((g) => g.installed)
    .reduce((acc, curr) => acc + curr.sizeGB, 0);

  const percentUsed = (totalUsedSpace / settings.storageLimitGB) * 100;

  return (
    <div className="w-full h-full bg-[#111115] flex flex-col font-sans select-none animate-fade-in relative">
      {/* Settings Top Header Bar */}
      <div className="h-20 border-b border-neutral-800/60 px-12 flex items-center justify-between bg-[#141419]/90 backdrop-blur-md">
        <div className="flex items-center gap-6">
          <button
            onClick={playCancel}
            className="w-10 h-10 rounded-full hover:bg-neutral-800 flex items-center justify-center border border-neutral-800 text-neutral-300 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-xl font-bold tracking-wide uppercase text-neutral-200">
              Configurações do Sistema
            </h1>
            <p className="text-xs text-neutral-500">Configure sua conta, aparência e áudio</p>
          </div>
        </div>
        <div className="flex items-center gap-3 bg-neutral-900/60 border border-neutral-800/40 py-1.5 px-4 rounded-full text-xs text-neutral-400">
          <Database className="w-4 h-4 text-green-500" />
          <span>Xbox Series X Devkit</span>
        </div>
      </div>

      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar Navigation */}
        <div className="w-80 border-r border-neutral-800/40 bg-[#0e0e12]/80 flex flex-col gap-1 p-6">
          <div className="text-[10px] font-bold text-neutral-600 tracking-widest uppercase mb-4 px-3">
            Categorias
          </div>

          <button
            onClick={() => {
              playTick();
              setActiveTab("personalization");
            }}
            className={`w-full flex items-center gap-4 py-3.5 px-4 rounded-xl text-sm font-semibold transition-all ${
              activeTab === "personalization"
                ? "bg-green-600 text-white shadow-lg shadow-green-600/10"
                : "text-neutral-400 hover:text-white hover:bg-neutral-800/40"
            }`}
          >
            <Palette className="w-4 h-4" />
            <span>Personalização</span>
          </button>

          <button
            onClick={() => {
              playTick();
              setActiveTab("audio");
            }}
            className={`w-full flex items-center gap-4 py-3.5 px-4 rounded-xl text-sm font-semibold transition-all ${
              activeTab === "audio"
                ? "bg-green-600 text-white shadow-lg shadow-green-600/10"
                : "text-neutral-400 hover:text-white hover:bg-neutral-800/40"
            }`}
          >
            <Volume2 className="w-4 h-4" />
            <span>Áudio & Sons</span>
          </button>

          <button
            onClick={() => {
              playTick();
              setActiveTab("system");
            }}
            className={`w-full flex items-center gap-4 py-3.5 px-4 rounded-xl text-sm font-semibold transition-all ${
              activeTab === "system"
                ? "bg-green-600 text-white shadow-lg shadow-green-600/10"
                : "text-neutral-400 hover:text-white hover:bg-neutral-800/40"
            }`}
          >
            <Cpu className="w-4 h-4" />
            <span>Armazenamento & Info</span>
          </button>

          <div className="mt-auto border-t border-neutral-800/50 pt-6 px-3 flex items-center gap-3">
            <img
              src={profile.avatarUrl}
              alt="Avatar"
              className="w-10 h-10 rounded-full border border-neutral-700 object-cover"
            />
            <div className="overflow-hidden">
              <div className="text-xs font-bold truncate text-neutral-300">{profile.gamertag}</div>
              <div className="text-[10px] text-green-500 font-semibold">{profile.tier}</div>
            </div>
          </div>
        </div>

        {/* Content Pane */}
        <div className="flex-1 bg-[#121217]/95 p-12 overflow-y-auto">
          {activeTab === "personalization" && (
            <div className="space-y-8 animate-fade-in max-w-4xl">
              <div>
                <h2 className="text-2xl font-bold flex items-center gap-2 text-neutral-100">
                  <User className="w-5 h-5 text-green-500" />
                  Perfil do Jogador
                </h2>
                <p className="text-xs text-neutral-500 mt-1">
                  Mude sua assinatura do Xbox, pontuação de conquistas e avatar de exibição.
                </p>
              </div>

              {/* Profile Fields */}
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-neutral-400 uppercase tracking-wider">
                    Gamertag
                  </label>
                  <input
                    type="text"
                    value={profile.gamertag}
                    onChange={(e) => onUpdateProfile({ gamertag: e.target.value })}
                    onFocus={playTick}
                    className="w-full bg-neutral-900 border border-neutral-800 focus:border-green-500 text-white rounded-lg p-3.5 text-sm focus:outline-none transition-colors"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold text-neutral-400 uppercase tracking-wider">
                    Gamerscore
                  </label>
                  <input
                    type="number"
                    value={profile.gamerscore}
                    onChange={(e) => onUpdateProfile({ gamerscore: parseInt(e.target.value) || 0 })}
                    onFocus={playTick}
                    className="w-full bg-neutral-900 border border-neutral-800 focus:border-green-500 text-white rounded-lg p-3.5 text-sm focus:outline-none transition-colors"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-neutral-400 uppercase tracking-wider">
                    Nível do Perfil
                  </label>
                  <input
                    type="range"
                    min="1"
                    max="100"
                    value={profile.level}
                    onChange={(e) => onUpdateProfile({ level: parseInt(e.target.value) })}
                    className="w-full h-1 bg-neutral-800 rounded-lg appearance-none cursor-pointer accent-green-500"
                  />
                  <div className="text-right text-xs text-neutral-400">Nível {profile.level}</div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold text-neutral-400 uppercase tracking-wider">
                    Assinatura Xbox
                  </label>
                  <div className="flex gap-2">
                    {["ULTIMATE", "GOLD", "FREE"].map((t) => (
                      <button
                        key={t}
                        onClick={() => {
                          playAccept();
                          onUpdateProfile({ tier: t as any });
                        }}
                        className={`flex-1 py-2 rounded-lg text-xs font-bold border transition-all ${
                          profile.tier === t
                            ? "bg-neutral-100 border-neutral-100 text-black"
                            : "bg-neutral-900 border-neutral-800 text-neutral-400 hover:text-white"
                        }`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Avatar Presets Selection */}
              <div className="space-y-3">
                <label className="text-xs font-bold text-neutral-400 uppercase tracking-wider block">
                  Escolher Imagem do Perfil (Gamerpic)
                </label>
                <div className="flex gap-4">
                  {AVATAR_PRESETS.map((avatar, idx) => (
                    <button
                      key={idx}
                      onClick={() => {
                        playAccept();
                        onUpdateProfile({ avatarUrl: avatar });
                      }}
                      className={`relative w-16 h-16 rounded-full overflow-hidden border-2 transition-all ${
                        profile.avatarUrl === avatar
                          ? "border-green-500 scale-105 shadow-[0_0_15px_rgba(34,197,94,0.3)]"
                          : "border-transparent hover:border-neutral-700"
                      }`}
                    >
                      <img src={avatar} alt="Avatar option" className="w-full h-full object-cover" />
                      {profile.avatarUrl === avatar && (
                        <div className="absolute inset-0 bg-green-500/20 flex items-center justify-center">
                          <Check className="w-5 h-5 text-white" />
                        </div>
                      )}
                    </button>
                  ))}
                </div>
              </div>

              {/* Background Theme Selector */}
              <div className="space-y-4 border-t border-neutral-800/40 pt-6">
                <div>
                  <h3 className="text-sm font-bold text-neutral-300">Plano de Fundo Dinâmico</h3>
                  <p className="text-xs text-neutral-500 mt-0.5">
                    Selecione um plano de fundo do Xbox. Você pode usar uma montanha ou um padrão personalizado.
                  </p>
                </div>

                <div className="grid grid-cols-4 gap-4">
                  {BACKGROUND_PRESETS.map((preset, idx) => (
                    <button
                      key={idx}
                      onClick={() => {
                        playAccept();
                        onUpdateSettings({ backgroundUrl: preset.url });
                      }}
                      className={`group relative h-24 rounded-xl overflow-hidden border-2 text-left transition-all ${
                        settings.backgroundUrl === preset.url
                          ? "border-green-500 scale-102 shadow-lg"
                          : "border-neutral-800 hover:border-neutral-700"
                      }`}
                    >
                      <img
                        src={preset.url}
                        alt={preset.name}
                        className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent flex flex-col justify-end p-3">
                        <span className="text-[10px] font-bold text-white truncate">
                          {preset.name}
                        </span>
                      </div>
                      {settings.backgroundUrl === preset.url && (
                        <div className="absolute top-2 right-2 w-5 h-5 rounded-full bg-green-500 flex items-center justify-center shadow-md">
                          <Check className="w-3 h-3 text-white" />
                        </div>
                      )}
                    </button>
                  ))}
                </div>

                <div className="flex gap-4 items-center bg-neutral-900/40 p-4 rounded-xl border border-neutral-800/40">
                  <div className="flex-1 space-y-1">
                    <label className="text-xs font-bold text-neutral-400 block uppercase">
                      URL de Imagem Customizada
                    </label>
                    <input
                      type="text"
                      placeholder="https://images.unsplash.com/..."
                      value={customBg}
                      onChange={(e) => setCustomBg(e.target.value)}
                      className="w-full bg-neutral-950 border border-neutral-800 focus:border-green-500 text-white rounded-lg px-3 py-2 text-xs focus:outline-none"
                    />
                  </div>
                  <button
                    onClick={() => {
                      if (customBg.trim().startsWith("http")) {
                        playAccept();
                        onUpdateSettings({ backgroundUrl: customBg });
                      }
                    }}
                    className="h-10 px-4 bg-neutral-800 hover:bg-neutral-700 hover:text-white text-neutral-300 font-bold text-xs rounded-lg transition-colors self-end"
                  >
                    Aplicar
                  </button>
                </div>
              </div>
            </div>
          )}

          {activeTab === "audio" && (
            <div className="space-y-8 animate-fade-in max-w-4xl">
              <div>
                <h2 className="text-2xl font-bold flex items-center gap-2 text-neutral-100">
                  <Volume2 className="w-5 h-5 text-green-500" />
                  Efeitos de Som & Chime
                </h2>
                <p className="text-xs text-neutral-500 mt-1">
                  Configure os sons sintetizados gerados pelas navegações e aceitações de botões.
                </p>
              </div>

              <div className="bg-neutral-900/30 border border-neutral-800/40 rounded-2xl p-6 space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-sm font-bold text-neutral-300">Efeitos de Som do Sistema</h3>
                    <p className="text-xs text-neutral-500 mt-0.5">
                      Tocar sons ao navegar com teclado/mouse e ao abrir jogos.
                    </p>
                  </div>
                  <button
                    onClick={() => {
                      const updated = !settings.soundEnabled;
                      onUpdateSettings({ soundEnabled: updated });
                      xboxSound.setEnabled(updated);
                      // Trigger a soft accepting chime to confirm
                      if (updated) {
                        setTimeout(() => xboxSound.playAccept(), 100);
                      }
                    }}
                    className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                      settings.soundEnabled ? "bg-green-600" : "bg-neutral-700"
                    }`}
                  >
                    <span
                      className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
                        settings.soundEnabled ? "translate-x-5" : "translate-x-0"
                      }`}
                    />
                  </button>
                </div>

                <div className="border-t border-neutral-800/40 pt-6 flex items-center justify-between">
                  <div>
                    <h3 className="text-sm font-bold text-neutral-300">Testar Sintetizadores</h3>
                    <p className="text-xs text-neutral-500 mt-0.5">
                      Ouça as frequências criadas dinamicamente via Web Audio API.
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => xboxSound.playTick()}
                      className="px-4 py-2 bg-neutral-800 hover:bg-neutral-700 rounded-lg text-xs font-semibold text-neutral-300"
                    >
                      Tick Som
                    </button>
                    <button
                      onClick={() => xboxSound.playAccept()}
                      className="px-4 py-2 bg-neutral-800 hover:bg-neutral-700 rounded-lg text-xs font-semibold text-neutral-300"
                    >
                      Chime de Sucesso
                    </button>
                    <button
                      onClick={() => xboxSound.playStartupChime()}
                      className="px-4 py-2 bg-green-950 hover:bg-green-900 text-green-400 rounded-lg text-xs font-semibold"
                    >
                      Chime de Abertura
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === "system" && (
            <div className="space-y-8 animate-fade-in max-w-4xl">
              <div>
                <h2 className="text-2xl font-bold flex items-center gap-2 text-neutral-100">
                  <Sliders className="w-5 h-5 text-green-500" />
                  Informações de Armazenamento & Vídeo
                </h2>
                <p className="text-xs text-neutral-500 mt-1">
                  Veja as estatísticas de espaço e as especificações de hardware do emulador.
                </p>
              </div>

              {/* Storage Meter */}
              <div className="bg-neutral-900/30 border border-neutral-800/40 rounded-2xl p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Database className="w-4 h-4 text-green-500" />
                    <span className="text-sm font-bold text-neutral-300">SSD Interno Principal</span>
                  </div>
                  <span className="text-xs text-neutral-400 font-semibold">
                    {totalUsedSpace.toFixed(1)} GB usados de {settings.storageLimitGB} GB
                  </span>
                </div>

                <div className="w-full h-3 bg-neutral-800 rounded-full overflow-hidden">
                  <div
                    style={{ width: `${percentUsed}%` }}
                    className="h-full bg-green-500 rounded-full transition-all duration-500"
                  />
                </div>

                <div className="flex justify-between text-[11px] text-neutral-500">
                  <span>{percentUsed.toFixed(1)}% ocupado</span>
                  <span>{(settings.storageLimitGB - totalUsedSpace).toFixed(1)} GB livres</span>
                </div>
              </div>

              {/* Hardware Specifications */}
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-neutral-900/20 border border-neutral-800/30 rounded-xl p-5 space-y-1">
                  <span className="text-[10px] font-bold text-neutral-500 uppercase">Processador (CPU)</span>
                  <div className="text-xs font-bold text-neutral-300">Custom AMD Zen 2 @ 3.8 GHz</div>
                </div>
                <div className="bg-neutral-900/20 border border-neutral-800/30 rounded-xl p-5 space-y-1">
                  <span className="text-[10px] font-bold text-neutral-500 uppercase">Gráficos (GPU)</span>
                  <div className="text-xs font-bold text-neutral-300">Custom RDNA 2 @ 1.825 GHz (12 TFLOPs)</div>
                </div>
                <div className="bg-neutral-900/20 border border-neutral-800/30 rounded-xl p-5 space-y-1">
                  <span className="text-[10px] font-bold text-neutral-500 uppercase">Memória RAM</span>
                  <div className="text-xs font-bold text-neutral-300">16 GB GDDR6 Integrado</div>
                </div>
                <div className="bg-neutral-900/20 border border-neutral-800/30 rounded-xl p-5 space-y-1">
                  <span className="text-[10px] font-bold text-neutral-500 uppercase">Resolução Virtual</span>
                  <div className="text-xs font-bold text-neutral-300">1920x1080 (Escala 1080p Dinâmica)</div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Settings Bottom Help Bar */}
      <div className="h-12 bg-neutral-950 px-12 border-t border-neutral-800/30 flex items-center justify-between text-xs text-neutral-400 font-semibold">
        <div className="flex gap-6">
          <span>🎮 Controles: Setas / WASD</span>
          <span>⏎ Confirmar</span>
          <span>⌫ Voltar</span>
        </div>
        <div className="flex items-center gap-1">
          <button
            onClick={playCancel}
            className="px-3 py-1 bg-neutral-900 hover:bg-neutral-800 hover:text-white rounded text-[11px] font-bold border border-neutral-800"
          >
            Sair das Configurações
          </button>
        </div>
      </div>
    </div>
  );
};
