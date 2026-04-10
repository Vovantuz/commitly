"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

import { cn } from "@/lib/utils";

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b transition-all duration-300",
        scrolled
          ? "border-slate-200 bg-white/85 backdrop-blur-xl"
          : "border-transparent bg-transparent",
      )}
    >
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-6">
        <Link href="/" className="font-mono text-base font-semibold tracking-widest text-slate-900">
          COMMITLY<span className="text-blue-400">_</span>
        </Link>
        <nav className="hidden items-center gap-8 text-sm text-slate-600 md:flex">
          <a href="#solution" className="hover:text-slate-900">
            Продукт
          </a>
          <a href="#how-it-works" className="hover:text-slate-900">
            Как это работает
          </a>
          <a href="#features" className="hover:text-slate-900">
            Возможности
          </a>
        </nav>
        <a
          href="#cta"
          className="rounded-md border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-800 transition hover:border-blue-300 hover:bg-blue-50"
        >
          Запросить пилот
        </a>
      </div>
    </header>
  );
}
