
import React, { useState, useEffect } from 'react';
import { PageId } from './types';
import { Layout } from './components/Layout';
import { Home } from './components/Home';
import { Programs } from './components/Programs';
import { TrialForm } from './components/TrialForm';
import { Quiz } from './components/Quiz';
import { FAQ_ITEMS, REVIEWS } from './constants';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<PageId>(PageId.Home);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentPage]);

  const renderPage = () => {
    switch (currentPage) {
      case PageId.Home:
        return <Home onPageChange={setCurrentPage} />;
      case PageId.Programs:
        return <Programs onPageChange={setCurrentPage} />;
      case PageId.Quiz:
        return <Quiz onComplete={() => setCurrentPage(PageId.Trial)} />;
      case PageId.Method:
        return (
          <div className="py-24 animate-in fade-in duration-700 px-4 max-w-5xl mx-auto">
            <h1 className="text-6xl md:text-8xl font-black mb-16 text-center text-blue-900 tracking-tighter uppercase">Методика</h1>
            <div className="space-y-20 text-slate-700 leading-relaxed text-xl">
              <div className="flex flex-col md:flex-row gap-16 items-center">
                <div className="flex-1">
                  <h2 className="text-4xl font-black mb-6 text-blue-900 uppercase">Личный наставник</h2>
                  <p className="font-medium text-slate-500 italic">"В школе «Английский с улыбкой» вы не просто клиент, вы — партнер. Я лично контролирую каждый этап вашего обучения, гарантируя, что каждая минута урока приближает вас к цели."</p>
                  <p className="mt-6 font-bold text-red-600">— Елена Финке</p>
                </div>
                <div className="w-full md:w-80 h-96 bg-white rounded-[4rem] overflow-hidden shadow-2xl rotate-3">
                   <img src="https://picsum.photos/400/600?random=18" alt="Method" className="w-full h-full object-cover" />
                </div>
              </div>
              <div className="p-12 glass border-l-8 border-red-600 rounded-[3rem] premium-shadow">
                <h3 className="font-black text-3xl text-blue-900 mb-6 uppercase">Коммуникативный драйв</h3>
                <p className="text-slate-600">Мы отбросили всё лишнее. Грамматика учится через контекст, а не через таблицы. Вы начинаете имитировать живую речь носителей с первого дня. Это позволяет убрать барьер «всё понимаю, но не могу сказать» за 4-8 недель.</p>
              </div>
            </div>
          </div>
        );
      case PageId.Pricing:
        return (
          <div className="py-24 animate-in fade-in duration-700 px-4">
             <div className="max-w-7xl mx-auto">
                <h1 className="text-6xl md:text-8xl font-black mb-20 text-center text-blue-900 tracking-tighter uppercase">Пакеты обучения</h1>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                  {[
                    { type: 'Индивидуально', price: '1500 ₽', sub: 'За 60 минут', icon: '💎', best: false },
                    { type: 'Парный курс', price: '1000 ₽', sub: 'С человека', icon: '🤝', best: true },
                    { type: 'Мини-группа', price: '800 ₽', sub: '3–4 ученика', icon: '⚡', best: false },
                  ].map((item, idx) => (
                    <div key={idx} className={`p-12 rounded-[4rem] border-2 ${item.best ? 'border-red-600 bg-white scale-105 shadow-[0_40px_80px_-15px_rgba(220,38,38,0.2)]' : 'border-slate-100 bg-[#f8fafc] shadow-xl'} text-center flex flex-col items-center transition-all hover:translate-y-[-10px]`}>
                      {item.best && <div className="bg-red-600 text-white text-[10px] font-black uppercase py-1 px-6 rounded-full mb-6 tracking-widest">Бестселлер</div>}
                      <div className="text-6xl mb-8">{item.icon}</div>
                      <h3 className="text-3xl font-black text-blue-900 mb-4 uppercase tracking-tight">{item.type}</h3>
                      <div className="text-5xl font-black text-slate-900 mb-2">{item.price}</div>
                      <div className="text-sm font-bold text-slate-400 mb-12 uppercase tracking-widest">{item.sub}</div>
                      <button 
                        onClick={() => setCurrentPage(PageId.Trial)}
                        className={`w-full py-5 rounded-2xl font-black uppercase tracking-widest transition-all ${item.best ? 'bg-red-600 text-white shadow-xl hover:bg-blue-900' : 'bg-white text-blue-900 border-2 border-blue-900 hover:bg-blue-900 hover:text-white'}`}
                      >
                        Выбрать
                      </button>
                    </div>
                  ))}
                </div>
             </div>
          </div>
        );
      case PageId.Reviews:
        return (
          <div className="py-24 animate-in fade-in duration-700 px-4 max-w-7xl mx-auto">
            <h1 className="text-6xl md:text-8xl font-black mb-24 text-center text-blue-900 tracking-tighter uppercase">Голоса учеников</h1>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
              {REVIEWS.map((rev) => (
                <div key={rev.id} className="p-10 glass rounded-[3rem] premium-shadow hover:scale-105 transition-all">
                  <div className="flex items-center gap-6 mb-8">
                    <img src={rev.image} className="w-16 h-16 rounded-full border-4 border-white shadow-lg" />
                    <div>
                      <div className="font-black text-blue-900 text-lg uppercase tracking-tight">{rev.name}</div>
                      <div className="text-xs font-bold text-red-600 uppercase tracking-widest">{rev.date}</div>
                    </div>
                  </div>
                  <p className="text-slate-600 font-medium leading-relaxed italic text-lg">"{rev.text}"</p>
                </div>
              ))}
            </div>
          </div>
        );
      case PageId.Contacts:
        return (
          <div className="py-24 animate-in slide-in-from-right duration-700 px-4 max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-start">
              <div>
                <h1 className="text-6xl font-black text-blue-900 mb-10 tracking-tighter uppercase">Контакты</h1>
                <div className="space-y-12">
                  <div className="group flex items-center gap-8">
                    <div className="w-20 h-20 bg-blue-900 rounded-[2rem] flex items-center justify-center text-3xl shadow-2xl group-hover:bg-red-600 transition-all">📱</div>
                    <div>
                      <div className="font-black text-slate-400 uppercase text-xs tracking-[0.3em] mb-2">Написать нам</div>
                      <div className="text-3xl font-black text-blue-900">+7 (999) 000-00-00</div>
                    </div>
                  </div>
                  <div className="group flex items-center gap-8">
                    <div className="w-20 h-20 bg-red-600 rounded-[2rem] flex items-center justify-center text-3xl shadow-2xl group-hover:bg-blue-900 transition-all">📍</div>
                    <div>
                      <div className="font-black text-slate-400 uppercase text-xs tracking-[0.3em] mb-2">Локация</div>
                      <div className="text-xl font-black text-blue-900 uppercase">Обучение по всему миру</div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="glass p-12 md:p-16 rounded-[4rem] premium-shadow">
                <TrialForm />
              </div>
            </div>
          </div>
        );
      case PageId.Trial:
        return (
          <div className="py-24 animate-in zoom-in duration-700 px-4 max-w-4xl mx-auto text-center">
            <h1 className="text-6xl md:text-8xl font-black mb-10 text-blue-900 tracking-tighter uppercase leading-none">Пробный <br/><span className="text-red-600">урок</span></h1>
            <div className="glass p-12 md:p-20 rounded-[4rem] premium-shadow text-left">
              <TrialForm />
            </div>
          </div>
        );
      default:
        return <Home onPageChange={setCurrentPage} />;
    }
  };

  return (
    <Layout currentPage={currentPage} onPageChange={setCurrentPage}>
      {renderPage()}
    </Layout>
  );
};

export default App;
