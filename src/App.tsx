import { motion, AnimatePresence } from 'motion/react';
import { Heart, Coins, Trophy, Timer, Calculator, RefreshCw, ChevronRight } from 'lucide-react';
import React, { useState, useEffect, useCallback } from 'react';
import { GameState, PlayerStats, Question, LevelTheme } from './types';
import { generateQuestion } from './utils/mathGenerator';
import { XiaoSuanBot } from './components/XiaoSuanBot';

const LEVEL_THEMES: LevelTheme[] = [
  { name: '加法森林', color: 'bg-emerald-500', bgGradient: 'from-emerald-50 to-emerald-100', icon: '🌲' },
  { name: '倍数峡谷', color: 'bg-blue-500', bgGradient: 'from-blue-50 to-blue-100', icon: '⛰️' },
  { name: '差值沙漠', color: 'bg-orange-500', bgGradient: 'from-orange-50 to-orange-100', icon: '🏜️' },
  { name: '数字机械城', color: 'bg-indigo-500', bgGradient: 'from-indigo-50 to-indigo-100', icon: '🌆' },
  { name: '终极智慧神殿', color: 'bg-purple-600', bgGradient: 'from-purple-50 to-purple-100', icon: '🏛️' },
];

export default function App() {
  const [gameState, setGameState] = useState<GameState>('START');
  const [stats, setStats] = useState<PlayerStats>({
    score: 0,
    hearts: 3,
    level: 1,
    coins: 0,
    correctCount: 0,
    accuracy: 0
  });
  const [currentQuestion, setCurrentQuestion] = useState<Question | null>(null);
  const [timeLeft, setTimeLeft] = useState(60);
  const [botEmotion, setBotEmotion] = useState<'happy' | 'thinking' | 'sad' | 'surprised'>('thinking');
  const [showHint, setShowHint] = useState(false);
  const [combo, setCombo] = useState(0);

  const theme = LEVEL_THEMES[Math.min(Math.floor((stats.level - 1) / 3), LEVEL_THEMES.length - 1)];

  const nextQuestion = useCallback(() => {
    const q = generateQuestion(stats.level);
    setCurrentQuestion(q);
    setShowHint(false);
    setBotEmotion('thinking');
  }, [stats.level]);

  useEffect(() => {
    if (gameState === 'PLAYING' && timeLeft > 0) {
      const timer = setInterval(() => setTimeLeft(prev => prev - 1), 1000);
      return () => clearInterval(timer);
    } else if (timeLeft === 0 && gameState === 'PLAYING') {
      setGameState('RESULT');
    }
  }, [gameState, timeLeft]);

  const startGame = () => {
    setStats({
      score: 0,
      hearts: 3,
      level: 1,
      coins: 0,
      correctCount: 0,
      accuracy: 0
    });
    setTimeLeft(60);
    setCombo(0);
    setGameState('PLAYING');
    nextQuestion();
  };

  const handleAnswer = (selected: number) => {
    if (!currentQuestion) return;

    if (selected === currentQuestion.answer) {
      // Right
      const points = 100 + combo * 10;
      setStats(prev => ({
        ...prev,
        score: prev.score + points,
        coins: prev.coins + 5,
        correctCount: prev.correctCount + 1,
        level: prev.correctCount % 3 === 2 ? prev.level + 1 : prev.level
      }));
      setCombo(prev => prev + 1);
      setBotEmotion('happy');
      
      setTimeout(() => {
        nextQuestion();
      }, 1000);
    } else {
      // Wrong
      setStats(prev => ({ ...prev, hearts: prev.hearts - 1 }));
      setCombo(0);
      setBotEmotion('sad');
      setShowHint(true);
      
      if (stats.hearts <= 1) {
        setTimeout(() => setGameState('RESULT'), 1000);
      }
    }
  };

  return (
    <div className={`min-h-screen ${theme.bgGradient} font-sans text-gray-800 p-4 flex flex-col items-center justify-center transition-colors duration-1000`}>
      
      {/* Start Screen */}
      <AnimatePresence>
        {gameState === 'START' && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="max-w-md w-full bg-white/80 backdrop-blur-md p-8 rounded-3xl shadow-2xl border-4 border-blue-400 text-center"
          >
            <div className="flex justify-center mb-6">
              <XiaoSuanBot emotion="happy" />
            </div>
            <h1 className="text-4xl font-black text-blue-600 mb-2 font-mono tracking-tight">和差倍数学大冒险</h1>
            <p className="text-gray-600 mb-8 font-medium">帮助小算Bot修复数字星球的能量系统！</p>
            
            <div className="grid grid-cols-2 gap-4 mb-8">
              <div className="bg-emerald-50 p-3 rounded-2xl border border-emerald-100 italic text-sm text-emerald-700">
                "两个数的和是10，差是2，它们是多少？"
              </div>
              <div className="bg-blue-50 p-3 rounded-2xl border border-blue-100 italic text-sm text-blue-700">
                "A是B的3倍，一共20个，各有多少？"
              </div>
            </div>

            <button 
              onClick={startGame}
              className="group relative w-full bg-blue-500 hover:bg-blue-600 text-white font-bold py-4 rounded-2xl transition-all shadow-lg hover:shadow-blue-200 active:scale-95 text-xl"
            >
              踏上征途
            </button>
            <div className="mt-4 text-xs text-gray-400 font-mono">适合 3~6 年级学生 · 逻辑与探索</div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Playing Screen */}
      <AnimatePresence>
        {gameState === 'PLAYING' && currentQuestion && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="max-w-2xl w-full flex flex-col gap-6"
          >
            {/* HUD */}
            <div className="flex items-center justify-between bg-white/90 p-4 rounded-2xl shadow-lg border-2 border-white">
              <div className="flex items-center gap-4">
                <div className="flex gap-1">
                  {[...Array(3)].map((_, i) => (
                    <motion.div 
                      key={i} 
                      animate={{ scale: i < stats.hearts ? 1 : 0.8, opacity: i < stats.hearts ? 1 : 0.3 }}
                    >
                      <Heart className={i < stats.hearts ? "fill-red-500 text-red-500" : "text-gray-300"} />
                    </motion.div>
                  )) }
                </div>
                <div className="h-8 w-px bg-gray-200" />
                <div className="flex items-center gap-1 text-orange-500 font-bold">
                  <Coins size={20} />
                  <span>{stats.coins}</span>
                </div>
              </div>

              <div className="flex items-center gap-6">
                 <div className="flex items-center gap-2 px-4 py-1 bg-blue-100 text-blue-600 rounded-full font-bold">
                   <Timer size={18} />
                   <span className={timeLeft < 10 ? "text-red-500 animate-pulse" : ""}>{timeLeft}s</span>
                 </div>
                 <div className="flex items-center gap-2 font-black text-indigo-600">
                   <Trophy size={20} />
                   <span>{stats.score}</span>
                 </div>
              </div>
            </div>

            {/* Level Info */}
            <div className="flex items-center gap-3 bg-white/50 px-4 py-2 rounded-full w-fit mx-auto border border-white/50">
              <span className="text-2xl">{theme.icon}</span>
              <span className="font-bold text-gray-700">{theme.name} 第{stats.level}阶段</span>
              {combo > 1 && (
                <motion.span 
                  initial={{ scale: 0 }} animate={{ scale: 1 }}
                  className="bg-orange-500 text-white px-2 py-0.5 rounded text-xs animate-bounce"
                >
                  {combo}连击!
                </motion.span>
              )}
            </div>

            {/* Main Stage */}
            <div className="flex flex-col md:flex-row gap-8 items-center bg-white/70 p-8 rounded-[40px] shadow-xl border-4 border-white relative overflow-hidden">
               {/* Background Elements */}
               <div className="absolute top-0 right-0 p-4 opacity-10 rotate-12">
                 <Calculator size={120} />
               </div>

               <div className="flex-shrink-0 z-10">
                 <XiaoSuanBot emotion={botEmotion} />
               </div>

               <div className="flex-grow z-10">
                 <div className="bg-gray-800 text-white p-6 rounded-3xl rounded-tl-none relative shadow-lg">
                    {/* Speech Bubble Arrow */}
                    <div className="absolute -left-3 top-0 w-6 h-6 bg-gray-800 rotate-45" />
                    <p className="text-xl leading-relaxed font-medium">
                      {currentQuestion.text}
                    </p>
                 </div>
                 
                 <AnimatePresence>
                   {showHint && (
                     <motion.div 
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        className="mt-4 bg-orange-100 text-orange-700 p-3 rounded-xl border border-orange-200 text-sm font-medium"
                     >
                       {currentQuestion.hint}
                     </motion.div>
                   )}
                 </AnimatePresence>

                 <div className="grid grid-cols-2 gap-4 mt-8">
                   {currentQuestion.options.map((opt, idx) => (
                     <motion.button
                       key={currentQuestion.id + idx}
                       whileHover={{ scale: 1.05 }}
                       whileTap={{ scale: 0.95 }}
                       onClick={() => handleAnswer(opt)}
                       className="bg-white hover:bg-blue-50 py-4 rounded-2xl shadow-md border-2 border-transparent hover:border-blue-400 text-2xl font-black text-blue-600 transition-all"
                     >
                       {opt}
                     </motion.button>
                   ))}
                 </div>
               </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Result Screen */}
      <AnimatePresence>
        {gameState === 'RESULT' && (
          <motion.div 
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="max-w-md w-full bg-white p-8 rounded-3xl shadow-2xl text-center border-b-8 border-gray-200"
          >
            <div className="w-24 h-24 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Trophy size={48} className="text-blue-500" />
            </div>
            <h2 className="text-3xl font-black mb-2">大冒险结束！</h2>
            <div className="text-gray-500 mb-8">数字星球的能量核心恢复了 {(stats.score/10).toFixed(0)}%</div>

            <div className="grid grid-cols-2 gap-4 mb-8">
               <div className="bg-gray-50 p-4 rounded-2xl">
                 <div className="text-xs text-gray-400 uppercase font-bold mb-1">最终得分</div>
                 <div className="text-2xl font-black text-blue-600">{stats.score}</div>
               </div>
               <div className="bg-gray-50 p-4 rounded-2xl">
                 <div className="text-xs text-gray-400 uppercase font-bold mb-1">正确数量</div>
                 <div className="text-2xl font-black text-emerald-500">{stats.correctCount}</div>
               </div>
               <div className="bg-gray-50 p-4 rounded-2xl col-span-2">
                 <div className="text-xs text-gray-400 uppercase font-bold mb-1">冒险等级</div>
                 <div className="text-xl font-black text-indigo-600">
                    {stats.level < 3 ? '和差小达人' : stats.level < 6 ? '倍数大师' : '数字冒险王'}
                 </div>
               </div>
            </div>

            <button 
              onClick={startGame}
              className="w-full bg-blue-500 hover:bg-blue-600 text-white font-bold py-4 rounded-2xl flex items-center justify-center gap-2 transition-all shadow-lg active:scale-95"
            >
              <RefreshCw size={20} />
              再来一次
            </button>
            <button 
              onClick={() => setGameState('START')}
              className="w-full mt-3 bg-gray-100 hover:bg-gray-200 text-gray-600 font-bold py-4 rounded-2xl transition-all"
            >
              回到主页
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <footer className="fixed bottom-4 text-xs text-gray-400 font-mono flex items-center gap-2">
        <span>© {new Date().getFullYear()} 数字星球探索局</span>
        <span>•</span>
        <span>数学能量状态: 稳定</span>
      </footer>
    </div>
  );
}
