import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Trophy, Award, CheckCircle2, Sparkles, Gift, Flame, ArrowRight, X } from "lucide-react";
import { Profile } from "../types";
import { xboxSound } from "../sound";

interface RewardsModalProps {
  isOpen: boolean;
  onClose: () => void;
  profile: Profile;
  onClaimPoints: (points: number) => void;
}

export const RewardsModal: React.FC<RewardsModalProps> = ({
  isOpen,
  onClose,
  profile,
  onClaimPoints
}) => {
  const [claimedQuests, setClaimedQuests] = useState<number[]>([]);
  const [userPoints, setUserPoints] = useState(1450);

  if (!isOpen) return null;

  const quests = [
    { id: 1, title: "Ligar o Xbox Series X", points: 50, category: "Diário", completed: true, game: "Sistema" },
    { id: 2, title: "Jogar 30m de Forza Horizon 5", points: 100, category: "Semanal", completed: true, game: "Forza Horizon 5" },
    { id: 3, title: "Obter uma conquista em Halo Infinite", points: 250, category: "Especial Game Pass", completed: false, game: "Halo Infinite" },
    { id: 4, title: "Explorar 3 jogos na Xbox Store", points: 75, category: "Diário", completed: true, game: "Store" }
  ];

  const claim = (id: number, pts: number) => {
    if (claimedQuests.includes(id)) return;
    xboxSound.playAchievementSound();
    setClaimedQuests((prev) => [...prev, id]);
    setUserPoints((prev) => prev + pts);
    onClaimPoints(pts);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-6 select-none">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-black/80 backdrop-blur-md"
        />

        <motion.div
          initial={{ scale: 0.9, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.9, opacity: 0, y: 20 }}
          className="relative w-full max-w-2xl bg-[#121316] border border-neutral-800 rounded-3xl p-7 shadow-[0_25px_60px_rgba(0,0,0,0.9)] text-white overflow-hidden z-10"
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b border-neutral-800/80 pb-5">
            <div className="flex items-center gap-3.5">
              <div className="w-11 h-11 rounded-2xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400 shadow-[0_0_20px_rgba(245,158,11,0.3)]">
                <Trophy className="w-6 h-6" />
              </div>
              <div>
                <h2 className="text-xl font-black text-white leading-tight">Xbox Rewards & Conquistas</h2>
                <p className="text-xs text-neutral-400 font-bold mt-0.5">Complete missões diárias e troque por cartões presente</p>
              </div>
            </div>

            <button
              onClick={onClose}
              className="p-2 rounded-full hover:bg-neutral-800 text-neutral-400 hover:text-white transition-colors cursor-pointer"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Points Overview Banner */}
          <div className="my-6 bg-gradient-to-r from-amber-950/60 via-neutral-900 to-neutral-900 border border-amber-500/30 p-5 rounded-2xl flex items-center justify-between">
            <div>
              <span className="text-[10px] font-black uppercase tracking-widest text-amber-400 block mb-1">
                Saldo de Pontos Rewards
              </span>
              <div className="text-3xl font-black text-white flex items-center gap-2">
                <span>{userPoints.toLocaleString()}</span>
                <span className="text-xs font-bold text-amber-400 bg-amber-950/80 border border-amber-800/50 px-2.5 py-1 rounded-md">
                  PTS
                </span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="text-right">
                <span className="text-[10px] text-neutral-400 font-bold block">Gamerscore Total</span>
                <span className="text-sm font-black text-green-400">{profile.gamerscore.toLocaleString()} G</span>
              </div>
            </div>
          </div>

          {/* Active Quests */}
          <div className="space-y-3">
            <h3 className="text-xs font-black uppercase tracking-widest text-neutral-400 mb-2">
              Missões Disponíveis de Hoje
            </h3>

            {quests.map((q) => {
              const isClaimed = claimedQuests.includes(q.id);
              return (
                <div
                  key={q.id}
                  className="bg-neutral-900/90 border border-neutral-800 p-4 rounded-2xl flex items-center justify-between hover:border-neutral-700 transition-all"
                >
                  <div className="flex items-center gap-3.5">
                    <div className={`w-9 h-9 rounded-xl flex items-center justify-center font-black ${
                      q.completed ? "bg-green-950 text-green-400 border border-green-800/50" : "bg-neutral-800 text-neutral-500"
                    }`}>
                      {q.completed ? <CheckCircle2 className="w-5 h-5" /> : <Flame className="w-5 h-5 text-amber-500" />}
                    </div>
                    <div>
                      <h4 className="text-sm font-black text-white">{q.title}</h4>
                      <p className="text-[10px] text-neutral-400 font-semibold mt-0.5">
                        {q.category} • {q.game}
                      </p>
                    </div>
                  </div>

                  <div>
                    {isClaimed ? (
                      <span className="text-xs font-bold text-green-400 bg-green-950/80 border border-green-800/50 px-3.5 py-1.5 rounded-xl flex items-center gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        Resgatado
                      </span>
                    ) : q.completed ? (
                      <button
                        onClick={() => claim(q.id, q.points)}
                        className="bg-amber-500 hover:bg-amber-400 text-black font-black text-xs px-4 py-2 rounded-xl transition-all shadow-[0_0_15px_rgba(245,158,11,0.4)] cursor-pointer flex items-center gap-1.5"
                      >
                        <Sparkles className="w-3.5 h-3.5 fill-black" />
                        Resgatar +{q.points} PTS
                      </button>
                    ) : (
                      <span className="text-xs font-bold text-neutral-500 bg-neutral-800/60 px-3.5 py-1.5 rounded-xl">
                        Em Progresso (+{q.points})
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
