import React, { useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Menu,
  X,
  Image as ImageIcon,
  Quote,
  Scale,
  Lightbulb,
} from 'lucide-react';
import { chapters } from './data/chapters';

const App = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const chapter = chapters[currentIndex];
  const chapterImage = `/images/chapter-${currentIndex + 1}.png`;

  const next = () => {
    if (currentIndex < chapters.length - 1) {
      setCurrentIndex(currentIndex + 1);
      window.scrollTo(0, 0);
    }
  };

  const prev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
      window.scrollTo(0, 0);
    }
  };

  return (
    <div className="min-h-screen bg-[#FDFCFB] text-slate-900 font-sans selection:bg-amber-100">
      {/* Sidebar Overlay */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-40 lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Sidebar Navigation */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-80 bg-white border-r border-stone-200 transform transition-transform duration-300 ease-in-out ${
          isSidebarOpen ? 'translate-x-0' : '-translate-x-full'
        } lg:translate-x-0 shadow-sm`}
      >
        <div className="flex flex-col h-full">
          <div className="p-8 border-b border-stone-100 bg-stone-50/50 relative">
            <h2 className="text-lg font-serif font-black uppercase tracking-tighter text-slate-800">
              Денежные Ловушки
            </h2>
            <p className="text-[10px] text-amber-700 font-bold tracking-[0.2em] mt-1">
              ЖЕНИС КАМИНОВ
            </p>
            <button
              onClick={() => setIsSidebarOpen(false)}
              className="lg:hidden absolute top-6 right-6 p-2 hover:bg-stone-100 rounded-full"
              aria-label="Закрыть меню"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
          <nav className="flex-1 overflow-y-auto p-4 space-y-1 scrollbar-hide">
            {chapters.map((ch, idx) => (
              <button
                key={ch.id}
                onClick={() => {
                  setCurrentIndex(idx);
                  setIsSidebarOpen(false);
                }}
                className={`w-full text-left p-4 rounded-xl transition-all flex items-center gap-3 ${
                  idx === currentIndex
                    ? 'bg-amber-50 text-amber-900 font-semibold shadow-inner'
                    : 'hover:bg-stone-50 text-slate-500'
                }`}
              >
                <span
                  className={idx === currentIndex ? 'text-amber-600' : 'text-slate-300'}
                >
                  {ch.icon}
                </span>
                <span className="text-xs font-medium truncate uppercase tracking-wide">
                  {ch.title}
                </span>
              </button>
            ))}
          </nav>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="lg:pl-80 flex flex-col min-h-screen">
        <header className="sticky top-0 z-30 bg-white/90 backdrop-blur-md border-b border-stone-200">
          <div className="px-8 h-20 flex items-center justify-between">
            <button
              onClick={() => setIsSidebarOpen(true)}
              className="lg:hidden p-2 hover:bg-stone-100 rounded-lg"
              aria-label="Открыть меню"
            >
              <Menu className="w-5 h-5 text-slate-600" />
            </button>
            <div className="hidden lg:flex items-center gap-3 text-slate-400 text-[10px] font-black uppercase tracking-[0.3em]">
              <span className="text-amber-600">Глава {currentIndex + 1}</span>
              <span className="h-4 w-px bg-stone-200" />
              <span>{chapter.title}</span>
            </div>
            <Scale className="w-5 h-5 text-amber-600/50" />
          </div>
        </header>

        <main className="flex-1 max-w-4xl mx-auto w-full px-8 py-16 md:py-24">
          <article className="animate-fade-in">
            <div className="mb-16">
              <div className="flex items-center gap-4 mb-4">
                <span className="h-px w-12 bg-amber-500" />
                <span className="text-xs font-black uppercase tracking-[0.4em] text-amber-600">
                  Schema Therapy Insight
                </span>
              </div>
              <h1 className="text-4xl md:text-6xl font-serif font-black text-slate-900 leading-tight mb-8">
                {chapter.title}
              </h1>
            </div>

            {/* Metaphorical Image Section */}
            <div className="relative aspect-[16/9] w-full mb-20 rounded-[2.5rem] overflow-hidden bg-stone-100 shadow-[0_32px_64px_-16px_rgba(0,0,0,0.1)] border-8 border-white">
              <img
                src={chapterImage}
                alt={chapter.title}
                className="w-full h-full object-cover animate-zoom-in"
                onError={(e) => {
                  e.target.style.display = 'none';
                  const fallback = e.target.nextElementSibling;
                  if (fallback) fallback.classList.remove('hidden');
                }}
              />
              <div className="absolute inset-0 hidden flex items-center justify-center bg-stone-50">
                <ImageIcon className="w-12 h-12 text-stone-200" />
              </div>
            </div>

            {/* Content Section */}
            <div className="space-y-20">
              {chapter.sections.map((section, sIdx) => (
                <section
                  key={sIdx}
                  className={
                    section.isExample
                      ? 'bg-stone-100/50 p-10 md:p-14 rounded-[3rem] border border-stone-200/50 relative overflow-hidden'
                      : ''
                  }
                >
                  {section.isExample && (
                    <div className="absolute top-0 right-0 p-8 text-stone-200">
                      <Quote className="w-16 h-16" />
                    </div>
                  )}
                  {section.subtitle && (
                    <div className="flex items-center gap-4 mb-8">
                      <h3 className="text-xs uppercase font-black tracking-[0.25em] text-slate-800">
                        {section.subtitle}
                      </h3>
                      <div className="h-px flex-1 bg-stone-100" />
                    </div>
                  )}
                  <div className="space-y-8">
                    {section.content.map((p, pIdx) => (
                      <p
                        key={pIdx}
                        className={`text-xl md:text-2xl leading-relaxed text-slate-800 ${
                          section.isExample
                            ? 'font-serif italic text-slate-700 relative z-10'
                            : 'font-serif'
                        }`}
                      >
                        {p}
                      </p>
                    ))}
                  </div>
                </section>
              ))}

              {/* Therapeutic Reflection Block */}
              {chapter.reflection && (
                <section className="mt-16 bg-slate-900 text-white p-12 rounded-[3.5rem] shadow-2xl relative">
                  <div className="absolute top-8 left-12 flex items-center gap-2 opacity-50">
                    <Lightbulb className="w-5 h-5 text-amber-400" />
                    <span className="text-[10px] uppercase font-black tracking-[0.4em]">
                      Терапевтический анализ
                    </span>
                  </div>
                  <p className="mt-8 text-xl md:text-2xl font-medium leading-relaxed italic opacity-95 text-center md:text-left border-l-4 border-amber-500 pl-8">
                    {chapter.reflection}
                  </p>
                </section>
              )}
            </div>
          </article>

          {/* Navigation Controls */}
          <nav className="mt-32 pt-12 border-t border-stone-200 flex flex-col sm:flex-row items-center justify-between gap-10">
            <button
              onClick={prev}
              disabled={currentIndex === 0}
              className={`group flex items-center gap-6 px-8 py-6 rounded-3xl transition-all ${
                currentIndex === 0
                  ? 'opacity-20 grayscale cursor-not-allowed'
                  : 'hover:bg-white hover:shadow-xl text-slate-600 border border-transparent hover:border-stone-100'
              }`}
            >
              <div className="p-3 bg-stone-100 rounded-xl group-hover:scale-110 transition-transform">
                <ChevronLeft className="w-6 h-6" />
              </div>
              <div className="text-left hidden sm:block">
                <span className="block text-[10px] uppercase font-black text-slate-400 tracking-tighter">
                  Предыдущая ловушка
                </span>
                <span className="font-bold text-lg">Назад</span>
              </div>
            </button>

            <div className="text-slate-400 text-xs font-black uppercase tracking-[0.4em] bg-white px-8 py-3 rounded-full border border-stone-100 shadow-sm">
              {currentIndex + 1} / {chapters.length}
            </div>

            <button
              onClick={next}
              disabled={currentIndex === chapters.length - 1}
              className={`group flex items-center gap-6 px-12 py-6 rounded-3xl transition-all ${
                currentIndex === chapters.length - 1
                  ? 'opacity-20 grayscale cursor-not-allowed'
                  : 'bg-slate-900 text-white hover:bg-black shadow-2xl hover:-translate-y-1'
              }`}
            >
              <div className="text-right hidden sm:block">
                <span className="block text-[10px] uppercase font-black text-white/40 tracking-tighter">
                  Следующая ловушка
                </span>
                <span className="font-bold text-lg">Продолжить</span>
              </div>
              <div className="p-3 bg-white/10 rounded-xl group-hover:scale-110 transition-transform">
                <ChevronRight className="w-6 h-6 text-white" />
              </div>
            </button>
          </nav>
        </main>

        <footer className="py-20 bg-stone-50 border-t border-stone-100 text-center">
          <div className="max-w-xs mx-auto mb-6 h-px bg-stone-200" />
          <p className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400 px-6 leading-loose">
            Денежные Ловушки · Автор: Женис Каминов
            <br />
            Научно-психотерапевтическое руководство
          </p>
        </footer>
      </div>
    </div>
  );
};

export default App;
