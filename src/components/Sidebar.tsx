import { Bookmark, Box, ChevronRight, Grid, Home, Layers, Layout, Palette, Search, Sparkles } from 'lucide-react';

interface SidebarProps {
  search: string;
  onSearchChange: (v: string) => void;
  activeNav: 'home' | 'bookmarks' | 'creator';
  activeCategory: string;
  bookmarkCount: number;
  onSelectNav: (nav: 'home' | 'bookmarks' | 'creator') => void;
  onSelectCategory: (cat: string) => void;
  onOpenRegister: () => void;
}

export default function Sidebar({
  search,
  onSearchChange,
  activeNav,
  activeCategory,
  bookmarkCount,
  onSelectNav,
  onSelectCategory,
  onOpenRegister,
}: SidebarProps) {
  const categories = [
    { name: 'Components', icon: Box },
    { name: 'Themes', icon: Palette },
    { name: 'Templates', icon: Layout },
    { name: 'Apps', icon: Grid, isNew: true },
  ];

  return (
    <aside className="bg-[#0d0d10] border-r border-white/[0.08] w-full lg:w-60 shrink-0 flex flex-col justify-between p-3.5 lg:min-h-screen lg:sticky lg:top-0 lg:h-screen">
      <div className="space-y-4">
        <div className="flex items-center gap-2.5 px-1.5 pt-1">
          <div className="w-7 h-7 rounded-md bg-gradient-to-br from-indigo-500 to-blue-600 flex items-center justify-center">
            <Layers className="w-4 h-4 text-white" />
          </div>
          <span className="text-sm font-extrabold tracking-tight text-white">21ST</span>
          <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded bg-white/10 text-zinc-300">Prompts</span>
        </div>

        <div className="relative">
          <Search className="w-3.5 h-3.5 text-zinc-500 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search"
            className="w-full pl-8 pr-11 py-1.5 rounded-lg text-xs bg-zinc-900/90 border border-white/10 text-zinc-100 placeholder-zinc-500 focus:outline-none focus:border-indigo-500/60"
          />
          <span className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[10px] text-zinc-500 font-mono">⌘ K</span>
        </div>

        <nav className="space-y-0.5">
          <button
            type="button"
            onClick={() => onSelectNav('home')}
            className={`w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-xs font-medium transition ${
              activeNav === 'home' && activeCategory === 'All' ? 'bg-white/10 text-white' : 'text-zinc-400 hover:text-white hover:bg-white/5'
            }`}
          >
            <Home className="w-4 h-4" />
            <span>Home</span>
          </button>
        </nav>

        <div>
          <p className="px-2.5 mb-1.5 text-[11px] font-medium text-zinc-500">Explore</p>
          <div className="space-y-0.5">
            {categories.map(({ name, icon: Icon, isNew }) => (
              <button
                key={name}
                type="button"
                onClick={() => onSelectCategory(name)}
                className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-xs font-medium transition ${
                  activeCategory === name ? 'bg-white/10 text-white' : 'text-zinc-400 hover:text-white hover:bg-white/5'
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <Icon className="w-3.5 h-3.5" />
                  {name}
                </span>
                {isNew ? (
                  <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded bg-indigo-500/20 text-indigo-300">New</span>
                ) : (
                  <ChevronRight className="w-3 h-3 text-zinc-600" />
                )}
              </button>
            ))}
            <button
              type="button"
              onClick={() => onSelectNav('bookmarks')}
              className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-xs font-medium transition ${
                activeNav === 'bookmarks' ? 'bg-white/10 text-white' : 'text-zinc-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <span className="flex items-center gap-2.5">
                <Bookmark className="w-3.5 h-3.5" />
                Bookmarks
              </span>
              <span className="text-[10px] text-zinc-500">{bookmarkCount}</span>
            </button>
          </div>
        </div>

        <div>
          <p className="px-2.5 mb-1.5 text-[11px] font-medium text-zinc-500">Build</p>
          <button
            type="button"
            onClick={() => onSelectNav('creator')}
            className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-xs font-medium transition ${
              activeNav === 'creator' ? 'bg-white/10 text-white' : 'text-zinc-400 hover:text-white hover:bg-white/5'
            }`}
          >
            <span className="flex items-center gap-2.5">
              <Sparkles className="w-3.5 h-3.5" />
              Creator Studio
            </span>
            <ChevronRight className="w-3 h-3 text-zinc-600" />
          </button>
        </div>
      </div>

      <div className="hidden lg:block rounded-xl bg-zinc-900/90 border border-white/10 p-3.5 space-y-2.5">
        <span className="text-xs font-semibold text-white block">Creator Marketplace</span>
        <p className="text-[11px] text-zinc-400 leading-relaxed">
          Register your own 3D UI templates and charge for prompt + code access.
        </p>
        <button
          type="button"
          onClick={onOpenRegister}
          className="w-full py-2 rounded-lg text-xs font-semibold bg-blue-600 hover:bg-blue-500 text-white transition flex items-center justify-center gap-1"
        >
          <span>Register Template</span>
          <ChevronRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </aside>
  );
}
