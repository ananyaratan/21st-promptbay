import { Sparkles } from 'lucide-react';

interface HeroBannerProps {
  onExplore: () => void;
  onSell: () => void;
}

export default function HeroBanner({ onExplore, onSell }: HeroBannerProps) {
  return (
    <section className="relative rounded-2xl overflow-hidden border border-white/10 bg-zinc-950 min-h-[320px] sm:min-h-[360px] flex items-end p-6 sm:p-8">
      <video
        src="https://cdn.21st.dev/assets/mirror/21/21a77eac28eacbb7e142016eefeaa0b4a766619e51113629a3bc6df6af066c0f.mp4"
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        className="absolute inset-0 w-full h-full object-cover opacity-80 pointer-events-none"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#09090b] via-[#09090b]/80 to-transparent pointer-events-none" />
      <div className="relative z-10 max-w-xl space-y-3">
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-indigo-500/20 text-indigo-300 border border-indigo-400/30">
          <Sparkles className="w-3 h-3" />
          3D UI &amp; Prompt Marketplace
        </span>
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white leading-tight">
          Copy 3D prompts. Build faster. Sell your templates.
        </h1>
        <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
          Browse interactive 3D components ready for ChatGPT, Cursor, and v0—or register your own templates in Creator Studio and charge for access.
        </p>
        <div className="flex flex-wrap items-center gap-2.5 pt-1">
          <button
            type="button"
            onClick={onExplore}
            className="px-4 py-2 rounded-lg text-xs font-semibold bg-white text-zinc-950 hover:bg-zinc-200 transition"
          >
            Explore 3D Prompts
          </button>
          <button
            type="button"
            onClick={onSell}
            className="px-4 py-2 rounded-lg text-xs font-semibold bg-white/10 hover:bg-white/15 text-white border border-white/15 backdrop-blur transition"
          >
            Register &amp; Sell Template
          </button>
        </div>
      </div>
    </section>
  );
}
