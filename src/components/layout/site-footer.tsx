export function SiteFooter() {
  return (
    <footer className="border-t border-slate-200 py-8">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 text-sm text-slate-500">
        <p>© {new Date().getFullYear()} Commitly</p>
        <p className="font-mono">secure coding, ежедневно в практике</p>
      </div>
    </footer>
  );
}
