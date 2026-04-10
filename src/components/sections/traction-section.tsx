"use client";

import { Reveal } from "@/components/animate/reveal";
import { Card, CardContent } from "@/components/ui/card";

export function TractionSection() {
  return (
    <section className="py-20">
      <div className="mx-auto w-full max-w-6xl px-6">
        <Reveal>
          <h2 className="text-3xl font-semibold text-slate-900 md:text-5xl">
            Результаты и доверие рынка
          </h2>
        </Reveal>
        <Reveal delay={0.2} className="mt-10">
          <Card>
            <CardContent className="grid gap-6 md:grid-cols-2">
              <div>
                <p className="text-sm tracking-[0.2em] text-slate-500 uppercase">Доказано пилотом</p>
                <p className="mt-3 text-xl text-slate-900">
                  Пилот запущен с банком из топ-5 для повышения зрелости secure coding в
                  backend-командах.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {["SOC2 Ready", "Enterprise SSO", "Аналитика ролей", "Журналы аудита"].map((item) => (
                  <div
                    key={item}
                    className="rounded-lg border border-slate-300 bg-slate-50 px-4 py-3 text-center text-sm text-slate-700"
                  >
                    {item}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </Reveal>
      </div>
    </section>
  );
}
