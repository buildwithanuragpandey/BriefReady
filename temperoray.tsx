<header className="border-b border-zinc-200 bg-white/90 backdrop-blur-sm sticky top-0 z-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-teal-700 text-white flex items-center justify-center font-semibold text-sm">
              BR
            </div>
            <span className="font-semibold text-base tracking-tight text-zinc-900">
              BriefReady
            </span>
          </div>
          <button
            type="button"
            onClick={onStartAnalyzing}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-teal-700 text-white text-sm font-medium hover:bg-teal-800 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 cursor-pointer"
          >
            Open Workspace
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </header>


//&**********************************

     {/* Header */}
      <header className="border-b border-zinc-200/80 bg-white/80 backdrop-blur-md sticky top-0 z-20 transition-all">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5 group cursor-pointer select-none">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-teal-600 to-emerald-700 text-white flex items-center justify-center font-bold text-sm shadow-sm shadow-teal-700/20 ring-1 ring-teal-500/30 transition-all duration-300 group-hover:scale-105 group-hover:-rotate-3 group-hover:shadow-md group-hover:shadow-teal-600/30">
              BR
            </div>
            <div className="flex items-center gap-1.5">
              <span className="font-bold text-lg tracking-tight text-zinc-900 transition-colors duration-200 group-hover:text-teal-800">
                BriefReady
              </span>
              <span className="hidden sm:inline-block w-1.5 h-1.5 rounded-full bg-teal-500 animate-pulse" />
            </div>
          </div>
          <button
            type="button"
            onClick={onStartAnalyzing}
            className="group relative inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-teal-700 to-teal-600 text-white text-sm font-semibold shadow-sm hover:from-teal-800 hover:to-teal-700 hover:-translate-y-0.5 hover:shadow-[0_8px_20px_-4px_rgba(13,148,136,0.45)] active:translate-y-0 transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 cursor-pointer"
          >
            <span>Open Workspace</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
          </button>
        </div>
      </header>



// final cta 

<section className="border-t border-zinc-200 py-16">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div>
              <h2 className="text-xl sm:text-2xl font-semibold text-zinc-900">
                Ready to review your first client request?
              </h2>
              <p className="mt-1.5 text-sm text-zinc-600">
                Never silently convert an assumption into a confirmed requirement.
              </p>
            </div>
            <button
              type="button"
              onClick={onStartAnalyzing}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-teal-700 text-white text-sm font-semibold hover:bg-teal-800 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 cursor-pointer shrink-0"
            >
              Start analyzing
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </section>
      </main>



      // button 

       <button
              type="button"
              onClick={onStartAnalyzing}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-teal-700 text-white text-sm font-semibold hover:bg-teal-800 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 cursor-pointer shrink-0"
            >
              Start analyzing
              <ArrowRight className="w-4 h-4" />
            </button>