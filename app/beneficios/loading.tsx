export default function BeneficiosLoading() {
  return (
    <div className="min-h-screen bg-gray-50 animate-in fade-in duration-300">
      {/* Header Skeleton */}
      <header className="bg-[var(--brand-900)]">
        <nav className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="h-10 w-32 bg-white/10 rounded animate-pulse" />
            <div className="h-8 w-20 bg-white/10 rounded animate-pulse" />
          </div>
        </nav>
        <div className="container mx-auto px-4 py-10 md:py-14">
          <div className="max-w-3xl mx-auto text-center">
            <div className="h-8 w-40 bg-white/10 rounded-full mx-auto mb-6 animate-pulse" />
            <div className="h-12 w-80 bg-white/10 rounded mx-auto mb-4 animate-pulse" />
            <div className="h-6 w-96 bg-white/10 rounded mx-auto animate-pulse" />
          </div>
        </div>
      </header>

      {/* Content Skeleton */}
      <main className="container mx-auto px-4 py-8 md:py-12">
        {/* Search */}
        <div className="h-12 w-full max-w-md bg-gray-200 rounded-xl mb-8 animate-pulse" />
        
        {/* Filters */}
        <div className="flex gap-2 mb-8">
          {[1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="h-10 w-24 bg-gray-200 rounded-full animate-pulse" />
          ))}
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="bg-white rounded-2xl border-2 border-gray-200 overflow-hidden">
              <div className="h-36 bg-gray-200 animate-pulse" />
              <div className="p-5 space-y-3">
                <div className="h-5 w-20 bg-gray-200 rounded animate-pulse" />
                <div className="h-6 w-3/4 bg-gray-200 rounded animate-pulse" />
                <div className="h-4 w-1/2 bg-gray-200 rounded animate-pulse" />
                <div className="h-12 w-full bg-gray-200 rounded animate-pulse" />
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}

