import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Activity, ArrowLeft, ArrowUpRight, Bookmark, Check, ChevronDown,
  ChevronRight, CircleHelp, Command, Copy, ExternalLink, FileDown, FileUp,
  Globe2, KeyRound, Laptop, Layers3, LayoutGrid, MailWarning, Menu, Monitor, Network, PanelsTopLeft,
  Plus, Radar, ScanLine, Search, Shield, ShieldAlert, Smartphone, SlidersHorizontal, Star,
  Terminal, Trash2, Wifi, Workflow, X, Zap,
} from 'lucide-react';
import { categories, tools as starterTools, type Category, type Level, type Platform, type Pricing, type Tool } from './data';
import './style.css';

const iconMap = { Radar, ScanLine, PanelsTopLeft, Network, KeyRound, Workflow, ArrowUpRight, Wifi, MailWarning, Smartphone, ShieldAlert, FileText: Layers3 };
const platformOptions: Platform[] = ['Linux/Kali', 'Windows', 'macOS', 'Web/SaaS'];
const levelOptions: Level[] = ['Beginner', 'Intermediate', 'Advanced'];
const priceOptions: Array<Pricing | 'All'> = ['All', 'Free', 'Freemium', 'Paid'];
const labels = {
  en: { directory: 'Directory', loadout: 'My Loadout', add: 'Add tool', search: 'Search tools, categories, use cases…', all: 'All tools', favorites: 'Saved tools', filters: 'Filters', categories: 'OPERATIONAL PHASES', pricing: 'Pricing model', platform: 'Platform', skill: 'Skill level', sort: 'Sort by', name: 'Name A–Z', category: 'Category', price: 'Pricing model', showing: 'tools in the arsenal', noResults: 'No tools match these filters', reset: 'Reset filters', overview: 'Overview', useCases: 'Primary use cases', command: 'Quick reference', related: 'Related & alternatives', visit: 'Official website', copy: 'Copy command', copied: 'Copied', edit: 'Edit tool', delete: 'Delete', emptyTitle: 'Your loadout is clear.', emptyText: 'Bookmark tools from the directory to build your personal field kit.', addFirst: 'Add a custom tool', save: 'Save tool', cancel: 'Cancel', nameField: 'Tool name', desc: 'Short description', categoryField: 'Category', pricingField: 'Pricing', platformField: 'Platforms', skillField: 'Skill level', urlField: 'Official URL', cliField: 'CLI example', searchHint: 'Press Ctrl K or / to search', clear: 'Clear', import: 'Import JSON', export: 'Export JSON', authorized: 'Built for Authorized Security Testing & Educational Purposes Only.', custom: 'CUSTOM', directorySub: 'Curated tools for authorized security testing', arsenal: 'Red Team Offensive Arsenal', total: 'TOOLS INDEXED', free: 'FREE & OPEN SOURCE', paid: 'PAID SOLUTIONS', phase: 'OPERATIONAL PHASES', live: 'LOCAL ARSENAL ACTIVE', allPrices: 'All pricing', allPlatforms: 'All platforms', allLevels: 'All levels', selected: 'selected', close: 'Close', removeFav: 'Remove from loadout', addFav: 'Add to loadout', download: 'Export your arsenal as JSON', upload: 'Import an arsenal JSON file', confirmDelete: 'Delete this custom tool?', invalidJson: 'Could not read this arsenal file. Please select a valid Mr.snow JSON export.', importOk: 'Arsenal imported successfully.', importErr: 'Invalid file format.', results: 'RESULTS', tune: 'Tune your results', skillTitle: 'Skill', pricingTitle: 'Pricing', platformsTitle: 'Platforms', emptyCategory: 'All operational phases', freeAlt: 'Alternatives', web: 'Open website', made: 'BUILT FOR THE ENGAGEMENT', authorizedOnly: 'AUTHORIZED USE ONLY', dashboard: 'Tactical dashboard', phaseLabel: 'PHASE', catPlaceholder: 'Choose a phase' },
  ar: { directory: 'الدليل', loadout: 'مجموعتي', add: 'أضف أداة', search: 'ابحث عن أداة أو فئة أو استخدام…', all: 'كل الأدوات', favorites: 'الأدوات المحفوظة', filters: 'التصفية', categories: 'مراحل العمليات', pricing: 'نموذج التسعير', platform: 'المنصة', skill: 'مستوى المهارة', sort: 'ترتيب حسب', name: 'الاسم أ–ي', category: 'الفئة', price: 'نموذج التسعير', showing: 'أداة في الترسانة', noResults: 'لا توجد أدوات تطابق عوامل التصفية', reset: 'إعادة التصفية', overview: 'نظرة عامة', useCases: 'الاستخدامات الأساسية', command: 'مرجع سريع', related: 'أدوات مشابهة وبدائل', visit: 'الموقع الرسمي', copy: 'نسخ الأمر', copied: 'تم النسخ', edit: 'تعديل الأداة', delete: 'حذف', emptyTitle: 'مجموعتك فارغة حالياً.', emptyText: 'احفظ الأدوات من الدليل لإنشاء مجموعة العمل الخاصة بك.', addFirst: 'أضف أداة مخصصة', save: 'حفظ الأداة', cancel: 'إلغاء', nameField: 'اسم الأداة', desc: 'وصف مختصر', categoryField: 'الفئة', pricingField: 'التسعير', platformField: 'المنصات', skillField: 'مستوى المهارة', urlField: 'الموقع الرسمي', cliField: 'مثال CLI', searchHint: 'اضغط Ctrl K أو / للبحث', clear: 'مسح', import: 'استيراد JSON', export: 'تصدير JSON', authorized: 'مخصص للاختبارات الأمنية المصرح بها والأغراض التعليمية فقط.', custom: 'مخصص', directorySub: 'أدوات منتقاة للاختبارات الأمنية المصرح بها', arsenal: 'ترسانة الفريق الأحمر', total: 'إجمالي الأدوات', free: 'مجانية ومفتوحة المصدر', paid: 'حلول مدفوعة', phase: 'مراحل العمليات', live: 'الترسانة المحلية نشطة', allPrices: 'كل الأسعار', allPlatforms: 'كل المنصات', allLevels: 'كل المستويات', selected: 'مختار', close: 'إغلاق', removeFav: 'إزالة من مجموعتي', addFav: 'أضف إلى مجموعتي', download: 'تصدير الترسانة بصيغة JSON', upload: 'استيراد ملف ترسانة JSON', confirmDelete: 'هل تريد حذف هذه الأداة المخصصة؟', invalidJson: 'تعذرت قراءة الملف. يرجى اختيار ملف تصدير Mr.snow صالح.', importOk: 'تم استيراد الترسانة بنجاح.', importErr: 'تنسيق الملف غير صالح.', results: 'النتائج', tune: 'ضبط النتائج', skillTitle: 'المهارة', pricingTitle: 'التسعير', platformsTitle: 'المنصات', emptyCategory: 'كل المراحل التشغيلية', freeAlt: 'بدائل', web: 'فتح الموقع', made: 'مخصص للعملية', authorizedOnly: 'استخدام مصرح فقط', dashboard: 'لوحة القيادة', phaseLabel: 'المرحلة', catPlaceholder: 'اختر مرحلة' },
};

const safeRead = <T,>(key: string, fallback: T): T => {
  try { const value = localStorage.getItem(key); return value ? JSON.parse(value) as T : fallback; } catch { return fallback; }
};
const isValidCustomTool = (value: unknown): value is Tool => {
  if (!value || typeof value !== 'object') return false;
  const item = value as Partial<Tool>;
  const validPrices: Pricing[] = ['Free', 'Freemium', 'Paid'];
  const validPlatforms: Platform[] = ['Linux/Kali', 'Windows', 'macOS', 'Web/SaaS'];
  const validLevels: Level[] = ['Beginner', 'Intermediate', 'Advanced'];
  if (typeof item.id !== 'string' || !item.id || typeof item.name !== 'string' || !item.name.trim()) return false;
  if (typeof item.category !== 'string' || !categories.some(category => category.id === item.category)) return false;
  if (!item.pricing || !validPrices.includes(item.pricing) || !item.level || !validLevels.includes(item.level)) return false;
  if (!Array.isArray(item.platforms) || !item.platforms.length || !item.platforms.every(platform => validPlatforms.includes(platform))) return false;
  if (typeof item.description !== 'string' || typeof item.url !== 'string' || typeof item.cli !== 'string') return false;
  if (!Array.isArray(item.uses) || !item.uses.every(use => typeof use === 'string')) return false;
  if (!Array.isArray(item.related) || !item.related.every(id => typeof id === 'string')) return false;
  if (item.url) { try { const parsed = new URL(item.url); if (!['http:', 'https:'].includes(parsed.protocol)) return false; } catch { return false; } }
  return true;
};
const platformIcon = { 'Linux/Kali': Terminal, Windows: Monitor, 'macOS': Laptop, 'Web/SaaS': Globe2 };

function BrandMark({ size = 34 }: { size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 40 40" fill="none" aria-hidden="true" className="brand-mark">
    <path d="M20 3v23M8.5 9.7 28.4 21.2M31.5 9.7 11.6 21.2M20 3l-4 5m4-5 4 5M8.5 9.7l6.4-.3m-6.4.3 2.3 5.9m20.7-5.9-6.4-.3m6.4.3-2.3 5.9M20 26l-4.2 6h5.3v5l6.8-8.2h-5.4l2-2.8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="20" cy="20" r="2.25" fill="currentColor" />
  </svg>;
}

function IconForCategory({ item, size = 16 }: { item: Category; size?: number }) {
  const Icon = iconMap[item.icon as keyof typeof iconMap] || Layers3;
  return <Icon size={size} strokeWidth={1.7} />;
}

function App() {
  const [lang, setLang] = useState<'en' | 'ar'>(() => safeRead<'en' | 'ar'>('mrsnow.language', 'en'));
  const t = labels[lang];
  const [customTools, setCustomTools] = useState<Tool[]>(() => safeRead<Tool[]>('mrsnow.customTools', []));
  const [favorites, setFavorites] = useState<string[]>(() => safeRead<string[]>('mrsnow.favorites', []));
  const [activeCategory, setActiveCategory] = useState('all');
  const [view, setView] = useState<'directory' | 'loadout'>('directory');
  const [query, setQuery] = useState('');
  const [pricing, setPricing] = useState<Pricing | 'All'>('All');
  const [platform, setPlatform] = useState<Platform | 'All'>('All');
  const [level, setLevel] = useState<Level | 'All'>('All');
  const [sort, setSort] = useState('name');
  const [selected, setSelected] = useState<Tool | null>(null);
  const [editing, setEditing] = useState<Tool | null>(null);
  const [formOpen, setFormOpen] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [toast, setToast] = useState('');
  const [copied, setCopied] = useState(false);
  const searchRef = useRef<HTMLInputElement>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const allTools = useMemo(() => [...starterTools, ...customTools], [customTools]);
  const isAr = lang === 'ar';

  useEffect(() => { document.documentElement.lang = lang; document.documentElement.dir = isAr ? 'rtl' : 'ltr'; localStorage.setItem('mrsnow.language', JSON.stringify(lang)); }, [lang, isAr]);
  useEffect(() => { localStorage.setItem('mrsnow.customTools', JSON.stringify(customTools)); }, [customTools]);
  useEffect(() => { localStorage.setItem('mrsnow.favorites', JSON.stringify(favorites)); }, [favorites]);
  useEffect(() => {
    const handle = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') { event.preventDefault(); searchRef.current?.focus(); }
      if (event.key === '/' && !['INPUT','TEXTAREA','SELECT'].includes((event.target as HTMLElement)?.tagName)) { event.preventDefault(); searchRef.current?.focus(); }
      if (event.key === 'Escape') { setSelected(null); setFormOpen(false); setMobileMenu(false); searchRef.current?.blur(); }
    };
    window.addEventListener('keydown', handle); return () => window.removeEventListener('keydown', handle);
  }, []);
  useEffect(() => { if (!toast) return; const timer = window.setTimeout(() => setToast(''), 2800); return () => window.clearTimeout(timer); }, [toast]);

  const filtered = useMemo(() => {
    let list = allTools.filter(tool => {
      const haystack = `${tool.name} ${tool.description} ${tool.category} ${tool.uses.join(' ')} ${tool.platforms.join(' ')}`.toLowerCase();
      return (activeCategory === 'all' || tool.category === activeCategory)
        && (view !== 'loadout' || favorites.includes(tool.id))
        && (pricing === 'All' || tool.pricing === pricing)
        && (platform === 'All' || tool.platforms.includes(platform))
        && (level === 'All' || tool.level === level)
        && (!query || haystack.includes(query.toLowerCase().trim()));
    });
    list = [...list].sort((a,b) => sort === 'category' ? a.category.localeCompare(b.category) || a.name.localeCompare(b.name) : sort === 'price' ? ['Free','Freemium','Paid'].indexOf(a.pricing)-['Free','Freemium','Paid'].indexOf(b.pricing) || a.name.localeCompare(b.name) : a.name.localeCompare(b.name));
    return list;
  }, [allTools, activeCategory, view, favorites, pricing, platform, level, query, sort]);
  const freeCount = allTools.filter(tool => tool.pricing === 'Free').length;
  const paidCount = allTools.filter(tool => tool.pricing === 'Paid').length;
  const resetFilters = () => { setActiveCategory('all'); setPricing('All'); setPlatform('All'); setLevel('All'); setQuery(''); };
  const toggleFavorite = (id: string) => setFavorites(current => current.includes(id) ? current.filter(item => item !== id) : [...current, id]);
  const openAdd = () => { setEditing(null); setFormOpen(true); };
  const onSaveTool = (tool: Tool) => {
    if (editing) setCustomTools(items => items.map(item => item.id === editing.id ? tool : item));
    else setCustomTools(items => [...items, tool]);
    setFormOpen(false); setEditing(null); setToast(editing ? 'Tool updated' : 'Tool added to your arsenal');
  };
  const deleteTool = (tool: Tool) => {
    if (!tool.custom) return;
    if (!window.confirm(t.confirmDelete)) return;
    setCustomTools(items => items.filter(item => item.id !== tool.id));
    setFavorites(items => items.filter(id => id !== tool.id));
    setSelected(null); setToast('Tool removed');
  };
  const exportArsenal = () => {
    const payload = { app: 'Mr.snow', version: 1, exportedAt: new Date().toISOString(), favorites, customTools };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob); const anchor = document.createElement('a'); anchor.href = url; anchor.download = 'mrsnow-arsenal.json'; anchor.click(); URL.revokeObjectURL(url); setToast('Arsenal exported');
  };
  const importArsenal = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]; if (!file) return;
    try {
      const parsed = JSON.parse(await file.text()) as { favorites?: unknown; customTools?: unknown };
      if (!Array.isArray(parsed.favorites) || !Array.isArray(parsed.customTools)) throw new Error('invalid');
      const validCustom = parsed.customTools.filter(isValidCustomTool).filter(tool => !starterTools.some(starter => starter.id === tool.id)).map(tool => ({ ...tool, custom: true }));
      const validIds = new Set([...starterTools, ...validCustom].map(tool => tool.id));
      setCustomTools(validCustom); setFavorites(parsed.favorites.filter((id): id is string => typeof id === 'string' && validIds.has(id)));
      setToast(t.importOk);
    } catch { setToast(t.invalidJson); }
    event.target.value = '';
  };
  const copyCommand = async (command: string) => { try { await navigator.clipboard.writeText(command); setCopied(true); window.setTimeout(() => setCopied(false), 1800); } catch { setToast('Clipboard access unavailable'); } };
  const categoryCounts = (id: string) => allTools.filter(tool => tool.category === id && (view !== 'loadout' || favorites.includes(tool.id))).length;
  const categoryName = (id: string) => categories.find(category => category.id === id)?.name ?? id;

  return <div className={`app-shell ${isAr ? 'is-rtl' : ''}`}>
    <div className="ambient-grid" aria-hidden="true" />
    <header className="topbar">
      <div className="topbar-left">
        <button className="mobile-menu-button icon-button" onClick={() => setMobileMenu(true)} aria-label="Open navigation"><Menu size={19} /></button>
        <a className="brand" href="#top" onClick={event => event.preventDefault()} aria-label="Mr.snow home"><span className="brand-logo"><BrandMark /></span><span className="brand-name">Mr<span className="brand-dot">.</span>snow<span className="brand-prompt">&gt;_</span></span></a>
        <span className="top-divider" />
        <span className="top-context"><span className="context-pulse" />{t.dashboard}</span>
      </div>
      <div className="topbar-actions">
        <span className="connection-status"><span className="status-dot" />{t.live}</span>
        <button className="language-toggle" onClick={() => setLang(isAr ? 'en' : 'ar')} aria-label="Switch language">{isAr ? 'EN' : 'عربي'}<Globe2 size={15} /></button>
        <button className="user-mark" title="Personal workspace" aria-label="Personal workspace"><span>MS</span></button>
      </div>
    </header>

    <div className="workspace" id="top">
      <aside className={`sidebar ${mobileMenu ? 'sidebar-open' : ''}`}>
        <div className="mobile-drawer-head"><span className="eyebrow">{t.categories}</span><button className="icon-button" onClick={() => setMobileMenu(false)} aria-label={t.close}><X size={18} /></button></div>
        <div className="nav-label">{t.categories}</div>
        <nav className="category-nav" aria-label={t.categories}>
          <button className={`nav-row ${activeCategory === 'all' && view === 'directory' ? 'nav-active' : ''}`} onClick={() => { setActiveCategory('all'); setView('directory'); setMobileMenu(false); }}>
            <span className="nav-icon"><LayoutGrid size={16} /></span><span className="nav-text">{t.all}</span><span className="nav-count">{allTools.length}</span>
          </button>
          <button className={`nav-row loadout-nav ${view === 'loadout' ? 'nav-active' : ''}`} onClick={() => { setView(view === 'loadout' ? 'directory' : 'loadout'); setActiveCategory('all'); setMobileMenu(false); }}>
            <span className="nav-icon"><Bookmark size={16} /></span><span className="nav-text">{t.loadout}</span><span className="nav-count">{favorites.length}</span>
          </button>
          <div className="nav-rule" />
          {categories.map(item => <button key={item.id} className={`nav-row ${activeCategory === item.id ? 'nav-active' : ''}`} onClick={() => { setActiveCategory(item.id); setView('directory'); setMobileMenu(false); }}>
            <span className="nav-icon"><IconForCategory item={item} /></span><span className="nav-text">{isAr ? ({recon:'الاستطلاع والمصادر المفتوحة',scanning:'الفحص وتقييم الثغرات',web:'اختبار تطبيقات الويب',frameworks:'أطر الاستغلال والتحكم',passwords:'كلمات المرور والتدقيق',ad:'الدليل النشط والشبكات الداخلية',post:'ما بعد الاستغلال ورفع الامتيازات',wireless:'الشبكات اللاسلكية وتحليل المرور',social:'الهندسة الاجتماعية والتصيد',mobile:'اختبار تطبيقات الجوال وواجهات API',evasion:'تطوير الحمولات والتخفي',reporting:'التقارير والعمليات'} as Record<string,string>)[item.id] : item.short}</span><span className="nav-count">{categoryCounts(item.id)}</span>
          </button>)}
        </nav>
        <div className="sidebar-bottom">
          <div className="scope-card"><div className="scope-icon"><Shield size={16} /></div><div><strong>{t.authorizedOnly}</strong><span>Scope first. Always.</span></div><div className="scope-edge" /></div>
          <div className="sidebar-foot"><span className="foot-snow"><BrandMark size={16} /></span><span>MR.SNOW <i>v1.0.0</i></span><span className="foot-sep">·</span><span>LOCAL MODE</span></div>
        </div>
      </aside>
      {mobileMenu && <button className="drawer-backdrop" onClick={() => setMobileMenu(false)} aria-label="Close navigation" />}

      <main className="main-content">
        <section className="hero-panel">
          <div className="hero-halo" aria-hidden="true" /><div className="hero-orbit" aria-hidden="true" />
          <div className="hero-copy">
            <div className="hero-kicker"><span className="kicker-line" />{t.made}</div>
            <h1>{t.arsenal}<span className="title-period">.</span></h1>
            <p>{t.directorySub}<span className="hero-sub-dot"> //</span></p>
          </div>
          <div className="hero-graphic" aria-hidden="true"><div className="hero-ring ring-one" /><div className="hero-ring ring-two" /><div className="hero-core"><BrandMark size={74} /></div><span className="hero-cross cross-a">+</span><span className="hero-cross cross-b">+</span><span className="hero-index">01<span> / 12</span></span><span className="hero-radar" /></div>
          <div className="hero-stats">
            <Stat icon={<Layers3 size={15} />} label={t.total} value={allTools.length.toString().padStart(2,'0')} accent="cyan" />
            <Stat icon={<Shield size={15} />} label={t.free} value={freeCount.toString().padStart(2,'0')} accent="green" />
            <Stat icon={<Zap size={15} />} label={t.paid} value={paidCount.toString().padStart(2,'0')} accent="gold" />
            <Stat icon={<Radar size={15} />} label={t.phase} value={categories.length.toString().padStart(2,'0')} accent="red" />
          </div>
        </section>

        <div className="toolbar">
          <div className="toolbar-heading"><div className="view-mark"><Activity size={16} /></div><div><h2>{view === 'loadout' ? t.favorites : activeCategory === 'all' ? t.all : categoryName(activeCategory)}</h2><p><span className="result-count">{filtered.length.toString().padStart(2,'0')}</span> {t.showing}</p></div></div>
          <div className="toolbar-actions">
            <div className="search-wrap"><Search size={17} className="search-icon" /><input ref={searchRef} value={query} onChange={event => setQuery(event.target.value)} placeholder={t.search} aria-label={t.search} /><kbd><Command size={11} /> K</kbd>{query && <button onClick={() => setQuery('')} className="search-clear" aria-label={t.clear}><X size={14} /></button>}</div>
            <select value={sort} onChange={event => setSort(event.target.value)} className="sort-select" aria-label={t.sort}><option value="name">{t.name}</option><option value="category">{t.category}</option><option value="price">{t.price}</option></select>
            <button className="button-primary" onClick={openAdd}><Plus size={16} /><span>{t.add}</span></button>
          </div>
        </div>

        <section className="filter-panel" aria-label={t.filters}>
          <div className="filter-heading"><SlidersHorizontal size={15} /><span>{t.tune}</span><span className="filter-heading-rule" /></div>
          <div className="filter-group price-group"><span className="filter-label">{t.pricing}</span><div className="filter-options">{priceOptions.map(option => <button key={option} className={`filter-chip ${pricing === option ? 'chip-selected' : ''} ${option !== 'All' ? `chip-${option.toLowerCase()}` : ''}`} onClick={() => setPricing(option)}>{option === 'All' ? t.allPrices : option}</button>)}</div></div>
          <div className="filter-group"><span className="filter-label">{t.platform}</span><div className="select-wrap"><select aria-label={t.platform} value={platform} onChange={event => setPlatform(event.target.value as Platform | 'All')}><option value="All">{t.allPlatforms}</option>{platformOptions.map(item => <option key={item}>{item}</option>)}</select><ChevronDown size={13} /></div></div>
          <div className="filter-group"><span className="filter-label">{t.skill}</span><div className="select-wrap"><select aria-label={t.skill} value={level} onChange={event => setLevel(event.target.value as Level | 'All')}><option value="All">{t.allLevels}</option>{levelOptions.map(item => <option key={item}>{item}</option>)}</select><ChevronDown size={13} /></div></div>
          <div className="filter-tail"><span className="filter-active-dot" /><span>{t.results}</span><button className="reset-button" onClick={resetFilters}>{t.reset}</button></div>
        </section>

        <div className="catalog-meta"><div className="catalog-path"><span>ARSENAL</span><ChevronRight size={13} /><span className="path-current">{view === 'loadout' ? 'LOADOUT' : activeCategory === 'all' ? 'ALL PHASES' : categories.find(item => item.id === activeCategory)?.short.toUpperCase()}</span><span className="meta-count">{filtered.length} / {allTools.length}</span></div><div className="catalog-tools"><span className="catalog-live"><span />INDEX ONLINE</span><button className="icon-button subtle" onClick={exportArsenal} title={t.download} aria-label={t.download}><FileDown size={16} /></button><button className="icon-button subtle" onClick={() => fileRef.current?.click()} title={t.upload} aria-label={t.upload}><FileUp size={16} /></button><input ref={fileRef} type="file" accept="application/json,.json" hidden onChange={importArsenal} /></div></div>

        {filtered.length ? <div className="tool-grid">{filtered.map((tool, index) => <ToolCard key={tool.id} tool={tool} index={index} favorite={favorites.includes(tool.id)} onFavorite={() => toggleFavorite(tool.id)} onDetails={() => setSelected(tool)} isAr={isAr} customLabel={t.custom} />)}</div> : <div className="empty-state"><div className="empty-mark"><Search size={25} /></div><h3>{view === 'loadout' && !favorites.length ? t.emptyTitle : t.noResults}</h3><p>{view === 'loadout' && !favorites.length ? t.emptyText : 'Try adjusting a filter, choosing a different phase, or changing your search.'}</p><div className="empty-actions"><button className="button-secondary" onClick={resetFilters}>{t.reset}</button>{view === 'loadout' && !favorites.length && <button className="button-primary" onClick={() => { setView('directory'); setActiveCategory('all'); }}><ArrowLeft size={15} />{t.directory}</button>}</div></div>}

        <footer className="main-footer"><div className="footer-left"><span className="footer-signal" /><span>{t.authorized}</span></div><div className="footer-right"><span>MR.SNOW <b>///</b> FIELD MANUAL</span><span>2025—26</span></div></footer>
      </main>
    </div>

    {selected && <ToolDetail tool={selected} allTools={allTools} favorite={favorites.includes(selected.id)} onFavorite={() => toggleFavorite(selected.id)} onClose={() => setSelected(null)} onRelated={tool => setSelected(tool)} onCopy={copyCommand} copied={copied} onEdit={() => { setEditing(selected); setSelected(null); setFormOpen(true); }} onDelete={() => deleteTool(selected)} isAr={isAr} t={t} />}
    {formOpen && <ToolForm tool={editing} onSave={onSaveTool} onClose={() => { setFormOpen(false); setEditing(null); }} isAr={isAr} t={t} />}
    {toast && <div className="toast" role="status"><span className="toast-check"><Check size={14} /></span>{toast}</div>}
  </div>;
}

function Stat({ icon, label, value, accent }: { icon: React.ReactNode; label: string; value: string; accent: string }) {
  return <div className={`stat-item stat-${accent}`}><span className="stat-icon">{icon}</span><div><span className="stat-label">{label}</span><strong>{value}</strong></div><span className="stat-tick" /></div>;
}

function ToolCard({ tool, index, favorite, onFavorite, onDetails, isAr, customLabel }: { tool: Tool; index: number; favorite: boolean; onFavorite: () => void; onDetails: () => void; isAr: boolean; customLabel: string }) {
  const cat = categories.find(category => category.id === tool.category)!;
  const [hovered, setHovered] = useState(false);
  return <article className={`tool-card ${hovered ? 'card-hovered' : ''}`} style={{ animationDelay: `${Math.min(index % 12, 8) * 35}ms` }} onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}>
    <div className="card-topline"><span className="card-phase"><span className="phase-icon"><IconForCategory item={cat} size={13} /></span>{cat.short}</span><button className={`favorite-button ${favorite ? 'is-favorite' : ''}`} onClick={onFavorite} aria-label={favorite ? 'Remove from My Loadout' : 'Add to My Loadout'} title={favorite ? 'In My Loadout' : 'Add to My Loadout'}><Star size={16} fill={favorite ? 'currentColor' : 'none'} /></button></div>
    <div className="card-titleline"><h3 dir="ltr">{tool.name}</h3>{tool.custom && <span className="custom-tag">{customLabel}</span>}<span className={`price-tag price-${tool.pricing.toLowerCase()}`}><i />{tool.pricing}</span></div>
    <p className="card-description" dir={isAr ? 'auto' : undefined}>{tool.description}</p>
    <div className="card-platforms">{tool.platforms.slice(0,3).map(item => { const PlatformIcon = platformIcon[item]; return <span key={item} className="platform-chip" title={item}><PlatformIcon size={10} />{item}</span>; })}{tool.platforms.length > 3 && <span>+{tool.platforms.length-3}</span>}<span className="level-tag">{tool.level}</span></div>
    <div className="card-bottom"><span className="card-code">TOOL<span>_</span>{String(index+1).padStart(3,'0')}</span><button className="details-button" onClick={onDetails}>View details<ArrowUpRight size={14} /></button></div>
    <div className="card-edge" />
  </article>;
}

type Labels = typeof labels.en;
function ToolDetail({ tool, allTools, favorite, onFavorite, onClose, onRelated, onCopy, copied, onEdit, onDelete, isAr, t }: { tool: Tool; allTools: Tool[]; favorite: boolean; onFavorite: () => void; onClose: () => void; onRelated: (tool: Tool) => void; onCopy: (command: string) => void; copied: boolean; onEdit: () => void; onDelete: () => void; isAr: boolean; t: Labels }) {
  const cat = categories.find(item => item.id === tool.category)!;
  const relatedTools = tool.related.map(id => allTools.find(item => item.id === id || item.name === id)).filter((item): item is Tool => Boolean(item)).slice(0,3);
  return <div className="overlay" onMouseDown={event => { if (event.target === event.currentTarget) onClose(); }}><aside className={`detail-drawer ${isAr ? 'drawer-rtl' : ''}`} role="dialog" aria-modal="true" aria-label={`${tool.name} details`}>
    <div className="drawer-top"><div className="drawer-breadcrumb"><span>ARSENAL</span><ChevronRight size={12} /><span>{cat.short.toUpperCase()}</span></div><button className="icon-button drawer-close" onClick={onClose} aria-label={t.close}><X size={18} /></button></div>
    <div className="detail-scroll"><div className="detail-hero"><div className="detail-symbol"><IconForCategory item={cat} size={26} /></div><div className="detail-hero-content"><div className="detail-kicker">{cat.name}</div><div className="detail-title-row"><h2 dir="ltr">{tool.name}</h2><button className={`favorite-button detail-star ${favorite?'is-favorite':''}`} onClick={onFavorite} aria-label={favorite?t.removeFav:t.addFav}><Star size={18} fill={favorite?'currentColor':'none'} /></button></div><span className={`price-tag price-${tool.pricing.toLowerCase()}`}><i />{tool.pricing}{tool.pricing === 'Paid' ? ' / Commercial' : tool.pricing === 'Free' ? ' / Open source' : ''}</span></div></div>
      <div className="detail-platform-row"><div><span className="micro-label">{t.platformsTitle}</span><div className="detail-pills">{tool.platforms.map(item => <span key={item}>{item}</span>)}</div></div><div><span className="micro-label">{t.skillTitle}</span><span className={`level-pill level-${tool.level.toLowerCase()}`}>{tool.level}</span></div></div>
      <section className="detail-section"><div className="section-kicker"><span>01</span>{t.overview}</div><p className="detail-description" dir={isAr?'auto':undefined}>{tool.description}</p><div className="use-cases">{tool.uses.map((use,index)=><div key={index} className="use-case"><span className="use-check"><Check size={12} /></span><span>{use}</span></div>)}</div></section>
      <section className="detail-section command-section"><div className="section-kicker"><span>02</span>{t.command}<span className="lab-note">LAB / AUTHORIZED SCOPE</span></div><div className="command-block"><div className="command-header"><span><span className="terminal-dot" />TERMINAL REFERENCE</span><button onClick={() => onCopy(tool.cli)}>{copied ? <Check size={13} /> : <Copy size={13} />}{copied ? t.copied : t.copy}</button></div><pre dir="ltr"><code><span className="prompt-char">$</span> {tool.cli}</code></pre></div><p className="command-hint"><CircleHelp size={13} />Confirm target authorization and tool documentation before use.</p></section>
      <section className="detail-section"><div className="section-kicker"><span>03</span>{t.related}</div>{relatedTools.length ? <div className="related-list">{relatedTools.map(item => <button className="related-item" key={item.id} onClick={() => onRelated(item)}><span className="related-mark"><ArrowUpRight size={14} /></span><span className="related-name" dir="ltr">{item.name}<small>{categories.find(catItem=>catItem.id===item.category)?.short}</small></span><span className={`mini-price price-${item.pricing.toLowerCase()}`}>{item.pricing}</span><ChevronRight size={14} className="related-arrow" /></button>)}</div> : <p className="related-none">Explore other tools in the same operational phase.</p>}</section>
      <div className="detail-actions"><a className="button-primary website-button" href={tool.url} target="_blank" rel="noreferrer"><Globe2 size={16} />{t.visit}<ExternalLink size={13} /></a>{tool.custom && <><button className="button-secondary" onClick={onEdit}>{t.edit}</button><button className="danger-icon" onClick={onDelete} title={t.delete} aria-label={t.delete}><Trash2 size={16} /></button></>}</div>
      <div className="detail-footer"><Shield size={13} />AUTHORIZED ASSESSMENT USE ONLY <span>///</span> MR.SNOW</div>
    </div></aside></div>;
}

function ToolForm({ tool, onSave, onClose, isAr, t }: { tool: Tool | null; onSave: (tool: Tool) => void; onClose: () => void; isAr: boolean; t: Labels }) {
  const [name,setName]=useState(tool?.name??''); const [category,setCategory]=useState(tool?.category??'recon'); const [pricing,setPricing]=useState<Pricing>(tool?.pricing??'Free'); const [platforms,setPlatforms]=useState<Platform[]>(tool?.platforms??['Linux/Kali']); const [level,setLevel]=useState<Level>(tool?.level??'Beginner'); const [description,setDescription]=useState(tool?.description??''); const [url,setUrl]=useState(tool?.url??''); const [cli,setCli]=useState(tool?.cli??'');
  const togglePlatform = (item: Platform) => setPlatforms(current => current.includes(item) ? current.filter(value => value !== item) : [...current,item]);
  const submit = (event: React.FormEvent) => { event.preventDefault(); onSave({ id: tool?.id ?? `custom-${Date.now()}`, name:name.trim(), category, pricing, platforms, level, description:description.trim(), url:url.trim(), cli:cli.trim()||`# ${name.trim()} — add a verified command for your lab`, uses:[description.trim()||`Custom entry for ${name.trim()}.`], related:[], custom:true }); };
  return <div className="overlay form-overlay" onMouseDown={event=>{if(event.target===event.currentTarget)onClose();}}><section className={`form-modal ${isAr?'form-rtl':''}`} role="dialog" aria-modal="true" aria-labelledby="form-title"><div className="form-header"><div><div className="form-eyebrow"><span className="context-pulse" />PERSONAL ARSENAL / CUSTOM ENTRY</div><h2 id="form-title">{tool?t.edit:t.add}</h2><p>Keep your field kit relevant to the engagement.</p></div><button className="icon-button" onClick={onClose} aria-label={t.close}><X size={18}/></button></div>
    <form onSubmit={submit} className="tool-form"><label className="form-field full-field"><span>{t.nameField} <b>*</b></span><input autoFocus required maxLength={80} value={name} onChange={event=>setName(event.target.value)} placeholder="e.g. Nmap" dir="auto" /></label>
      <label className="form-field"><span>{t.categoryField} <b>*</b></span><select value={category} onChange={event=>setCategory(event.target.value)}>{categories.map(item=><option key={item.id} value={item.id}>{item.name}</option>)}</select></label>
      <label className="form-field"><span>{t.pricingField}</span><select value={pricing} onChange={event=>setPricing(event.target.value as Pricing)}><option>Free</option><option>Freemium</option><option>Paid</option></select></label>
      <div className="form-field full-field"><span>{t.platformField} <b>*</b></span><div className="platform-checks">{platformOptions.map(item=><label key={item} className={`platform-check ${platforms.includes(item)?'checked':''}`}><input type="checkbox" checked={platforms.includes(item)} onChange={()=>togglePlatform(item)}/><span className="check-box">{platforms.includes(item)&&<Check size={11}/>}</span>{item}</label>)}</div></div>
      <label className="form-field"><span>{t.skillField}</span><select value={level} onChange={event=>setLevel(event.target.value as Level)}>{levelOptions.map(item=><option key={item}>{item}</option>)}</select></label>
      <label className="form-field full-field"><span>{t.desc} <b>*</b></span><textarea required maxLength={240} rows={2} value={description} onChange={event=>setDescription(event.target.value)} placeholder="A concise overview and authorized use case" /></label>
      <label className="form-field full-field"><span>{t.urlField}</span><input type="url" value={url} onChange={event=>setUrl(event.target.value)} placeholder="https://" /></label>
      <label className="form-field full-field"><span>{t.cliField}</span><textarea value={cli} onChange={event=>setCli(event.target.value)} rows={2} placeholder="# Use a non-destructive, authorized lab example" dir="ltr" className="mono-input" /></label>
      <div className="form-actions"><button type="button" className="button-secondary" onClick={onClose}>{t.cancel}</button><button type="submit" className="button-primary"><Check size={15}/>{t.save}</button></div>
    </form></section></div>;
}

export default App;
