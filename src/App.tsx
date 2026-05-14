/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useMemo, FormEvent } from 'react';
import { 
  CreditCard, 
  Plus, 
  TrendingUp, 
  User, 
  Trash2, 
  X, 
  ChevronRight,
  Settings2,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- Types ---

interface Card {
  id: string;
  name: string;
  owner: '나' | '남편';
  goal: number;
  current: number;
  benefit: string;
}

// --- Initial Data ---
const INITIAL_CARDS: Card[] = [
  { 
    id: '1', 
    owner: '나', 
    name: '현대 M포인트', 
    goal: 300000, 
    current: 150000, 
    benefit: '마트 5% 할인' 
  },
  { 
    id: '2', 
    owner: '남편', 
    name: '신한 Deep Dream', 
    goal: 500000, 
    current: 420000, 
    benefit: '주유 리터당 80원' 
  }
];

export default function App() {
  const [cards, setCards] = useState<Card[]>(() => {
    const saved = localStorage.getItem('my-cards-v2');
    return saved ? JSON.parse(saved) : INITIAL_CARDS;
  });
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [editingCard, setEditingCard] = useState<Card | null>(null);

  // Persistence
  useEffect(() => {
    localStorage.setItem('my-cards-v2', JSON.stringify(cards));
  }, [cards]);

  // Statistics
  const stats = useMemo(() => {
    const totalCurrent = cards.reduce((acc, c) => acc + c.current, 0);
    const totalGoal = cards.reduce((acc, c) => acc + c.goal, 0);
    const doneCount = cards.filter(c => c.current >= c.goal).length;
    return { totalCurrent, totalGoal, doneCount };
  }, [cards]);

  const updateCurrent = (id: string, amount: string) => {
    const val = amount === '' ? 0 : Number(amount);
    setCards(cards.map(card => 
      card.id === id ? { ...card, current: isNaN(val) ? card.current : val } : card
    ));
  };

  const handleAddOrEdit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const name = formData.get('name') as string;
    const owner = formData.get('owner') as '나' | '남편';
    const goal = Number(formData.get('goal'));
    const current = Number(formData.get('current'));
    const benefit = formData.get('benefit') as string;

    const newCard: Card = {
      id: editingCard?.id || Math.random().toString(36).substr(2, 9),
      name,
      owner,
      goal,
      current,
      benefit
    };

    if (editingCard) {
      setCards(cards.map(c => c.id === editingCard.id ? newCard : c));
    } else {
      setCards([...cards, newCard]);
    }
    setIsAddModalOpen(false);
    setEditingCard(null);
  };

  const deleteCard = (id: string) => {
    if (confirm('이 카드를 삭제하시겠습니까?')) {
      setCards(cards.filter(c => c.id !== id));
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 pb-20 font-sans">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md border-b border-slate-200 sticky top-0 z-30">
        <div className="max-w-2xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-slate-900 p-2 rounded-xl">
              <CreditCard className="w-5 h-5 text-white" />
            </div>
            <h1 className="font-bold text-lg tracking-tight">카드 실적 메이트</h1>
          </div>
          <button 
            id="add-card-btn"
            onClick={() => setIsAddModalOpen(true)}
            className="p-2.5 bg-slate-100 hover:bg-slate-200 rounded-full transition-all active:scale-95"
          >
            <Plus className="w-5 h-5 text-slate-600" />
          </button>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-6 py-8 space-y-8">
        {/* Dashboard Stats */}
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-2">달성 현황</span>
            <div className="flex items-baseline gap-1">
              <span className="text-3xl font-bold">{stats.doneCount}</span>
              <span className="text-slate-400 text-sm">/ {cards.length} 개</span>
            </div>
          </div>
          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-2">총 사용 금액</span>
            <div className="flex items-baseline gap-1">
              <span className="text-2xl font-bold text-slate-800">{stats.totalCurrent.toLocaleString()}원</span>
            </div>
          </div>
        </div>

        {/* Card List */}
        <section className="space-y-6">
          <div className="flex items-center justify-between px-2">
            <h2 className="font-bold text-slate-800 flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-slate-400" />
              카드별 실적 관리
            </h2>
          </div>

          <div className="space-y-4">
            <AnimatePresence mode="popLayout">
              {cards.map((card) => {
                const progress = Math.min((card.current / card.goal) * 100, 100);
                const isDone = progress >= 100;
                const isWife = card.owner === '나';

                return (
                  <motion.div
                    key={card.id}
                    layout
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className={`bg-white rounded-[32px] border-2 transition-all p-6 shadow-sm group relative overflow-hidden ${
                      isWife 
                        ? 'border-rose-100 hover:border-rose-300' 
                        : 'border-blue-100 hover:border-blue-300'
                    }`}
                  >
                    {/* Background Accent */}
                    <div className={`absolute top-0 right-0 w-32 h-32 opacity-5 rounded-full -mr-16 -mt-16 blur-2xl ${isWife ? 'bg-rose-500' : 'bg-blue-500'}`} />

                    <div className="flex justify-between items-start mb-4 relative z-10">
                      <div>
                        <div className="flex items-center gap-2 mb-2">
                          <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                            isWife ? 'bg-rose-50 text-rose-500' : 'bg-blue-50 text-blue-500'
                          }`}>
                            {card.owner}
                          </span>
                          <span className="text-xs font-semibold text-slate-400 flex items-center gap-1">
                            {card.benefit}
                          </span>
                        </div>
                        <h3 className="text-xl font-bold text-slate-800">{card.name}</h3>
                      </div>
                      <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button 
                          onClick={() => { setEditingCard(card); setIsAddModalOpen(true); }}
                          className="p-2 hover:bg-slate-50 rounded-xl text-slate-400 hover:text-slate-600 transition-colors"
                        >
                          <Settings2 className="w-4 h-4" />
                        </button>
                        <button 
                          onClick={() => deleteCard(card.id)}
                          className="p-2 hover:bg-red-50 rounded-xl text-slate-400 hover:text-red-500 transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    <div className="space-y-4 relative z-10">
                      <div>
                        <div className="flex justify-between items-end mb-2">
                          <div className="flex items-center gap-1">
                            <span className="text-sm font-bold text-slate-900">{card.current.toLocaleString()}원</span>
                            <span className="text-slate-300">/</span>
                            <span className="text-xs font-medium text-slate-400">{card.goal.toLocaleString()}원</span>
                          </div>
                          <span className={`text-xs font-bold ${isDone ? 'text-emerald-500' : 'text-slate-400'}`}>
                            {Math.floor(progress)}%
                          </span>
                        </div>
                        <div className="w-full bg-slate-100/80 h-3 rounded-full overflow-hidden">
                          <motion.div 
                            initial={{ width: 0 }}
                            animate={{ width: `${progress}%` }}
                            className={`h-full transition-all duration-700 rounded-full ${
                              isDone ? 'bg-emerald-400 shadow-[0_0_12px_rgba(52,211,153,0.4)]' : (isWife ? 'bg-rose-400' : 'bg-blue-400')
                            }`}
                          />
                        </div>
                      </div>

                      <div className="flex items-center gap-3 pt-2">
                        <div className="relative flex-1 group/input">
                          <input 
                            id={`input-${card.id}`}
                            type="number" 
                            placeholder="금액 업데이트"
                            className="w-full bg-slate-50 border border-slate-100 rounded-2xl py-3 px-4 text-sm outline-none focus:ring-2 focus:ring-slate-200 transition-all font-medium pr-10"
                            value={card.current || ''}
                            onChange={(e) => updateCurrent(card.id, e.target.value)}
                          />
                          <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] font-bold text-slate-300">WK</span>
                        </div>
                        <AnimatePresence>
                          {isDone ? (
                            <motion.div 
                              initial={{ scale: 0.8, opacity: 0 }}
                              animate={{ scale: 1, opacity: 1 }}
                              className="bg-emerald-50 text-emerald-600 p-3 rounded-2xl flex items-center gap-1.5"
                            >
                              <CheckCircle2 className="w-5 h-5" />
                              <span className="text-xs font-bold whitespace-nowrap">달성</span>
                            </motion.div>
                          ) : (
                            <div className="bg-slate-50 text-slate-300 p-3 rounded-2xl flex items-center gap-1.5 grayscale opacity-50">
                              <AlertCircle className="w-5 h-5" />
                              <span className="text-xs font-bold whitespace-nowrap">미달</span>
                            </div>
                          )}
                        </AnimatePresence>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>

            {cards.length === 0 && (
              <div className="text-center py-20 bg-slate-50 border-2 border-dashed border-slate-200 rounded-[32px] text-slate-400">
                <p className="font-medium">등록된 카드가 없습니다.</p>
                <button 
                  onClick={() => setIsAddModalOpen(true)}
                  className="mt-4 text-blue-500 font-bold hover:underline"
                >
                  첫 카드 추가하기
                </button>
              </div>
            )}
          </div>
        </section>
      </main>

      {/* Add/Edit Modal */}
      <AnimatePresence>
        {isAddModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => { setIsAddModalOpen(false); setEditingCard(null); }}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-white rounded-[40px] w-full max-w-sm p-8 relative z-10 shadow-2xl"
            >
              <div className="flex justify-between items-center mb-8">
                <h2 className="text-2xl font-bold text-slate-800">{editingCard ? '정보 수정' : '새 카드 등록'}</h2>
                <button 
                  onClick={() => { setIsAddModalOpen(false); setEditingCard(null); }} 
                  className="p-2 hover:bg-slate-100 rounded-full transition-colors"
                >
                  <X className="w-5 h-5 text-slate-400" />
                </button>
              </div>

              <form onSubmit={handleAddOrEdit} className="space-y-6">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest pl-1">카드 소유자</label>
                  <div className="grid grid-cols-2 gap-3">
                    {['나', '남편'].map((opt) => (
                      <label 
                        key={opt}
                        className={`cursor-pointer flex items-center justify-center gap-2 py-4 rounded-2xl border-2 transition-all font-bold text-sm ${
                          (editingCard?.owner || '나') === opt 
                            ? (opt === '나' ? 'border-rose-200 bg-rose-50 text-rose-500' : 'border-blue-200 bg-blue-50 text-blue-500')
                            : 'border-slate-100 bg-slate-50 text-slate-400 hover:border-slate-200'
                        }`}
                      >
                        <input 
                          type="radio" 
                          name="owner" 
                          value={opt} 
                          defaultChecked={(editingCard?.owner || '나') === opt}
                          className="hidden" 
                        />
                        <User className="w-4 h-4" />
                        {opt}
                      </label>
                    ))}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest pl-1">카드 이름</label>
                  <input 
                    name="name" 
                    defaultValue={editingCard?.name}
                    required 
                    autoFocus
                    className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl p-4 outline-none focus:border-slate-300 transition-all font-medium"
                    placeholder="예: 현대 M포인트"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest pl-1">목표 실적 (원)</label>
                    <input 
                      name="goal" 
                      type="number" 
                      defaultValue={editingCard?.goal}
                      required 
                      className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl p-4 outline-none focus:border-slate-300 transition-all font-medium text-sm"
                      placeholder="300000"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest pl-1">현재 사용액 (원)</label>
                    <input 
                      name="current" 
                      type="number" 
                      defaultValue={editingCard?.current}
                      required 
                      className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl p-4 outline-none focus:border-slate-300 transition-all font-medium text-sm"
                      placeholder="0"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest pl-1">대표 혜택</label>
                  <input 
                    name="benefit" 
                    defaultValue={editingCard?.benefit}
                    className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl p-4 outline-none focus:border-slate-300 transition-all font-medium text-sm"
                    placeholder="예: 마트 5% 할인"
                  />
                </div>

                <button 
                  type="submit"
                  className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold py-5 rounded-[24px] shadow-xl shadow-slate-200 transition-all hover:scale-[1.02] active:scale-95 mt-4"
                >
                  {editingCard ? '수정 완료' : '카드 추가하기'}
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <footer className="max-w-2xl mx-auto px-10 py-12 text-center">
        <div className="flex justify-center gap-1.5 mb-2">
          <div className="w-1.5 h-1.5 rounded-full bg-slate-200" />
          <div className="w-1.5 h-1.5 rounded-full bg-slate-200" />
          <div className="w-1.5 h-1.5 rounded-full bg-slate-200" />
        </div>
        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em]">
          All data is stored locally in your browser.
        </p>
      </footer>
    </div>
  );
}
