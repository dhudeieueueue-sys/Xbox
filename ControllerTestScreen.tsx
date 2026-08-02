import React, { useState, useEffect } from "react";
import { xboxSound } from "../sound";
import { ArrowLeft, Cpu, Radio, ShieldAlert } from "lucide-react";

interface ControllerTestScreenProps {
  onClose: () => void;
}

export const ControllerTestScreen: React.FC<ControllerTestScreenProps> = ({ onClose }) => {
  const [gamepadConnected, setGamepadConnected] = useState(false);
  const [gamepadName, setGamepadName] = useState("");
  const [activeButtons, setActiveButtons] = useState<Record<string, boolean>>({});
  const [axes, setAxes] = useState<number[]>([0, 0, 0, 0]);

  // Handle physical Gamepad connections
  useEffect(() => {
    const handleConnect = (e: GamepadEvent) => {
      setGamepadConnected(true);
      setGamepadName(e.gamepad.id);
      xboxSound.playAccept();
    };

    const handleDisconnect = () => {
      setGamepadConnected(false);
      setGamepadName("");
      xboxSound.playCancel();
    };

    window.addEventListener("gamepadconnected", handleConnect);
    window.addEventListener("gamepaddisconnected", handleDisconnect);

    // Check if a gamepad is already connected
    const activeGamepads = navigator.getGamepads();
    if (activeGamepads && activeGamepads[0]) {
      setGamepadConnected(true);
      setGamepadName(activeGamepads[0].id);
    }

    // Polling loop for Gamepad inputs
    let animationFrameId: number;
    const pollGamepad = () => {
      const gamepads = navigator.getGamepads();
      if (gamepads && gamepads[0]) {
        const gp = gamepads[0];
        const buttons: Record<string, boolean> = {};

        // Mapping standard gamepad layout
        // 0: A, 1: B, 2: X, 3: Y, 4: LB, 5: RB, 6: LT, 7: RT, 8: View/Select, 9: Menu/Start, 10: LSB, 11: RSB, 12: D-Up, 13: D-Down, 14: D-Left, 15: D-Right, 16: Xbox Home
        const standardMappings = [
          "a", "b", "x", "y", "lb", "rb", "lt", "rt", "view", "menu", "lsb", "rsb", "up", "down", "left", "right", "xbox"
        ];

        gp.buttons.forEach((btn, idx) => {
          const name = standardMappings[idx];
          if (name) {
            buttons[name] = btn.pressed;
          }
        });

        setActiveButtons(buttons);
        setAxes([gp.axes[0] || 0, gp.axes[1] || 0, gp.axes[2] || 0, gp.axes[3] || 0]);
      }
      animationFrameId = requestAnimationFrame(pollGamepad);
    };

    animationFrameId = requestAnimationFrame(pollGamepad);

    return () => {
      window.removeEventListener("gamepadconnected", handleConnect);
      window.removeEventListener("gamepaddisconnected", handleDisconnect);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  // Trigger virtual button presses on mouse click
  const pressVirtualButton = (btn: string) => {
    xboxSound.playTick();
    setActiveButtons((prev) => ({ ...prev, [btn]: true }));
    setTimeout(() => {
      setActiveButtons((prev) => ({ ...prev, [btn]: false }));
    }, 150);
  };

  const playCancel = () => {
    xboxSound.playCancel();
    onClose();
  };

  return (
    <div className="w-full h-full bg-[#0a0f0d] text-white flex flex-col font-sans select-none animate-fade-in relative">
      {/* Green glow backdrop */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-green-500/5 rounded-full blur-[130px] pointer-events-none" />

      {/* Header Panel */}
      <div className="h-24 px-12 border-b border-neutral-900 bg-black/40 flex items-center justify-between z-10">
        <div className="flex items-center gap-6">
          <button
            onClick={playCancel}
            className="w-10 h-10 rounded-full hover:bg-neutral-800 flex items-center justify-center border border-neutral-850 transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-neutral-300" />
          </button>
          <div>
            <h1 className="text-2xl font-black tracking-wider uppercase text-neutral-100 flex items-center gap-2">
              <Cpu className="w-6 h-6 text-green-500" />
              Calibrador de Controles
            </h1>
            <p className="text-xs text-neutral-500">
              Teste os gatilhos, botões, analógicos e vibração do seu controle Xbox
            </p>
          </div>
        </div>

        {/* Status Chip */}
        <div className={`flex items-center gap-3 border py-2.5 px-5 rounded-full text-xs backdrop-blur-sm ${
          gamepadConnected 
            ? "bg-green-950/20 border-green-500/20 text-green-400" 
            : "bg-amber-950/20 border-amber-500/20 text-amber-400"
        }`}>
          <Radio className={`w-4 h-4 ${gamepadConnected ? "animate-pulse" : ""}`} />
          <span className="font-bold uppercase tracking-wide">
            {gamepadConnected ? "Controle Conectado" : "Aguardando Controle..."}
          </span>
        </div>
      </div>

      <div className="flex-1 flex overflow-hidden z-10">
        {/* Left column: Diagnostics data and instruction */}
        <div className="w-96 border-r border-neutral-900 bg-black/10 p-8 flex flex-col gap-6">
          <div className="space-y-2">
            <h2 className="text-sm font-black text-green-500 uppercase tracking-widest">
              Como Funciona?
            </h2>
            <p className="text-xs text-neutral-400 leading-relaxed">
              1. Conecte qualquer controle sem fio Xbox (ou controle USB compatível) em seu computador.
            </p>
            <p className="text-xs text-neutral-400 leading-relaxed">
              2. Pressione qualquer botão no controle físico para ativá-lo no navegador.
            </p>
            <p className="text-xs text-neutral-400 leading-relaxed">
              3. O layout virtual ao lado responderá instantaneamente aos seus comandos físicos.
            </p>
            <p className="text-xs text-neutral-500 italic mt-2">
              *Se você não tem controle, clique nos botões diretamente na tela para testá-los!
            </p>
          </div>

          <div className="border-t border-neutral-900 pt-6 space-y-4 flex-1">
            <div className="space-y-1">
              <span className="text-[10px] font-bold text-neutral-500 uppercase">Dispositivo Detectado</span>
              <p className="text-xs font-bold text-neutral-300 truncate">
                {gamepadConnected ? gamepadName : "Nenhum controle físico"}
              </p>
            </div>

            {gamepadConnected && (
              <div className="space-y-3">
                <span className="text-[10px] font-bold text-neutral-500 uppercase block">Eixos Analógicos</span>
                <div className="grid grid-cols-2 gap-2 text-xs font-bold font-mono">
                  <div className="bg-neutral-900/60 p-2.5 rounded-lg border border-neutral-850">
                    <div className="text-[9px] text-neutral-500 mb-0.5">Esquerdo (LX, LY)</div>
                    <div className="text-green-400">
                      X: {axes[0].toFixed(2)}<br />
                      Y: {axes[1].toFixed(2)}
                    </div>
                  </div>
                  <div className="bg-neutral-900/60 p-2.5 rounded-lg border border-neutral-850">
                    <div className="text-[9px] text-neutral-500 mb-0.5">Direito (RX, RY)</div>
                    <div className="text-green-400">
                      X: {axes[2].toFixed(2)}<br />
                      Y: {axes[3].toFixed(2)}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Center column: Beautiful Virtual Controller Diagram */}
        <div className="flex-1 flex flex-col items-center justify-center p-8 relative">
          <div className="relative w-[540px] h-[360px] bg-neutral-900/60 rounded-[80px] p-6 border-4 border-neutral-800 shadow-[0_0_80px_rgba(34,197,94,0.05)] flex items-center justify-center">
            {/* Left Stick Grip */}
            <div className="absolute left-[10%] top-[42%] w-24 h-24 rounded-full bg-neutral-800/40 border-2 border-neutral-700/30" />
            {/* Right Stick Grip */}
            <div className="absolute right-[22%] top-[54%] w-24 h-24 rounded-full bg-neutral-800/40 border-2 border-neutral-700/30" />

            {/* View Button */}
            <button
              onClick={() => pressVirtualButton("view")}
              className={`absolute left-[38%] top-[34%] w-8 h-8 rounded-full border flex items-center justify-center text-[10px] font-bold transition-all ${
                activeButtons["view"]
                  ? "bg-green-500 text-black border-green-400 scale-90 shadow-md shadow-green-500/20"
                  : "bg-neutral-850 text-neutral-400 border-neutral-700 hover:bg-neutral-800"
              }`}
            >
              ◀
            </button>

            {/* Menu Button */}
            <button
              onClick={() => pressVirtualButton("menu")}
              className={`absolute right-[38%] top-[34%] w-8 h-8 rounded-full border flex items-center justify-center text-[10px] font-bold transition-all ${
                activeButtons["menu"]
                  ? "bg-green-500 text-black border-green-400 scale-90 shadow-md shadow-green-500/20"
                  : "bg-neutral-850 text-neutral-400 border-neutral-700 hover:bg-neutral-800"
              }`}
            >
              ☰
            </button>

            {/* Xbox Guide Button (Home) */}
            <button
              onClick={() => pressVirtualButton("xbox")}
              className={`absolute left-1/2 top-[24%] -translate-x-1/2 w-12 h-12 rounded-full border-2 flex items-center justify-center text-[14px] font-bold transition-all ${
                activeButtons["xbox"]
                  ? "bg-white text-black border-green-500 scale-95 shadow-[0_0_15px_rgba(255,255,255,0.4)]"
                  : "bg-neutral-950 text-neutral-300 border-neutral-800 hover:bg-neutral-900"
              }`}
            >
              
            </button>

            {/* Left Bumper */}
            <button
              onClick={() => pressVirtualButton("lb")}
              className={`absolute left-[12%] top-[12%] w-24 py-2 rounded-t-2xl border text-[11px] font-bold uppercase transition-all ${
                activeButtons["lb"]
                  ? "bg-green-500 text-black border-green-400 shadow-md"
                  : "bg-neutral-850 text-neutral-400 border-neutral-700 hover:bg-neutral-800"
              }`}
            >
              LB
            </button>

            {/* Right Bumper */}
            <button
              onClick={() => pressVirtualButton("rb")}
              className={`absolute right-[12%] top-[12%] w-24 py-2 rounded-t-2xl border text-[11px] font-bold uppercase transition-all ${
                activeButtons["rb"]
                  ? "bg-green-500 text-black border-green-400 shadow-md"
                  : "bg-neutral-850 text-neutral-400 border-neutral-700 hover:bg-neutral-800"
              }`}
            >
              RB
            </button>

            {/* Left Analog Stick */}
            <div
              style={{
                transform: `translate(${axes[0] * 12}px, ${axes[1] * 12}px)`,
              }}
              onClick={() => pressVirtualButton("lsb")}
              className={`absolute left-[15%] top-[34%] w-14 h-14 rounded-full border-3 flex items-center justify-center cursor-pointer transition-transform duration-75 ${
                activeButtons["lsb"]
                  ? "bg-green-500 border-green-400 shadow-lg scale-90"
                  : "bg-neutral-950 border-neutral-700"
              }`}
            >
              <div className="w-8 h-8 rounded-full bg-neutral-900 border border-neutral-800 shadow flex items-center justify-center text-[10px] text-neutral-600 font-bold">
                LS
              </div>
            </div>

            {/* Right Analog Stick */}
            <div
              style={{
                transform: `translate(${axes[2] * 12}px, ${axes[3] * 12}px)`,
              }}
              onClick={() => pressVirtualButton("rsb")}
              className={`absolute right-[26%] top-[50%] w-14 h-14 rounded-full border-3 flex items-center justify-center cursor-pointer transition-transform duration-75 ${
                activeButtons["rsb"]
                  ? "bg-green-500 border-green-400 shadow-lg scale-90"
                  : "bg-neutral-950 border-neutral-700"
              }`}
            >
              <div className="w-8 h-8 rounded-full bg-neutral-900 border border-neutral-800 shadow flex items-center justify-center text-[10px] text-neutral-600 font-bold">
                RS
              </div>
            </div>

            {/* Action Buttons: A, B, X, Y */}
            <div className="absolute right-[12%] top-[26%] w-28 h-28 relative">
              {/* Y - Yellow */}
              <button
                onClick={() => pressVirtualButton("y")}
                className={`absolute top-0 left-[34px] w-10 h-10 rounded-full border font-black text-sm flex items-center justify-center transition-all ${
                  activeButtons["y"]
                    ? "bg-yellow-500 text-black border-yellow-400 scale-90 shadow-lg"
                    : "bg-[#2b2b1a] text-yellow-500 border-yellow-500/20 hover:bg-[#3d3d24]"
                }`}
              >
                Y
              </button>
              {/* X - Blue */}
              <button
                onClick={() => pressVirtualButton("x")}
                className={`absolute top-[34px] left-0 w-10 h-10 rounded-full border font-black text-sm flex items-center justify-center transition-all ${
                  activeButtons["x"]
                    ? "bg-blue-500 text-white border-blue-400 scale-90 shadow-lg"
                    : "bg-[#18233a] text-blue-400 border-blue-500/20 hover:bg-[#203152]"
                }`}
              >
                X
              </button>
              {/* B - Red */}
              <button
                onClick={() => pressVirtualButton("b")}
                className={`absolute top-[34px] right-0 w-10 h-10 rounded-full border font-black text-sm flex items-center justify-center transition-all ${
                  activeButtons["b"]
                    ? "bg-red-500 text-white border-red-400 scale-90 shadow-lg"
                    : "bg-[#331c1c] text-red-400 border-red-500/20 hover:bg-[#4a2626]"
                }`}
              >
                B
              </button>
              {/* A - Green */}
              <button
                onClick={() => pressVirtualButton("a")}
                className={`absolute bottom-0 left-[34px] w-10 h-10 rounded-full border font-black text-sm flex items-center justify-center transition-all ${
                  activeButtons["a"]
                    ? "bg-green-500 text-black border-green-400 scale-90 shadow-lg"
                    : "bg-[#183120] text-green-400 border-green-500/20 hover:bg-[#20452d]"
                }`}
              >
                A
              </button>
            </div>

            {/* D-PAD cross */}
            <div className="absolute left-[24%] bottom-[16%] w-24 h-24 relative">
              <button
                onClick={() => pressVirtualButton("up")}
                className={`absolute top-0 left-8 w-8 h-8 rounded border transition-all ${
                  activeButtons["up"]
                    ? "bg-green-500 text-black border-green-400 scale-95"
                    : "bg-neutral-950 text-neutral-400 border-neutral-850 hover:bg-neutral-900"
                }`}
              >
                ▲
              </button>
              <button
                onClick={() => pressVirtualButton("down")}
                className={`absolute bottom-0 left-8 w-8 h-8 rounded border transition-all ${
                  activeButtons["down"]
                    ? "bg-green-500 text-black border-green-400 scale-95"
                    : "bg-neutral-950 text-neutral-400 border-neutral-850 hover:bg-neutral-900"
                }`}
              >
                ▼
              </button>
              <button
                onClick={() => pressVirtualButton("left")}
                className={`absolute top-8 left-0 w-8 h-8 rounded border transition-all ${
                  activeButtons["left"]
                    ? "bg-green-500 text-black border-green-400 scale-95"
                    : "bg-neutral-950 text-neutral-400 border-neutral-850 hover:bg-neutral-900"
                }`}
              >
                ◀
              </button>
              <button
                onClick={() => pressVirtualButton("right")}
                className={`absolute top-8 right-0 w-8 h-8 rounded border transition-all ${
                  activeButtons["right"]
                    ? "bg-green-500 text-black border-green-400 scale-95"
                    : "bg-neutral-950 text-neutral-400 border-neutral-850 hover:bg-neutral-900"
                }`}
              >
                ▶
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Footer info guide */}
      <div className="h-12 bg-neutral-950 px-12 border-t border-neutral-900 flex items-center justify-between text-xs text-neutral-500 font-semibold">
        <div className="flex gap-6">
          <span className="flex items-center gap-1">
            <ShieldAlert className="w-4 h-4 text-neutral-600" />
            Compatível com padrão XInput / DirectInput no Google Chrome e Edge.
          </span>
        </div>
        <div>
          <button
            onClick={playCancel}
            className="px-3 py-1 bg-neutral-900 hover:bg-neutral-800 text-neutral-300 rounded text-[11px] font-bold border border-neutral-800"
          >
            Voltar ao Início
          </button>
        </div>
      </div>
    </div>
  );
};
