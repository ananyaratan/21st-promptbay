import { useMemo, useRef, useState } from 'react';
import { Bookmark, CheckCircle2, Copy, Gem, Lock, MoreVertical, X } from 'lucide-react';
import Sidebar from './components/Sidebar';
import HeroBanner from './components/HeroBanner';
import ThreeScenePreview from './components/ThreeScenePreview';
import { INITIAL_TEMPLATES, TemplateItem } from './data/templates';

export default function App() {
  const [items, setItems] = useState<TemplateItem[]>(INITIAL_TEMPLATES);
  const [bookmarks, setBookmarks] = useState<string[]>([]);
  const [unlocked, setUnlocked] = useState<string[]>([]);
  const [nav, setNav] = useState<'home' | 'bookmarks' | 'creator'>('home');
  const [category, setCategory] = useState<string>('All');
  const [priceFilter, setPriceFilter] = useState<'all' | 'free' | 'paid'>('all');
  const [search, setSearch] = useState('');
  const [cubeTint, setCubeTint] = useState(0x38bdf8);
  const [detailItem, setDetailItem] = useState<TemplateItem | null>(null);
  const [registerOpen, setRegisterOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const pickedRef = useRef<HTMLDivElement>(null);

  const [formTitle, setFormTitle] = useState('');
  const [formAuthor, setFormAuthor] = useState('Alex');
  const [formCat, setFormCat] = useState<TemplateItem['category']>('Components');
  const [formPrice, setFormPrice] = useState(12);
  const [formPrompt, setFormPrompt] = useState('');

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2200);
  };

  const isUnlocked = (item: TemplateItem) =>
    item.price === 0 || Boolean(item.isMine) || unlocked.includes(item.id);

  const copyPrompt = (item: TemplateItem) => {
    if (!isUnlocked(item)) {
      setDetailItem(item);
      return;
    }
    navigator.clipboard?.writeText(item.prompt);
    setItems((prev) => prev.map((x) => (x.id === item.id ? { ...x, copies: x.copies + 1 } : x)));
    showToast('Prompt copied!');
  };

  const toggleBookmark = (id: string) => {
    setBookmarks((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
    showToast('Bookmarks updated');
  };

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return items.filter((item) => {
      if (nav === 'bookmarks' && !bookmarks.includes(item.id)) return false;
      if (category !== 'All' && item.category !== category) return false;
      if (priceFilter === 'free' && item.price !== 0) return false;
      if (priceFilter === 'paid' && item.price === 0) return false;
      if (q && !item.title.toLowerCase().includes(q) && !item.author.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [items, bookmarks, nav, category, priceFilter, search]);

  const showReset = category !== 'All' || priceFilter !== 'all' || search !== '' || nav === 'bookmarks';
  const pickedItems = showReset ? filtered : filtered.filter((x) => x.section === 'picked' || (x.isMine && x.section !== 'top'));
  const topItems = filtered.filter((x) => x.section === 'top').slice(0, 3);

  const handlePublish = (e: React.FormEvent) => {
    e.preventDefault();
    const newItem: TemplateItem = {
      id: `tpl-${Date.now()}`,
      title: formTitle.trim(),
      author: formAuthor.trim() || 'Alex',
      avatarColor: 'bg-indigo-500',
      category: formCat,
      price: Math.max(0, Number(formPrice) || 0),
      copies: 0,
      section: 'picked',
      sceneType: 'cube',
      prompt: formPrompt.trim(),
      code: `<section class="rounded-2xl bg-zinc-950 p-8 text-white">${formTitle.trim()}</section>`,
      isMine: true,
    };
    setItems((prev) => [newItem, ...prev]);
    setFormTitle('');
    setFormPrompt('');
    setRegisterOpen(false);
    showToast('3D Template published!');
  };

  const renderCard = (item: TemplateItem) => {
    const bookmarked = bookmarks.includes(item.id);
    const open = isUnlocked(item);
    return (
      <div key={item.id} className="card-wrap group flex flex-col gap-2.5">
        <div
          onClick={() => setDetailItem(item)}
          className="cursor-pointer relative aspect-[4/3] w-full rounded-xl overflow-hidden border border-white/10 bg-zinc-900 hover:border-white/25 transition"
        >
          <ThreeScenePreview
            sceneType={item.sceneType}
            title={item.title}
            cubeTint={cubeTint}
            onChangeCubeTint={(hex) => {
              setCubeTint(hex);
              showToast('Updated 3D cube palette');
            }}
          />
        </div>
        <div className="flex items-center justify-between gap-2 px-0.5">
          <div className="flex items-center gap-2 min-w-0">
            <div className={`w-5 h-5 rounded-full ${item.avatarColor} text-[10px] font-bold text-white flex items-center justify-center shrink-0`}>
              {item.author.charAt(0).toUpperCase()}
            </div>
            <span className="text-xs font-medium text-zinc-200 truncate">{item.title}</span>
            <span className={`text-[10px] font-semibold px-1.5 py-0.5 rounded ${item.price === 0 ? 'bg-emerald-500/15 text-emerald-300' : 'bg-amber-500/20 text-amber-300'}`}>
              {item.price === 0 ? 'Free' : open ? 'Unlocked' : `$${item.price}`}
            </span>
          </div>
          <div className="flex items-center gap-1 shrink-0">
            <button type="button" onClick={() => toggleBookmark(item.id)} className="p-1 rounded-md text-zinc-500 hover:text-white">
              <Bookmark className={`w-3.5 h-3.5 ${bookmarked ? 'fill-indigo-400 text-indigo-400' : ''}`} />
            </button>
            <button type="button" onClick={() => copyPrompt(item)} className="p-1 rounded-md text-zinc-500 hover:text-white" title="Copy prompt">
              <MoreVertical className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-[#09090b] text-zinc-100">
      <Sidebar
        search={search}
        onSearchChange={setSearch}
        activeNav={nav}
        activeCategory={category}
        bookmarkCount={bookmarks.length}
        onSelectNav={(n) => {
          setNav(n);
          setCategory('All');
        }}
        onSelectCategory={(c) => {
          setNav('home');
          setCategory(c);
        }}
        onOpenRegister={() => setRegisterOpen(true)}
      />

      <div className="flex-1 flex flex-col min-w-0">
        <header className="px-5 sm:px-8 py-3.5 flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.06]">
          <div className="flex items-center gap-2">
            <span className="text-xs font-medium text-zinc-400">
              {nav === 'creator' ? 'Creator Studio' : nav === 'bookmarks' ? 'Bookmarks' : category === 'All' ? 'Home' : category}
            </span>
            <div className="flex items-center p-0.5 rounded-lg bg-zinc-900 border border-white/10 ml-2">
              {(['all', 'free', 'paid'] as const).map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => setPriceFilter(p)}
                  className={`px-2.5 py-1 rounded-md text-[11px] font-medium capitalize ${
                    priceFilter === p ? 'bg-white/10 text-white' : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={() => setRegisterOpen(true)}
            className="px-3 py-1.5 rounded-lg text-xs font-medium bg-zinc-900 hover:bg-zinc-800 text-zinc-200 border border-white/10 transition flex items-center gap-1.5"
          >
            <Gem className="w-3.5 h-3.5 text-indigo-400" />
            <span>Sell Template</span>
          </button>
        </header>

        {nav === 'creator' ? (
          <main className="px-5 sm:px-8 py-6 space-y-6 max-w-5xl w-full mx-auto">
            <div className="rounded-xl bg-zinc-900/60 border border-white/10 p-5 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-bold text-white">Your Registered Templates</h2>
                <button type="button" onClick={() => setRegisterOpen(true)} className="px-3.5 py-2 rounded-lg text-xs font-semibold bg-blue-600 hover:bg-blue-500 text-white">
                  + Register Template
                </button>
              </div>
              <div className="space-y-2">
                {items.filter((x) => x.isMine).length === 0 ? (
                  <p className="text-xs text-zinc-400 py-4">No custom templates registered yet.</p>
                ) : (
                  items
                    .filter((x) => x.isMine)
                    .map((item) => (
                      <div key={item.id} className="rounded-xl bg-zinc-950/80 border border-white/10 p-3.5 flex items-center justify-between">
                        <div>
                          <p className="text-xs font-bold text-white">{item.title}</p>
                          <p className="text-[11px] text-zinc-400">
                            {item.category} • {item.price === 0 ? 'Free' : `$${item.price}`} • {item.copies} copies
                          </p>
                        </div>
                      </div>
                    ))
                )}
              </div>
            </div>
          </main>
        ) : (
          <main className="px-5 sm:px-8 py-6 space-y-9 max-w-6xl w-full mx-auto">
            <HeroBanner
              onExplore={() => pickedRef.current?.scrollIntoView({ behavior: 'smooth' })}
              onSell={() => setRegisterOpen(true)}
            />

            <section ref={pickedRef} className="space-y-4">
              <div className="flex items-end justify-between">
                <div>
                  <h2 className="text-lg font-bold text-white tracking-tight">Picked by 21st</h2>
                  <p className="text-xs text-zinc-400">Live 3D scenes — click any card to inspect or copy prompt</p>
                </div>
                {showReset && (
                  <button
                    type="button"
                    onClick={() => {
                      setNav('home');
                      setCategory('All');
                      setPriceFilter('all');
                      setSearch('');
                    }}
                    className="text-xs text-indigo-400 hover:text-indigo-300"
                  >
                    Reset filters
                  </button>
                )}
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">{pickedItems.map(renderCard)}</div>
            </section>

            {!showReset && topItems.length > 0 && (
              <section className="space-y-4 pb-8">
                <div>
                  <h2 className="text-lg font-bold text-white tracking-tight">Top today</h2>
                  <p className="text-xs text-zinc-400">The most copied 3D prompts &amp; templates of the day</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {topItems.map((item, i) => (
                    <div key={item.id} className="relative pl-6">
                      <span className="absolute -left-2 bottom-2 text-[7.5rem] leading-none font-extrabold text-white/[0.06] pointer-events-none select-none">
                        {item.rank || i + 1}
                      </span>
                      <div className="relative z-10">{renderCard(item)}</div>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </main>
        )}
      </div>

      {/* Register Modal */}
      {registerOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <form onSubmit={handlePublish} className="w-full max-w-lg rounded-2xl bg-zinc-900 border border-white/15 p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-white">Register a 3D Template</h3>
              <button type="button" onClick={() => setRegisterOpen(false)} className="text-zinc-400 hover:text-white">
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <input
                required
                value={formTitle}
                onChange={(e) => setFormTitle(e.target.value)}
                placeholder="Template Title"
                className="px-3 py-2 rounded-lg text-xs bg-zinc-950 border border-white/10 text-white"
              />
              <input
                required
                value={formAuthor}
                onChange={(e) => setFormAuthor(e.target.value)}
                placeholder="Creator Name"
                className="px-3 py-2 rounded-lg text-xs bg-zinc-950 border border-white/10 text-white"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <select
                value={formCat}
                onChange={(e) => setFormCat(e.target.value as TemplateItem['category'])}
                className="px-3 py-2 rounded-lg text-xs bg-zinc-950 border border-white/10 text-white"
              >
                <option value="Components">Components</option>
                <option value="Templates">Templates</option>
                <option value="Themes">Themes</option>
                <option value="Apps">Apps</option>
              </select>
              <input
                type="number"
                min={0}
                value={formPrice}
                onChange={(e) => setFormPrice(Number(e.target.value))}
                className="px-3 py-2 rounded-lg text-xs bg-zinc-950 border border-white/10 text-white"
              />
            </div>
            <textarea
              required
              rows={3}
              value={formPrompt}
              onChange={(e) => setFormPrompt(e.target.value)}
              placeholder="Write the AI prompt..."
              className="w-full px-3 py-2 rounded-lg text-xs bg-zinc-950 border border-white/10 text-white"
            />
            <div className="flex justify-end gap-2">
              <button type="button" onClick={() => setRegisterOpen(false)} className="px-3 py-2 text-xs text-zinc-400">
                Cancel
              </button>
              <button type="submit" className="px-4 py-2 rounded-lg text-xs font-semibold bg-blue-600 text-white">
                Publish Listing
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Detail / Unlock Modal */}
      {detailItem && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-2xl rounded-2xl bg-zinc-900 border border-white/15 p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-white">{detailItem.title}</h3>
              <button type="button" onClick={() => setDetailItem(null)} className="text-zinc-400 hover:text-white">
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="aspect-[16/9] rounded-xl overflow-hidden border border-white/10">
              <ThreeScenePreview sceneType={detailItem.sceneType} title={detailItem.title} cubeTint={cubeTint} />
            </div>
            {isUnlocked(detailItem) ? (
              <>
                <pre className="rounded-xl bg-zinc-950 border border-white/10 p-3.5 text-xs text-cyan-200 whitespace-pre-wrap">
                  {detailItem.prompt}
                </pre>
                <div className="flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => copyPrompt(detailItem)}
                    className="px-4 py-2 rounded-lg text-xs font-semibold bg-blue-600 text-white flex items-center gap-1.5"
                  >
                    <Copy className="w-3.5 h-3.5" />
                    Copy Prompt
                  </button>
                </div>
              </>
            ) : (
              <div className="rounded-xl bg-zinc-950 border border-amber-500/30 p-5 text-center space-y-3">
                <Lock className="w-5 h-5 text-amber-300 mx-auto" />
                <p className="text-xs text-zinc-300">Unlock this creator template for ${detailItem.price} to reveal the prompt.</p>
                <button
                  type="button"
                  onClick={() => {
                    setUnlocked((prev) => [...prev, detailItem.id]);
                    showToast(`Unlocked "${detailItem.title}"!`);
                  }}
                  className="px-4 py-2 rounded-lg text-xs font-semibold bg-amber-400 text-zinc-950"
                >
                  Unlock Now (${detailItem.price})
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {toast && (
        <div className="fixed bottom-5 right-5 z-50 rounded-xl bg-zinc-900 border border-white/15 px-4 py-2.5 flex items-center gap-2 shadow-2xl">
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          <span className="text-xs font-medium text-white">{toast}</span>
        </div>
      )}
    </div>
  );
}
