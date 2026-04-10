"use client";

import { motion } from "framer-motion";

import { Reveal, Stagger, StaggerItem } from "@/components/animate/reveal";
import { Card, CardContent } from "@/components/ui/card";

const features = [
  "Реальные приложения",
  "Редактируемый код",
  "Мгновенная валидация",
  "Подсказки в чате (AI)",
  "Запуск в sandbox",
];

export function FeaturesSection() {
  return (
    <section id="features" className="py-20">
      <div className="mx-auto w-full max-w-6xl px-6">
        <Reveal>
          <h2 className="text-3xl font-semibold text-slate-900 md:text-5xl">
            Возможности продукта
          </h2>
        </Reveal>
        <Stagger className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <StaggerItem key={feature}>
              <motion.div whileHover={{ y: -6 }} transition={{ duration: 0.25 }}>
                <Card className="group h-full transition duration-300 hover:border-blue-400/40 hover:shadow-[0_0_40px_rgba(59,130,246,0.16)]">
                  <CardContent>
                    <p className="text-lg font-medium text-slate-900">{feature}</p>
                    <p className="mt-3 text-sm text-slate-600">
                      Создано для практики secure coding в рабочих сценариях, а не для пассивного
                      просмотра контента.
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
