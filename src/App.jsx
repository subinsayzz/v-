import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, ChevronLeft, ArrowRight, Check, X, Plus, Lock, Rocket, ShieldCheck, TrendingUp, Zap, Diamond, Layers, Crown, Sparkles, Smartphone, MessageCircle, Heart, Star, Bot, Store, CheckCircle2, Building2, ShoppingBag } from 'lucide-react';
import { slides } from './slidesData';
import './index.css';

// --- ANIMATION VARIANTS ---
const slideVariants = {
  enter: (direction) => ({
    x: direction > 0 ? 1000 : -1000,
    opacity: 0
  }),
  center: {
    zIndex: 1,
    x: 0,
    opacity: 1
  },
  exit: (direction) => ({
    zIndex: 0,
    x: direction < 0 ? 1000 : -1000,
    opacity: 0
  })
};

const contentVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (custom) => ({
    opacity: 1,
    y: 0,
    transition: { delay: custom * 0.1, duration: 0.5, ease: "easeOut" }
  })
};

// --- LAYOUT COMPONENTS ---

const Header = ({ title, subtitle, slideIndex, totalSlides }) => (
  <div className="w-full flex justify-between items-start mb-6 md:mb-10 border-b border-gray-200 pb-4 md:pb-6">
    <div>
      <motion.h4
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="text-accent uppercase tracking-[0.2em] text-xs md:text-sm font-bold mb-2 font-body"
      >
        {subtitle}
      </motion.h4>
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="text-3xl md:text-5xl lg:text-6xl font-black text-primary leading-[0.9] font-heading uppercase"
      >
        {title}
      </motion.h2>
    </div>
    <div className="text-right hidden md:block">
      <div className="text-gray-300 font-black text-xl tracking-tighter font-heading">
        OPPORTUNITY<span className="text-accent">.</span>
      </div>
      <div className="text-gray-400 text-xs font-mono mt-1">
        {slideIndex + 1} / {totalSlides}
      </div>
    </div>
  </div>
);

const TitleSlide = ({ slide }) => (
  <div className="flex flex-col items-center justify-center h-full text-center space-y-6 md:space-y-8 p-4">
    <motion.div
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      className="p-6 bg-accent/10 rounded-full mb-4 ring-1 ring-accent/30 text-accent"
    >
      {slide.icon ? <slide.icon size={64} /> : <Store size={64} />}
    </motion.div>

    <motion.h1
      initial={{ y: 20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="text-4xl md:text-7xl lg:text-8xl font-heading font-black text-primary leading-[0.9] uppercase tracking-tight"
    >
      {slide.title}
    </motion.h1>

    <motion.h3
      initial={{ y: 20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.2 }}
      className="text-lg md:text-2xl text-gray-600 font-body font-light tracking-widest uppercase"
    >
      {slide.subtitle}
    </motion.h3>

    <div className="h-px w-24 bg-accent my-8" />

    <motion.p
      initial={{ y: 20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.3 }}
      className="text-base md:text-xl max-w-2xl text-gray-500 font-body"
    >
      {slide.tagline}
    </motion.p>
  </div>
);

const ComparisonSlide = ({ slide }) => (
  <div className="flex flex-col h-full">
    {slide.mainIdea && (
      <div className="text-xl md:text-2xl text-gray-500 mb-8 font-light text-center max-w-4xl mx-auto">{slide.mainIdea}</div>
    )}

    <div className="grid md:grid-cols-2 gap-6 md:gap-8 flex-1 overflow-visible">
      {/* Left Column */}
      <motion.div
        initial={{ x: -30, opacity: 0 }} animate={{ x: 0, opacity: 1 }}
        className="bg-gray-50 rounded-[32px] p-8 border border-gray-200 flex flex-col relative overflow-hidden group hover:bg-white hover:shadow-lg transition-all"
      >
        <div className="inline-block px-3 py-1 bg-gray-200 rounded-lg text-[10px] font-bold uppercase tracking-[0.2em] text-gray-600 mb-8 self-start">
          {slide.col1Title}
        </div>
        <ul className="space-y-4 flex-1 relative z-10">
          {slide.col1.map((item, i) => (
            <motion.li
              key={i}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              className="text-gray-500 text-lg font-medium flex items-start gap-4"
            >
              <div className="w-1.5 h-1.5 rounded-full bg-gray-400 mt-2.5 flex-shrink-0" />
              <span className="leading-relaxed">{item}</span>
            </motion.li>
          ))}
        </ul>
      </motion.div>

      {/* Right Column */}
      <motion.div
        initial={{ x: 30, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.2 }}
        className="bg-white rounded-[32px] p-8 border border-accent/20 flex flex-col relative overflow-hidden group shadow-xl shadow-accent/5"
      >
        <div className="absolute top-0 right-0 p-32 bg-accent/5 blur-[100px] rounded-full pointer-events-none" />
        <div className="inline-block px-3 py-1 bg-accent/10 rounded-lg text-[10px] font-bold uppercase tracking-[0.2em] text-accent mb-8 self-start">
          {slide.col2Title}
        </div>
        <ul className="space-y-4 relative z-10 flex-1">
          {slide.col2.map((item, i) => (
            <motion.li
              key={i}
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 + (i * 0.1) }}
              className="text-primary text-xl font-medium flex items-start gap-4"
            >
              <div className="w-1.5 h-1.5 rounded-full bg-accent mt-2.5 flex-shrink-0" />
              <span className="leading-relaxed">{item}</span>
            </motion.li>
          ))}
        </ul>
      </motion.div>
    </div>

    {slide.conclusion && (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="mt-8 text-center"
      >
        <div className="inline-block bg-white border border-gray-100 rounded-xl px-8 py-4 text-gray-600 text-base md:text-lg leading-relaxed shadow-lg">
          {slide.conclusion}
        </div>
      </motion.div>
    )}
  </div>
);

const Columns3Slide = ({ slide }) => (
  <div className="h-full flex flex-col justify-center">
    {slide.mainIdea && <div className="text-xl text-gray-500 mb-8 text-center">{slide.mainIdea}</div>}
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 h-full items-stretch">
      {slide.columns.map((col, i) => (
        <motion.div
          key={i}
          custom={i}
          variants={contentVariants}
          initial="hidden"
          animate="visible"
          className="bg-white border border-gray-100 p-6 rounded-2xl flex flex-col hover:shadow-xl transition-all h-full"
        >
          <h3 className="text-xl font-bold text-accent mb-6 pb-2 border-b border-gray-100">{col.title}</h3>
          <ul className="space-y-3 flex-1">
            {col.points.map((p, j) => (
              <li key={j} className="flex items-start gap-3 text-sm text-gray-600">
                <span className="mt-1.5 w-1.5 h-1.5 bg-accent/30 rounded-full flex-shrink-0" />
                {p}
              </li>
            ))}
          </ul>
        </motion.div>
      ))}
    </div>
  </div>
);

const GridCardsSlide = ({ slide }) => (
  <div className="h-full flex flex-col justify-center">
    {slide.mainIdea && <div className="text-xl text-gray-500 mb-10 text-center">{slide.mainIdea}</div>}
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {slide.items.map((item, i) => (
        <motion.div
          key={i}
          custom={i}
          variants={contentVariants}
          initial="hidden"
          animate="visible"
          className="bg-white border border-gray-100 p-8 rounded-2xl hover:shadow-lg hover:border-accent/30 transition-all group flex flex-col items-center text-center"
        >
          <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center text-accent mb-6 group-hover:scale-110 transition-transform">
            {item.icon ? <item.icon size={32} /> : <Zap size={32} />}
          </div>
          <h3 className="text-xl font-bold text-primary mb-3">{item.title}</h3>
          <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
        </motion.div>
      ))}
    </div>
  </div>
);

const SplitTableSlide = ({ slide }) => (
  <div className="h-full flex flex-col">
    {slide.vision && (
      <div className="text-lg text-gray-600 mb-8 text-center italic border-l-4 border-accent pl-4 bg-gray-50 py-2 rounded-r-lg max-w-4xl mx-auto">
        "{slide.vision}"
      </div>
    )}
    <div className="grid md:grid-cols-2 gap-8 flex-1">
      {/* Left: Table */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="bg-white border border-gray-100 rounded-3xl p-8 shadow-sm flex flex-col justify-center"
      >
        <h4 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-6">Investment & Returns</h4>
        <div className="space-y-4">
          {slide.tableData.map((row, i) => (
            <div key={i} className="flex justify-between items-center py-3 border-b border-gray-50 last:border-0">
              <span className="text-gray-600 font-medium">{row.label}</span>
              <span className="text-primary font-bold text-lg">{row.value}</span>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Right: Benefits */}
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-accent text-white rounded-3xl p-8 shadow-lg flex flex-col justify-center relative overflow-hidden"
      >
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />
        <h4 className="text-sm font-bold text-white/70 uppercase tracking-widest mb-6 relative z-10">{slide.rightContent.title}</h4>
        <ul className="space-y-4 mb-8 relative z-10">
          {slide.rightContent.points.map((p, i) => (
            <li key={i} className="flex items-start gap-3 text-lg">
              <CheckCircle2 className="mt-1 flex-shrink-0 text-highlight" size={20} />
              <span>{p}</span>
            </li>
          ))}
        </ul>
        {slide.rightContent.callout && (
          <div className="bg-white/10 p-4 rounded-xl text-sm font-medium border border-white/20 relative z-10">
            {slide.rightContent.callout}
          </div>
        )}
      </motion.div>
    </div>
  </div>
);

const TableSlide = ({ slide }) => (
  <div className="h-full flex flex-col justify-center overflow-auto">
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100"
    >
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="bg-accent text-white">
            {slide.headers.map((h, i) => (
              <th key={i} className="p-4 md:p-6 font-bold uppercase tracking-wider text-xs md:text-sm border-r border-white/10 last:border-0">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100">
          {slide.rows.map((row, i) => (
            <tr key={i} className="hover:bg-gray-50 transition-colors">
              {row.map((cell, j) => (
                <td key={j} className={`p-4 md:p-6 text-sm md:text-base ${j === 0 ? 'font-bold text-primary' : 'text-gray-600'}`}>
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </motion.div>
    {slide.footer && (
      <div className="mt-8 text-center text-accent font-medium bg-accent/5 py-3 px-6 rounded-full self-center border border-accent/20">
        {slide.footer}
      </div>
    )}
  </div>
);

const WaterfallSlide = ({ slide }) => (
  <div className="h-full flex flex-col items-center justify-center">
    <div className="w-full max-w-2xl space-y-2">
      {slide.steps.map((step, i) => (
        <React.Fragment key={i}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.15 }}
            className={`p-6 rounded-2xl border flex justify-between items-center relative z-10 ${step.highlight ? 'bg-accent text-white border-accent shadow-lg scale-105' : 'bg-white border-gray-200 text-gray-700'}`}
          >
            <span className={`font-medium ${step.highlight ? 'text-lg' : 'text-base'}`}>{step.label}</span>
            <span className={`font-bold ${step.highlight ? 'text-2xl' : 'text-xl'}`}>{step.value}</span>
          </motion.div>
          {i < slide.steps.length - 1 && (
            <motion.div
              initial={{ height: 0 }}
              animate={{ height: 24 }}
              transition={{ delay: i * 0.15 + 0.1 }}
              className="w-0.5 bg-gray-300 mx-auto"
            />
          )}
        </React.Fragment>
      ))}
    </div>
    {slide.note && (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="mt-12 text-gray-500 text-sm font-mono bg-gray-100 px-4 py-2 rounded-lg"
      >
        {slide.note}
      </motion.div>
    )}
  </div>
);

const FinalCtaSlide = ({ slide }) => (
  <div className="h-full flex flex-col items-center justify-center text-center">
    <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="mb-8 p-8 bg-accent/10 rounded-full text-accent ring-1 ring-accent/30">
      {slide.icon ? <slide.icon size={80} /> : <Check size={80} />}
    </motion.div>

    <h2 className="text-5xl md:text-7xl font-black text-primary font-heading uppercase tracking-tight mb-6">{slide.title}</h2>

    <div className="text-xl md:text-2xl text-gray-600 font-light mb-12 max-w-2xl leading-relaxed">
      {slide.tagline}
    </div>

    <div className="flex flex-col gap-4 items-center mb-12">
      {slide.points.map((p, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 + (i * 0.1) }}
          className="text-gray-500 font-mono text-sm tracking-widest uppercase flex items-center gap-2"
        >
          <CheckCircle2 size={16} className="text-accent" /> {p}
        </motion.div>
      ))}
    </div>

    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className="px-12 py-5 bg-accent text-white font-black uppercase tracking-widest text-lg rounded-full shadow-lg hover:shadow-xl transition-all"
    >
      {slide.ctaText}
    </motion.button>
  </div>
);

// --- MAIN APP ---

function App() {
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  const nextSlide = () => {
    if (currentSlideIndex < slides.length - 1) {
      setDirection(1);
      setCurrentSlideIndex(prev => prev + 1);
    }
  };

  const prevSlide = () => {
    if (currentSlideIndex > 0) {
      setDirection(-1);
      setCurrentSlideIndex(prev => prev - 1);
    }
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowRight') nextSlide();
      if (e.key === 'ArrowLeft') prevSlide();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentSlideIndex]);

  const currentSlide = slides[currentSlideIndex];

  return (
    <div className="w-screen h-screen bg-bg text-gray-800 overflow-hidden relative selection:bg-accent selection:text-white">
      {/* Background Ambience (Light/Clean) */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
        <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-accent/5 rounded-full blur-[150px]" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-pink-100/40 rounded-full blur-[150px]" />
        <div className="absolute top-0 left-0 w-full h-full bg-white/50 backdrop-blur-[1px]" />
      </div>

      <div className="relative z-10 w-full h-full flex flex-col p-4 md:p-8 lg:p-12 max-w-[1600px] mx-auto">
        <Header
          title={currentSlide.title}
          subtitle={currentSlide.subtitle}
          slideIndex={currentSlideIndex}
          totalSlides={slides.length}
        />

        <div className="flex-1 w-full relative">
          <AnimatePresence initial={false} custom={direction} mode="wait">
            <motion.div
              key={currentSlide.id}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{
                x: { type: "spring", stiffness: 300, damping: 30 },
                opacity: { duration: 0.2 }
              }}
              className="absolute inset-0 w-full h-full"
            >
              {currentSlide.type === 'title' && <TitleSlide slide={currentSlide} />}
              {currentSlide.type === 'comparison' && <ComparisonSlide slide={currentSlide} />}
              {currentSlide.type === 'columns-3' && <Columns3Slide slide={currentSlide} />}
              {currentSlide.type === 'grid-cards' && <GridCardsSlide slide={currentSlide} />}
              {currentSlide.type === 'split-table' && <SplitTableSlide slide={currentSlide} />}
              {currentSlide.type === 'table' && <TableSlide slide={currentSlide} />}
              {currentSlide.type === 'waterfall' && <WaterfallSlide slide={currentSlide} />}
              {currentSlide.type === 'final-cta' && <FinalCtaSlide slide={currentSlide} />}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Navigation Controls */}
        <div className="absolute bottom-8 right-8 flex gap-4 z-50">
          <button
            onClick={prevSlide}
            disabled={currentSlideIndex === 0}
            className="p-3 rounded-full bg-white border border-gray-200 hover:bg-gray-50 shadow-sm disabled:opacity-30 disabled:cursor-not-allowed transition-all text-gray-700"
          >
            <ChevronLeft size={24} />
          </button>
          <button
            onClick={nextSlide}
            disabled={currentSlideIndex === slides.length - 1}
            className="p-3 rounded-full bg-accent text-white hover:bg-accent/90 shadow-lg transition-all"
          >
            <ChevronRight size={24} />
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;
