"use client";

import { motion } from "framer-motion";

import { Reveal } from "@/components/animate/reveal";
import { Card, CardContent } from "@/components/ui/card";

export function SolutionSection() {
  return (
    <section id="solution" className="py-20">
      <div className="mx-auto grid w-full max-w-6xl items-center gap-10 px-6 lg:grid-cols-2">
        <Reveal>
          <h2 className="text-3xl font-semibold text-slate-900 md:text-5xl">
            Тренировка в условиях реальной разработки
          </h2>
          <p className="mt-6 text-lg text-slate-600">
            Commitly превращает secure coding в устойчивый навык: реальный код, реальная среда и
            реальные последствия в безопасном sandbox.
          </p>
          <ul className="mt-8 space-y-3 text-slate-700">
            <li>Реальные кодовые базы с контекстом, близким к production</li>
            <li>Интерфейс в стиле IDE, привычный для разработчиков</li>
            <li>Мгновенная обратная связь после каждого исправления</li>
          </ul>
        </Reveal>
        <Reveal delay={0.2}>
          <Card className="relative overflow-hidden">
            <CardContent className="font-mono text-sm text-slate-800">
              <div className="mb-4 flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
                <span className="h-2.5 w-2.5 rounded-full bg-yellow-400" />
                <span className="h-2.5 w-2.5 rounded-full bg-green-400" />
                <span className="ml-3 text-xs text-slate-500">/services/payment/transfer.ts</span>
              </div>
              <p className="text-slate-500">if (isInternalUser(req.user)) {"{"}</p>
              <p className="pl-6 text-slate-800">transferAllFunds(req.body.amount)</p>
              <p className="text-slate-500">{"}"}</p>
              <p className="mt-4 text-blue-600">+ Добавить проверку роли и журнал аудита</p>
              <motion.span
                className="ml-1 inline-block h-4 w-2 bg-blue-400 align-middle"
                animate={{ opacity: [1, 0, 1] }}
                transition={{ duration: 1, repeat: Infinity }}
              />
            </CardContent>
          </Card>
        </Reveal>
      </div>
    </section>
  );
}
