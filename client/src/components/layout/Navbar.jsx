import { useState, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Menu, Bell, Search, LogOut, User, Settings,
  ChevronDown, X, Check, CheckCheck, Package,
  LayoutDashboard, Phone, ShoppingCart, TrendingUp,
  AlertTriangle, Info, CheckCircle2, Zap, Loader2,
  Star, Tag, Layers, ExternalLink, ArrowRight,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { fetchProducts } from '../../services/dummyjson';

// ─── Static pages + stats ─────────────────────────────────────────────────────
const STATIC_DATA = [
  { type: 'page', label: 'Dashboard',      sub: 'Overview & stats',       icon: LayoutDashboard, path: '/dashboard'          },
  { type: 'page', label: 'Products',        sub: 'Manage your products',   icon: Package,         path: '/dashboard/products' },
  { type: 'page', label: 'Contact',         sub: 'Inquiries & messages',   icon: Phone,           path: '/dashboard/contact'  },
  { type: 'page', label: 'Profile',         sub: 'Your account details',   icon: User,            path: '/dashboard/profile'  },
  { type: 'page', label: 'Settings',        sub: 'Business settings',      icon: Settings,        path: '/dashboard/settings' },
  { type: 'stat', label: 'Revenue Report',  sub: '₹4,82,000 this month',   icon: TrendingUp,      path: '/dashboard'          },
  { type: 'stat', label: 'Orders Today',    sub: '24 new orders',          icon: ShoppingCart,    path: '/dashboard'          },
];

const INIT_NOTIFS = [
  { id: 1, type: 'order',   title: 'New order received',      body: 'Order #JSL-1041 placed by Ramesh Singh', time: '2m ago', read: false },
  { id: 2, type: 'success', title: 'Revenue target reached',  body: 'Monthly target of ₹5L achieved 🎉',     time: '1h ago', read: false },
  { id: 3, type: 'warning', title: 'Low stock alert',         body: 'Tube Light 20W — only 8 units left',    time: '3h ago', read: false },
  { id: 4, type: 'info',    title: 'System update completed', body: 'Dashboard updated to v2.4.1',           time: '5h ago', read: true  },
  { id: 5, type: 'order',   title: 'New order received',      body: 'Order #JSL-1040 placed by Sunita Devi', time: '1d ago', read: true  },
];

const NOTIF_STYLE = {
  order:   { icon: ShoppingCart,  color: '#3b82f6', bg: 'rgba(59,130,246,0.12)'  },
  success: { icon: CheckCircle2,  color: '#22c55e', bg: 'rgba(34,197,94,0.12)'   },
  warning: { icon: AlertTriangle, color: '#f59e0b', bg: 'rgba(245,158,11,0.12)'  },
  info:    { icon: Info,          color: '#a78bfa', bg: 'rgba(167,139,250,0.12)' },
};

const TYPE_LABEL = { page: 'Page', product: 'Product', stat: 'Metric' };
const TYPE_COLOR = {
  page:    'rgba(59,130,246,0.7)',
  product: 'rgba(245,158,11,0.7)',
  stat:    'rgba(34,197,94,0.7)',
};

// ─── Stock color helper ───────────────────────────────────────────────────────
const stockColor = (s) => s > 50 ? '#22c55e' : s > 10 ? '#f59e0b' : '#ef4444';
const stockLabel = (s) => s > 50 ? 'In Stock'  : s > 10 ? 'Low Stock' : 'Critical';

// ─── Product Detail Modal ─────────────────────────────────────────────────────
function ProductModal({ product, onClose, onGoToProducts }) {
  return (
    <motion.div
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      onClick={e => e.target === e.currentTarget && onClose()}
      style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(10px)', zIndex: 300, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20 }}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.92, y: 24 }}
        animate={{ opacity: 1, scale: 1,    y: 0  }}
        exit={{    opacity: 0, scale: 0.92, y: 24 }}
        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
        style={{ width: '100%', maxWidth: 480, background: 'rgba(12,12,20,0.98)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 22, overflow: 'hidden', boxShadow: '0 40px 100px rgba(0,0,0,0.7)' }}
      >
        {/* Amber top bar */}
        <div style={{ height: 3, background: 'linear-gradient(90deg,transparent,rgba(245,158,11,0.9) 40%,rgba(251,191,36,0.6) 70%,transparent)' }} />

        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px 20px', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <div style={{ width: 28, height: 28, borderRadius: 8, background: 'rgba(245,158,11,0.1)', border: '1px solid rgba(245,158,11,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Package size={13} style={{ color: '#f59e0b' }} />
            </div>
            <span style={{ fontSize: 13, fontWeight: 700, color: 'rgba(255,255,255,0.8)' }}>Product Details</span>
          </div>
          <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 4, color: 'rgba(255,255,255,0.3)', borderRadius: 6, display: 'flex', transition: 'color 0.2s' }}
            onMouseEnter={e => e.currentTarget.style.color = 'rgba(255,255,255,0.8)'}
            onMouseLeave={e => e.currentTarget.style.color = 'rgba(255,255,255,0.3)'}>
            <X size={17} />
          </button>
        </div>

        {/* Product image + title */}
        <div style={{ padding: '20px 20px 0' }}>
          <div style={{ display: 'flex', gap: 16, alignItems: 'flex-start' }}>
            {/* Image */}
            <div style={{ width: 90, height: 90, borderRadius: 14, overflow: 'hidden', flexShrink: 0, background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              {product.thumbnail ? (
                <img src={product.thumbnail} alt={product.title}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  onError={e => { e.target.style.display = 'none'; e.target.nextSibling.style.display = 'flex'; }} />
              ) : null}
              <div style={{ display: product.thumbnail ? 'none' : 'flex', alignItems: 'center', justifyContent: 'center', width: '100%', height: '100%' }}>
                <Package size={28} style={{ color: 'rgba(255,255,255,0.15)' }} />
              </div>
            </div>

            {/* Title + badges */}
            <div style={{ flex: 1, minWidth: 0 }}>
              <h3 style={{ fontSize: 16, fontWeight: 700, color: 'rgba(255,255,255,0.92)', margin: '0 0 8px', lineHeight: 1.3 }}>
                {product.title}
              </h3>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                {/* Category */}
                <span style={{ fontSize: 10, fontWeight: 700, padding: '3px 8px', borderRadius: 20, background: 'rgba(59,130,246,0.12)', border: '1px solid rgba(59,130,246,0.25)', color: 'rgba(59,130,246,0.9)', textTransform: 'capitalize', letterSpacing: '0.04em' }}>
                  {product.category}
                </span>
                {/* Brand */}
                {product.brand && (
                  <span style={{ fontSize: 10, fontWeight: 600, padding: '3px 8px', borderRadius: 20, background: 'rgba(167,139,250,0.1)', border: '1px solid rgba(167,139,250,0.2)', color: 'rgba(167,139,250,0.85)' }}>
                    {product.brand}
                  </span>
                )}
                {/* Stock badge */}
                <span style={{ fontSize: 10, fontWeight: 700, padding: '3px 8px', borderRadius: 20, background: `${stockColor(product.stock)}18`, border: `1px solid ${stockColor(product.stock)}35`, color: stockColor(product.stock) }}>
                  {stockLabel(product.stock)}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Stats grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 10, padding: '16px 20px' }}>
          {[
            { label: 'Price',       value: `$${product.price}`,                        color: '#f59e0b', icon: Tag    },
            { label: 'Stock',       value: `${product.stock} units`,                    color: stockColor(product.stock), icon: Layers },
            { label: 'Rating',      value: `${product.rating?.toFixed(1) ?? '—'} ★`,   color: '#fbbf24', icon: Star   },
          ].map(({ label, value, color, icon: Icon }) => (
            <div key={label} style={{ borderRadius: 12, padding: '12px 14px', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)', textAlign: 'center' }}>
              <Icon size={14} style={{ color, margin: '0 auto 6px', display: 'block' }} />
              <p style={{ fontSize: 14, fontWeight: 700, color: 'rgba(255,255,255,0.88)', margin: '0 0 2px', lineHeight: 1 }}>{value}</p>
              <p style={{ fontSize: 10, color: 'rgba(255,255,255,0.3)', margin: 0, letterSpacing: '0.04em' }}>{label}</p>
            </div>
          ))}
        </div>

        {/* Description */}
        {product.description && (
          <div style={{ margin: '0 20px', padding: '12px 14px', borderRadius: 10, background: 'rgba(255,255,255,0.025)', border: '1px solid rgba(255,255,255,0.06)' }}>
            <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.45)', margin: '0 0 4px', fontWeight: 600, letterSpacing: '0.04em', textTransform: 'uppercase' }}>Description</p>
            <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.55)', margin: 0, lineHeight: 1.6 }}>
              {product.description.length > 120 ? product.description.slice(0, 120) + '…' : product.description}
            </p>
          </div>
        )}

        {/* Discount */}
        {product.discountPercentage > 0 && (
          <div style={{ margin: '10px 20px 0', padding: '10px 14px', borderRadius: 10, background: 'rgba(34,197,94,0.06)', border: '1px solid rgba(34,197,94,0.15)', display: 'flex', alignItems: 'center', gap: 8 }}>
            <Tag size={13} style={{ color: '#22c55e', flexShrink: 0 }} />
            <p style={{ fontSize: 12, color: 'rgba(34,197,94,0.85)', margin: 0, fontWeight: 600 }}>
              {product.discountPercentage?.toFixed(1)}% discount available on this product
            </p>
          </div>
        )}

        {/* Action buttons */}
        <div style={{ display: 'flex', gap: 10, padding: '16px 20px 20px' }}>
          <button onClick={onClose} style={{ flex: 1, padding: '11px', borderRadius: 11, border: '1px solid rgba(255,255,255,0.09)', background: 'transparent', color: 'rgba(255,255,255,0.4)', fontSize: 13, fontWeight: 600, cursor: 'pointer', fontFamily: 'inherit', transition: 'all 0.2s' }}
            onMouseEnter={e => e.currentTarget.style.borderColor = 'rgba(255,255,255,0.2)'}
            onMouseLeave={e => e.currentTarget.style.borderColor = 'rgba(255,255,255,0.09)'}>
            Close
          </button>
          <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
            onClick={onGoToProducts}
            style={{ flex: 2, padding: '11px', borderRadius: 11, border: 'none', background: 'linear-gradient(135deg,#f59e0b,#d97706)', color: '#1a0f00', fontSize: 13, fontWeight: 700, cursor: 'pointer', fontFamily: 'inherit', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 7, boxShadow: '0 4px 16px rgba(245,158,11,0.25)' }}>
            View All Products <ArrowRight size={14} />
          </motion.button>
        </div>
      </motion.div>
    </motion.div>
  );
}

// ─── Main Navbar ──────────────────────────────────────────────────────────────
export default function Navbar({ onMenuClick }) {
  const { user, logout } = useAuth();
  const navigate         = useNavigate();

  const [dropdownOpen,   setDropdownOpen]   = useState(false);
  const [notifsOpen,     setNotifsOpen]     = useState(false);
  const [notifs,         setNotifs]         = useState(INIT_NOTIFS);
  const [query,          setQuery]          = useState('');
  const [searchOpen,     setSearchOpen]     = useState(false);
  const [searchResults,  setSearchResults]  = useState([]);
  const [searching,      setSearching]      = useState(false);
  const [activeProduct,  setActiveProduct]  = useState(null); // ← product modal

  const dropdownRef    = useRef(null);
  const notifRef       = useRef(null);
  const searchRef      = useRef(null);
  const searchInputRef = useRef(null);
  const debounceRef    = useRef(null);
  const unreadCount    = notifs.filter(n => !n.read).length;

  useEffect(() => {
    const handler = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) setDropdownOpen(false);
      if (notifRef.current    && !notifRef.current.contains(e.target))    setNotifsOpen(false);
      if (searchRef.current   && !searchRef.current.contains(e.target))   setSearchOpen(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  // ── Live search ───────────────────────────────────────────────────────────
  const handleSearch = useCallback((val) => {
    setQuery(val);
    if (debounceRef.current) clearTimeout(debounceRef.current);
    if (!val.trim()) { setSearchResults([]); setSearchOpen(false); setSearching(false); return; }
    setSearchOpen(true);
    setSearching(true);

    debounceRef.current = setTimeout(async () => {
      const q = val.toLowerCase();
      const staticResults = STATIC_DATA
        .filter(d => d.label.toLowerCase().includes(q) || d.sub.toLowerCase().includes(q))
        .slice(0, 3);
      try {
        const data = await fetchProducts(6, 0, val);
        const productResults = (data.products || []).map(p => ({
          type: 'product', label: p.title,
          sub: `${p.category} · $${p.price} · Stock: ${p.stock}`,
          icon: Zap, path: '/dashboard/products',
          _raw: p, // ← full product object store karo
        }));
        setSearchResults([...staticResults, ...productResults].slice(0, 8));
      } catch {
        setSearchResults(staticResults);
      } finally {
        setSearching(false);
      }
    }, 300);
  }, []);

  // ── Item click handler ────────────────────────────────────────────────────
  const handleSearchSelect = (item) => {
    if (item.type === 'product' && item._raw) {
      // Product → modal kholo
      setActiveProduct(item._raw);
      setSearchOpen(false);
      setQuery('');
    } else {
      // Page/stat → navigate karo
      navigate(item.path);
      setQuery('');
      setSearchOpen(false);
      searchInputRef.current?.blur();
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && searchResults.length > 0) handleSearchSelect(searchResults[0]);
    if (e.key === 'Escape') { setSearchOpen(false); searchInputRef.current?.blur(); }
  };

  const markRead    = (id) => setNotifs(p => p.map(n => n.id === id ? { ...n, read: true } : n));
  const markAllRead = ()   => setNotifs(p => p.map(n => ({ ...n, read: true })));
  const clearAll    = ()   => setNotifs([]);
  const removeNotif = (id) => setNotifs(p => p.filter(n => n.id !== id));
  const handleLogout   = () => { logout(); navigate('/login'); };
  const handleProfile  = () => { setDropdownOpen(false); navigate('/dashboard/profile'); };
  const handleSettings = () => { setDropdownOpen(false); navigate('/dashboard/settings'); };

  return (
    <>
      {/* ── Product Detail Modal ─────────────────────────────────────────── */}
      <AnimatePresence>
        {activeProduct && (
          <ProductModal
            product={activeProduct}
            onClose={() => setActiveProduct(null)}
            onGoToProducts={() => { setActiveProduct(null); navigate('/dashboard/products'); }}
          />
        )}
      </AnimatePresence>

      <header className="sticky top-0 z-30 flex h-16 items-center gap-4 border-b border-white/5 glass-strong px-4 lg:px-8">

        <button onClick={onMenuClick} className="rounded-lg p-2 text-zinc-400 transition-colors hover:bg-white/5 hover:text-white lg:hidden">
          <Menu className="h-5 w-5" />
        </button>

        {/* ── Search ─────────────────────────────────────────────────────── */}
        <div ref={searchRef} className="relative hidden flex-1 max-w-md sm:block">
          {searching
            ? <Loader2 className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-amber-500 animate-spin z-10" />
            : <Search  className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500 z-10" />
          }
          <input
            ref={searchInputRef}
            type="text" value={query}
            onChange={e => handleSearch(e.target.value)}
            onFocus={() => { if (query) setSearchOpen(true); }}
            onKeyDown={handleKeyDown}
            placeholder="Search pages, products, metrics…"
            className="w-full rounded-xl border border-white/10 bg-white/5 py-2 pl-10 pr-8 text-sm text-zinc-100 placeholder:text-zinc-600 focus:border-amber-500/50 focus:outline-none focus:ring-2 focus:ring-amber-500/20"
          />
          {query && (
            <button onClick={() => { setQuery(''); setSearchOpen(false); setSearchResults([]); }} className="absolute right-3 top-1/2 -translate-y-1/2">
              <X className="h-3.5 w-3.5 text-zinc-500 hover:text-zinc-300" />
            </button>
          )}

          <AnimatePresence>
            {searchOpen && (
              <motion.div
                initial={{ opacity: 0, y: 6, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 6, scale: 0.98 }}
                transition={{ duration: 0.15 }}
                style={{ position: 'absolute', top: 'calc(100% + 8px)', left: 0, right: 0, zIndex: 50, background: 'rgba(14,14,20,0.97)', backdropFilter: 'blur(20px)', border: '1px solid rgba(255,255,255,0.09)', borderRadius: 14, boxShadow: '0 16px 48px rgba(0,0,0,0.5)', overflow: 'hidden' }}
              >
                {searching && (
                  <div style={{ padding: '18px', textAlign: 'center' }}>
                    <Loader2 size={18} style={{ color: '#f59e0b', margin: '0 auto 8px', display: 'block', animation: 'spin 1s linear infinite' }} />
                    <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.35)', margin: 0 }}>
                      Searching for "<strong style={{ color: 'rgba(255,255,255,0.6)' }}>{query}</strong>"…
                    </p>
                  </div>
                )}

                {!searching && searchResults.length > 0 && (
                  <>
                    <p style={{ padding: '10px 14px 6px', fontSize: 10, fontWeight: 700, letterSpacing: '0.08em', color: 'rgba(255,255,255,0.25)', textTransform: 'uppercase' }}>
                      {searchResults.length} result{searchResults.length !== 1 ? 's' : ''} for "{query}"
                    </p>
                    {searchResults.map((item, i) => (
                      <button key={i} onClick={() => handleSearchSelect(item)}
                        style={{ width: '100%', display: 'flex', alignItems: 'center', gap: 11, padding: '9px 14px', border: 'none', cursor: 'pointer', textAlign: 'left', background: 'transparent', transition: 'background 0.15s', fontFamily: 'inherit' }}
                        onMouseEnter={e => e.currentTarget.style.background = 'rgba(245,158,11,0.07)'}
                        onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                      >
                        <div style={{ width: 32, height: 32, borderRadius: 8, flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.07)', overflow: 'hidden' }}>
                          {item.type === 'product' && item._raw?.thumbnail
                            ? <img src={item._raw.thumbnail} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                            : <item.icon size={14} style={{ color: 'rgba(245,158,11,0.75)' }} />
                          }
                        </div>
                        <div style={{ flex: 1, minWidth: 0 }}>
                          <p style={{ fontSize: 13, fontWeight: 600, color: 'rgba(255,255,255,0.85)', margin: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                            {item.label}
                          </p>
                          <p style={{ fontSize: 11, color: 'rgba(255,255,255,0.3)', margin: '2px 0 0', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                            {item.sub}
                          </p>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexShrink: 0 }}>
                          <span style={{ fontSize: 9, fontWeight: 700, letterSpacing: '0.07em', padding: '2px 7px', borderRadius: 20, textTransform: 'uppercase', color: TYPE_COLOR[item.type], background: TYPE_COLOR[item.type].replace('0.7', '0.1'), border: `1px solid ${TYPE_COLOR[item.type].replace('0.7', '0.2')}` }}>
                            {TYPE_LABEL[item.type]}
                          </span>
                          {item.type === 'product' && (
                            <ExternalLink size={11} style={{ color: 'rgba(255,255,255,0.2)' }} />
                          )}
                        </div>
                      </button>
                    ))}
                    <div style={{ padding: '8px 14px 10px', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
                      <p style={{ fontSize: 10, color: 'rgba(255,255,255,0.2)', margin: 0 }}>
                        Click product to preview details · ↵ Enter for first result
                      </p>
                    </div>
                  </>
                )}

                {!searching && searchResults.length === 0 && (
                  <div style={{ padding: '24px', textAlign: 'center' }}>
                    <Search size={20} style={{ color: 'rgba(255,255,255,0.15)', margin: '0 auto 8px', display: 'block' }} />
                    <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.35)', margin: 0 }}>
                      No results for "<strong style={{ color: 'rgba(255,255,255,0.5)' }}>{query}</strong>"
                    </p>
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="ml-auto flex items-center gap-2">

          {/* ── Notifications ──────────────────────────────────────────────── */}
          <div ref={notifRef} className="relative">
            <button onClick={() => setNotifsOpen(v => !v)} className="relative rounded-lg p-2 text-zinc-400 transition-colors hover:bg-white/5 hover:text-white">
              <Bell className="h-5 w-5" />
              {unreadCount > 0 && (
                <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} className="absolute right-1 top-1 flex h-4 w-4 items-center justify-center rounded-full bg-amber-500 text-[9px] font-bold text-black">
                  {unreadCount > 9 ? '9+' : unreadCount}
                </motion.span>
              )}
            </button>
            <AnimatePresence>
              {notifsOpen && (
                <motion.div initial={{ opacity:0, y:8, scale:0.97 }} animate={{ opacity:1, y:0, scale:1 }} exit={{ opacity:0, y:8, scale:0.97 }} transition={{ duration:0.18 }}
                  style={{ position:'absolute', right:0, top:'calc(100% + 8px)', width:320, zIndex:50, background:'rgba(14,14,20,0.97)', backdropFilter:'blur(20px)', border:'1px solid rgba(255,255,255,0.09)', borderRadius:16, boxShadow:'0 20px 60px rgba(0,0,0,0.55)', overflow:'hidden' }}>
                  <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', padding:'14px 16px 10px', borderBottom:'1px solid rgba(255,255,255,0.06)' }}>
                    <div style={{ display:'flex', alignItems:'center', gap:8 }}>
                      <span style={{ fontSize:13, fontWeight:700, color:'rgba(255,255,255,0.85)' }}>Notifications</span>
                      {unreadCount > 0 && <span style={{ fontSize:10, fontWeight:700, padding:'2px 7px', borderRadius:20, background:'rgba(245,158,11,0.15)', border:'1px solid rgba(245,158,11,0.3)', color:'#f59e0b' }}>{unreadCount} new</span>}
                    </div>
                    {notifs.length > 0 && (
                      <div style={{ display:'flex', gap:4 }}>
                        {unreadCount > 0 && (
                          <button onClick={markAllRead} style={{ display:'flex', alignItems:'center', gap:4, padding:'4px 8px', borderRadius:7, border:'none', cursor:'pointer', background:'rgba(255,255,255,0.05)', color:'rgba(255,255,255,0.45)', fontSize:11, fontFamily:'inherit', transition:'all 0.2s' }}
                            onMouseEnter={e=>{e.currentTarget.style.background='rgba(245,158,11,0.1)';e.currentTarget.style.color='#f59e0b';}}
                            onMouseLeave={e=>{e.currentTarget.style.background='rgba(255,255,255,0.05)';e.currentTarget.style.color='rgba(255,255,255,0.45)';}}>
                            <CheckCheck size={11}/> All read
                          </button>
                        )}
                        <button onClick={clearAll} style={{ display:'flex', alignItems:'center', gap:4, padding:'4px 8px', borderRadius:7, border:'none', cursor:'pointer', background:'rgba(255,255,255,0.05)', color:'rgba(255,255,255,0.45)', fontSize:11, fontFamily:'inherit', transition:'all 0.2s' }}
                          onMouseEnter={e=>{e.currentTarget.style.background='rgba(239,68,68,0.1)';e.currentTarget.style.color='rgba(239,68,68,0.8)';}}
                          onMouseLeave={e=>{e.currentTarget.style.background='rgba(255,255,255,0.05)';e.currentTarget.style.color='rgba(255,255,255,0.45)';}}>
                          <X size={11}/> Clear
                        </button>
                      </div>
                    )}
                  </div>
                  <div style={{ maxHeight:340, overflowY:'auto' }}>
                    <AnimatePresence>
                      {notifs.length === 0 ? (
                        <motion.div initial={{opacity:0}} animate={{opacity:1}} style={{ padding:'32px 16px', textAlign:'center' }}>
                          <Bell size={28} style={{ color:'rgba(255,255,255,0.1)', margin:'0 auto 10px', display:'block' }}/>
                          <p style={{ fontSize:13, color:'rgba(255,255,255,0.3)', margin:0 }}>You're all caught up!</p>
                          <p style={{ fontSize:11, color:'rgba(255,255,255,0.18)', margin:'4px 0 0' }}>No notifications right now</p>
                        </motion.div>
                      ) : notifs.map(n => {
                        const st = NOTIF_STYLE[n.type]; const Icon = st.icon;
                        return (
                          <motion.div key={n.id} layout initial={{opacity:0,x:20}} animate={{opacity:1,x:0}} exit={{opacity:0,x:-20,height:0,padding:0}} transition={{duration:0.22}}
                            onClick={()=>markRead(n.id)}
                            style={{ display:'flex', alignItems:'flex-start', gap:11, padding:'12px 14px', cursor:'pointer', position:'relative', background:n.read?'transparent':'rgba(245,158,11,0.04)', borderBottom:'1px solid rgba(255,255,255,0.04)', transition:'background 0.15s' }}
                            onMouseEnter={e=>e.currentTarget.style.background='rgba(255,255,255,0.04)'}
                            onMouseLeave={e=>e.currentTarget.style.background=n.read?'transparent':'rgba(245,158,11,0.04)'}>
                            {!n.read && <div style={{ position:'absolute', left:5, top:'50%', transform:'translateY(-50%)', width:5, height:5, borderRadius:'50%', background:'#f59e0b' }}/>}
                            <div style={{ width:34, height:34, borderRadius:9, flexShrink:0, display:'flex', alignItems:'center', justifyContent:'center', background:st.bg, border:`1px solid ${st.color}28` }}>
                              <Icon size={15} style={{ color:st.color }}/>
                            </div>
                            <div style={{ flex:1, minWidth:0 }}>
                              <p style={{ fontSize:12, fontWeight:n.read?500:700, color:n.read?'rgba(255,255,255,0.6)':'rgba(255,255,255,0.88)', margin:0, lineHeight:1.4 }}>{n.title}</p>
                              <p style={{ fontSize:11, color:'rgba(255,255,255,0.32)', margin:'2px 0 0', overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>{n.body}</p>
                              <p style={{ fontSize:10, color:'rgba(255,255,255,0.2)', margin:'4px 0 0' }}>{n.time}</p>
                            </div>
                            <div style={{ display:'flex', flexDirection:'column', gap:4, flexShrink:0 }}>
                              {!n.read && <button onClick={e=>{e.stopPropagation();markRead(n.id);}} style={{ padding:4, border:'none', borderRadius:6, cursor:'pointer', background:'rgba(34,197,94,0.1)', color:'rgba(34,197,94,0.7)', display:'flex', transition:'all 0.15s' }} onMouseEnter={e=>{e.currentTarget.style.background='rgba(34,197,94,0.2)';e.currentTarget.style.color='#22c55e';}} onMouseLeave={e=>{e.currentTarget.style.background='rgba(34,197,94,0.1)';e.currentTarget.style.color='rgba(34,197,94,0.7)';}}>
                                <Check size={11}/>
                              </button>}
                              <button onClick={e=>{e.stopPropagation();removeNotif(n.id);}} style={{ padding:4, border:'none', borderRadius:6, cursor:'pointer', background:'rgba(255,255,255,0.05)', color:'rgba(255,255,255,0.25)', display:'flex', transition:'all 0.15s' }} onMouseEnter={e=>{e.currentTarget.style.background='rgba(239,68,68,0.12)';e.currentTarget.style.color='rgba(239,68,68,0.7)';}} onMouseLeave={e=>{e.currentTarget.style.background='rgba(255,255,255,0.05)';e.currentTarget.style.color='rgba(255,255,255,0.25)';}}>
                                <X size={11}/>
                              </button>
                            </div>
                          </motion.div>
                        );
                      })}
                    </AnimatePresence>
                  </div>
                  {notifs.length > 0 && <div style={{ padding:'10px 14px', borderTop:'1px solid rgba(255,255,255,0.05)', textAlign:'center' }}><p style={{ fontSize:11, color:'rgba(255,255,255,0.2)', margin:0 }}>Click notification to mark as read</p></div>}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* ── User Dropdown ──────────────────────────────────────────────── */}
          <div className="relative" ref={dropdownRef}>
            <button onClick={() => setDropdownOpen(!dropdownOpen)} className="flex items-center gap-2 rounded-xl px-2 py-1.5 transition-colors hover:bg-white/5">
              <img src={user?.avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${user?.name}`} alt={user?.name} className="h-8 w-8 rounded-lg bg-amber-500/20" />
              <span className="hidden text-sm font-medium text-zinc-200 sm:block">{user?.name}</span>
              <ChevronDown className="h-4 w-4 text-zinc-500" />
            </button>
            <AnimatePresence>
              {dropdownOpen && (
                <motion.div initial={{opacity:0,y:8}} animate={{opacity:1,y:0}} exit={{opacity:0,y:8}} className="absolute right-0 mt-2 w-48 glass rounded-xl p-1 shadow-xl">
                  <div className="border-b border-white/5 px-3 py-2">
                    <p className="text-sm font-medium text-white">{user?.name}</p>
                    <p className="text-xs text-zinc-500">{user?.email}</p>
                  </div>
                  <button onClick={handleProfile} className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-zinc-400 hover:bg-white/5 hover:text-white"><User className="h-4 w-4"/> Profile</button>
                  <button onClick={handleSettings} className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-zinc-400 hover:bg-white/5 hover:text-white"><Settings className="h-4 w-4"/> Settings</button>
                  <button onClick={handleLogout} className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-red-400 hover:bg-red-500/10"><LogOut className="h-4 w-4"/> Log out</button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>
      </header>
    </>
  );
}