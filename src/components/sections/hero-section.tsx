"use client";

import { motion } from "framer-motion";

import { Reveal, Stagger, StaggerItem } from "@/components/animate/reveal";
import { Button } from "@/components/ui/button";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden pt-36 pb-20">
      <div className="hero-grid absolute inset-0 -z-20 opacity-60" />
      <motion.div
        className="absolute inset-0 -z-10"
        animate={{ backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
        transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
        style={{
          background:
            "radial-gradient(circle at 20% 20%, rgba(59,130,246,0.2), transparent 35%), radial-gradient(circle at 80% 80%, rgba(139,92,246,0.2), transparent 35%)",
          backgroundSize: "200% 200%",
        }}
      />
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-6">
        <Reveal>
          <p className="font-mono text-sm tracking-[0.2em] text-blue-700">
            ПЛАТФОРМА ДЛЯ ПРАКТИКИ SECURE CODING
          </p>
        </Reveal>
        <Stagger className="max-w-4xl">
          <StaggerItem>
            <h1 className="text-4xl leading-[1.05] font-semibold text-slate-900 md:text-6xl">
              Ваши разработчики знают, как учиться.
              <br />
              Но умеют ли применять знания?
            </h1>
          </StaggerItem>
          <StaggerItem className="mt-6 max-w-2xl text-lg text-slate-600">
            Commitly тренирует secure coding на реальных задачах в среде формата IDE: разработчик
            находит уязвимость, исправляет код и сразу видит влияние изменений на безопасность.
          </StaggerItem>
        </Stagger>
        <Reveal className="flex flex-wrap gap-4" delay={0.2}>
          <Button size="lg">Запросить пилот</Button>
          <Button size="lg" variant="ghost">
            Посмотреть, как это работает
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
