export default function Loading() {
  return (
    <div className="fixed inset-0 bg-[var(--brand-900)] z-50 flex items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        {/* Logo pulse */}
        <div className="w-16 h-16 rounded-2xl bg-white/10 animate-pulse" />
        
        {/* Loading bar */}
        <div className="w-32 h-1 bg-white/10 rounded-full overflow-hidden">
          <div className="h-full bg-white/60 rounded-full animate-loading-bar" />
        </div>
      </div>
    </div>
  );
}

