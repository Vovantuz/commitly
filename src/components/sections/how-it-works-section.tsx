"use client";

import { Reveal, Stagger, StaggerItem } from "@/components/animate/reveal";
import { Card, CardContent } from "@/components/ui/card";

const steps = [
  "Разработчик получает реалистичную задачу по secure coding",
  "Находит уязвимость в коде, близком к production",
  "Исправляет код прямо в редакторе формата IDE",
  "Сразу видит результат проверки в изолированном sandbox",
];

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="py-20">
      <div className="mx-auto w-full max-w-6xl px-6">
        <Reveal>
          <h2 className="text-3xl font-semibold text-slate-900 md:text-5xl">Как это работает</h2>
        </Reveal>
        <Stagger className="mt-10 grid gap-5 md:grid-cols-2">
          {steps.map((step, i) => (
            <StaggerItem key={step}>
              <Card className="h-full">
                <CardContent className="flex items-start gap-4">
                  <span className="mt-1 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-blue-400/40 bg-blue-500/10 font-mono text-sm text-blue-300">
                    0{i + 1}
                  </span>
                  <p className="text-slate-700">{step}</p>
                </CardContent>
              </Card>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
