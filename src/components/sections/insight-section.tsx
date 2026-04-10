"use client";

import { Reveal } from "@/components/animate/reveal";

export function InsightSection() {
  return (
    <section className="py-20">
      <div className="mx-auto w-full max-w-5xl px-6">
        <Reveal>
          <blockquote className="border-l-2 border-blue-500 pl-6 text-2xl leading-relaxed text-slate-900 md:text-4xl">
            «Курсы не делают разработчиков сильнее. Сильнее делает практика.
            <span className="mt-2 block text-slate-600">
              Знания остаются теорией, пока инженеры не решают реальные уязвимости в условиях,
              близких к рабочим».
            </span>
          </blockquote>
        </Reveal>
      </div>
    </section>
  );
}
