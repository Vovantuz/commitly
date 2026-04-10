"use client";

import { Reveal } from "@/components/animate/reveal";
import { Button } from "@/components/ui/button";

export function CtaSection() {
  return (
    <section id="cta" className="py-24">
      <div className="mx-auto w-full max-w-5xl px-6">
        <Reveal className="rounded-2xl border border-blue-500/30 bg-gradient-to-r from-blue-500/10 to-violet-500/10 p-10 text-center">
          <h2 className="text-3xl font-semibold text-slate-900 md:text-5xl">
            Посмотрите, как Commitly работает в вашей команде
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-slate-600">
            Закройте разрыв между знаниями и реальными задачами. Превратите secure coding в
            ежедневную привычку.
          </p>
          <div className="mt-8">
            <Button size="lg">Запросить пилот</Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
