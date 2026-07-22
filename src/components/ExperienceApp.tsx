"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import { experience, slides } from "@/lib/content";
import { defaultProgress, loadProgress, saveProgress, type Progress } from "@/lib/progress";

export function ExperienceApp() {
  const [progress, setProgress] = useState<Progress>(defaultProgress);
  const [loaded, setLoaded] = useState(false);
  const current = slides[progress.currentSlide] ?? slides[0];
  const percent = Math.round(((progress.currentSlide + 1) / slides.length) * 100);
  const selectedAnswer = progress.quizAnswers[current.id];
  const isLast = progress.currentSlide === slides.length - 1;

  useEffect(() => {
    loadProgress().then((stored) => {
      setProgress({ ...stored, currentSlide: Math.min(stored.currentSlide, slides.length - 1) });
      setLoaded(true);
    });
  }, []);

  useEffect(() => {
    if (loaded) saveProgress(progress);
  }, [loaded, progress]);

  const completedCount = useMemo(() => new Set(progress.completedSlides).size, [progress.completedSlides]);

  function updateProgress(next: Partial<Progress>) {
    setProgress((prev) => ({ ...prev, ...next }));
  }

  function go(delta: number) {
    const next = Math.min(Math.max(progress.currentSlide + delta, 0), slides.length - 1);
    updateProgress({ currentSlide: next });
  }

  function completeAndNext() {
    const completedSlides = Array.from(new Set([...progress.completedSlides, current.id]));
    setProgress((prev) => ({
      ...prev,
      completedSlides,
      currentSlide: isLast ? 0 : prev.currentSlide + 1
    }));
  }

  function answerQuiz(index: number) {
    setProgress((prev) => ({
      ...prev,
      completedSlides: Array.from(new Set([...prev.completedSlides, current.id])),
      quizAnswers: { ...prev.quizAnswers, [current.id]: index }
    }));
  }

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-md flex-col px-4 pb-28 pt-4 sm:max-w-lg">
      <header className="sticky top-0 z-20 -mx-4 bg-white/70 px-4 pb-3 pt-3 backdrop-blur-2xl">
        <div className="rounded-[2rem] bg-agro-900 p-4 text-white shadow-soft">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-agro-100">{experience.brand}</p>
              <h1 className="mt-1 text-xl font-bold">Aprenda no ritmo do campo</h1>
            </div>
            <div className="grid h-12 w-12 place-items-center rounded-2xl bg-white/15 text-2xl">🌱</div>
          </div>
          <p className="mt-3 text-sm leading-5 text-agro-50">{experience.subtitle}</p>
          <div className="mt-4 h-3 overflow-hidden rounded-full bg-white/20">
            <motion.div className="h-full rounded-full bg-white" animate={{ width: `${percent}%` }} />
          </div>
          <div className="mt-2 flex justify-between text-xs text-agro-100">
            <span>{percent}% concluído</span>
            <span>{completedCount}/{slides.length} telas vistas</span>
          </div>
        </div>
      </header>

      <section className="mt-4 flex-1">
        <AnimatePresence mode="wait">
          <motion.article
            key={current.id}
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -16, scale: 0.98 }}
            transition={{ duration: 0.28, ease: "easeOut" }}
            className="min-h-[58vh] rounded-[2rem] border border-white bg-white/85 p-5 shadow-soft backdrop-blur"
          >
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-agro-700">{current.kicker}</p>
            <h2 className="mt-3 text-3xl font-black leading-tight tracking-tight text-agro-900">{current.title}</h2>
            <p className="mt-4 text-base leading-7 text-slate-600">{current.body}</p>

            {current.image && (
              <div className="mt-6 overflow-hidden rounded-3xl bg-agro-50 p-4">
                <Image src={current.image} alt="Ilustração do módulo" width={520} height={320} className="h-auto w-full" priority />
              </div>
            )}

            {current.videoUrl && (
              <div className="mt-6 overflow-hidden rounded-3xl bg-black shadow-soft">
                <iframe className="aspect-video w-full" src={current.videoUrl} title={current.title} allowFullScreen />
              </div>
            )}

            {current.document && (
              <a className="mt-6 flex items-center justify-between rounded-3xl border border-agro-100 bg-agro-50 p-4 font-bold text-agro-900" href={current.document.url} target="_blank">
                <span>📄 {current.document.label}</span>
                <span aria-hidden>↗</span>
              </a>
            )}

            {current.quiz && (
              <div className="mt-6 space-y-3">
                {current.quiz.options.map((option, index) => {
                  const picked = selectedAnswer === index;
                  const correct = current.quiz?.answer === index;
                  return (
                    <button
                      key={option}
                      onClick={() => answerQuiz(index)}
                      className={`w-full rounded-2xl border p-4 text-left font-semibold transition ${
                        picked ? (correct ? "border-agro-500 bg-agro-50 text-agro-900" : "border-red-300 bg-red-50 text-red-900") : "border-slate-200 bg-white text-slate-700"
                      }`}
                    >
                      {option}
                    </button>
                  );
                })}
                {selectedAnswer !== undefined && <p className="rounded-2xl bg-slate-50 p-4 text-sm text-slate-600">{current.quiz.explanation}</p>}
              </div>
            )}
          </motion.article>
        </AnimatePresence>
      </section>

      <nav className="safe-bottom fixed inset-x-0 bottom-0 z-30 mx-auto max-w-md border-t border-slate-200 bg-white/85 px-4 pt-3 backdrop-blur-2xl sm:max-w-lg">
        <div className="grid grid-cols-[0.8fr_1.2fr] gap-3">
          <button onClick={() => go(-1)} disabled={progress.currentSlide === 0} className="rounded-2xl border border-slate-200 px-4 py-4 font-bold text-slate-600 disabled:opacity-40">Voltar</button>
          <button onClick={completeAndNext} className="rounded-2xl bg-agro-700 px-4 py-4 font-black text-white shadow-soft active:scale-[0.98]">
            {isLast ? "Revisar jornada" : "Continuar"}
          </button>
        </div>
      </nav>
    </main>
  );
}
