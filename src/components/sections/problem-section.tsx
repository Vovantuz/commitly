"use client";

import { CountUp } from "@/components/animate/count-up";
import { Reveal, Stagger, StaggerItem } from "@/components/animate/reveal";
import { Card, CardContent } from "@/components/ui/card";

const stats = [
  { value: 64, text: "компаний отмечают нехватку сильных навыков secure coding" },
  { value: 75, text: "видят разрыв между обучением и реальными рабочими задачами" },
];

export function ProblemSection() {
  return (
    <section className="py-20">
      <div className="mx-auto w-full max-w-6xl px-6">
        <Reveal>
          <h2 className="text-3xl font-semibold text-slate-900 md:text-5xl">
            Разрыв в обучении реален
          </h2>
        </Reveal>
        <Stagger className="mt-10 grid gap-6 md:grid-cols-2">
          {stats.map((item) => (
            <StaggerItem key={item.value}>
              <Card className="h-full">
                <CardContent>
                  <div className="text-5xl font-semibold text-slate-900">
                    <CountUp value={item.value} suffix="%" />
                  </div>
                  <p className="mt-4 text-slate-600">{item.text}</p>
                </CardContent>
              </Card>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
