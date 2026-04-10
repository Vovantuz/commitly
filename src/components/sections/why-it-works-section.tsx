"use client";

import { Reveal, Stagger, StaggerItem } from "@/components/animate/reveal";

const points = [
  "Практическое обучение, повторяющее рабочие процессы разработчиков",
  "Высокая вовлеченность за счет механики задач и прогресса",
  "Коммуникация на языке инженерных команд",
  "Измеримый рост компетенций в secure coding",
];

export function WhyItWorksSection() {
  return (
    <section className="py-20">
      <div className="mx-auto w-full max-w-6xl px-6">
        <Reveal>
          <h2 className="text-3xl font-semibold text-slate-900 md:text-5xl">
            Почему это работает
          </h2>
        </Reveal>
        <Stagger className="mt-10 space-y-4">
          {points.map((point) => (
            <StaggerItem
              key={point}
              className="rounded-xl border border-slate-300 bg-white px-5 py-4 text-slate-700"
            >
              {point}
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
