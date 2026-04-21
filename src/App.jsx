import { useState, useEffect, useRef, useCallback } from 'react';
import {
  ShoppingBag, Heart, X, Plus, Minus, ArrowRight, Star,
  Search, Menu, AtSign, Globe, MessageCircle, Rss,
  ChevronRight, Quote, Mail, User, Send
} from 'lucide-react';

// ─── DATA ────────────────────────────────────────────────────────────────────

const PRODUCTS = [
  // Women's Products
  {
    id: 1, name: 'Silk Draped Midi Dress', brand: 'MAISON ÉLARA',
    price: 485, oldPrice: 620, category: 'womens', badge: 'new',
    rating: 4.8, reviews: 124,
    img: '/src/assets/Silk Draped Midi Dress.png',
  },
  {
    id: 2, name: 'Lumière Serum Collection', brand: 'CIEL BEAUTÉ',
    price: 210, oldPrice: null, category: 'womens', badge: 'hot',
    rating: 4.9, reviews: 87,
    img: '/src/assets/Lumière Serum Collection.png',
  },
  {
    id: 5, name: 'Merino Wrap Coat', brand: 'MAISON ÉLARA',
    price: 395, oldPrice: 590, category: 'womens', badge: 'sale',
    rating: 4.9, reviews: 178,
    img: '/src/assets/Merino Wrap Coat.png',
  },
  {
    id: 8, name: 'Croc-Embossed Mini Bag', brand: 'ORLA FINE',
    price: 245, oldPrice: null, category: 'womens', badge: 'new',
    rating: 4.7, reviews: 139,
    img: '/src/assets/Croc-Embossed Mini Bag.png',
  },
  // Men's Products
  {
    id: 9, name: 'Classic Oxford Shirt', brand: 'MANYAVAR',
    price: 320, oldPrice: 450, category: 'mens', badge: 'new',
    rating: 4.7, reviews: 89,
    img: '/src/assets/Classic Oxford Shirt.png',
  },
  {
    id: 10, name: 'Premium Leather Wallet', brand: 'HIDESIGN',
    price: 185, oldPrice: null, category: 'mens', badge: 'hot',
    rating: 4.8, reviews: 156,
    img: '/src/assets/Premium Leather Wallet.png',
  },
  {
    id: 11, name: 'Men\'s Grooming Kit', brand: 'THE MAN COMPANY',
    price: 145, oldPrice: 200, category: 'mens', badge: 'sale',
    rating: 4.6, reviews: 203,
    img: '/src/assets/Men\'s Grooming Kit.png',
  },
  {
    id: 12, name: 'Designer Kurta Set', brand: 'BIBA',
    price: 275, oldPrice: null, category: 'mens', badge: 'new',
    rating: 4.9, reviews: 67,
    img: '/src/assets/Designer Kurta Set.png',
  },
  // Jewelry Products
  {
    id: 4, name: 'Gold Leaf Statement Ring', brand: 'ORLA FINE',
    price: 165, oldPrice: null, category: 'jewelry', badge: 'new',
    rating: 4.6, reviews: 203,
    img: '/src/assets/Gold Leaf Statement Ring.png',
  },
  {
    id: 13, name: 'Diamond Pendant Necklace', brand: 'TANISHQ',
    price: 890, oldPrice: 1200, category: 'jewelry', badge: 'sale',
    rating: 4.8, reviews: 145,
    img: '/src/assets/Diamond Pendant Necklace.png',
  },
  {
    id: 14, name: 'Pearl Drop Earrings', brand: 'KALYAN JEWELLERS',
    price: 320, oldPrice: null, category: 'jewelry', badge: 'new',
    rating: 4.7, reviews: 89,
    img: '/src/assets/Pearl Drop Earrings.png',
  },
  // Home & Living (keeping as separate)
  {
    id: 3, name: 'Woven Rattan Side Table', brand: 'ATELIER FORM',
    price: 340, oldPrice: 490, category: 'home', badge: 'sale',
    rating: 4.7, reviews: 56,
    img: '/src/assets/Woven Rattan Side Table.png',
  },
  {
    id: 6, name: 'Velvet Cushion Set', brand: 'ATELIER FORM',
    price: 120, oldPrice: null, category: 'home', badge: null,
    rating: 4.5, reviews: 44,
    img: '/src/assets/Velvet Cushion Set.png',
  },
];

const CATEGORIES = [
  {
    id: 1, name: 'Women\'s', count: 124, size: 'large',
    img: '/src/assets/Women\'s.png',
  },
  {
    id: 2, name: 'Men\'s', count: 98, size: 'small',
    img: '/src/assets/Men\'s.png',
  },
  {
    id: 3, name: 'Jewelry', count: 76, size: 'small',
    img: '/src/assets/jwelry.png',
  },
  {
    id: 4, name: 'Home & Living', count: 45, size: 'small',
    img: '/src/assets/Home & Living.png',
  },
];

const TESTIMONIALS = [
  {
    text: 'Every piece from this collection feels like wearing a love letter. The craftsmanship is unparalleled — I\'ve never worn anything so beautifully considered.',
    name: 'Isabelle Laurent', title: 'Creative Director, Paris', initial: 'I',
  },
  {
    text: 'Impeccable quality, sublime packaging, and a customer experience that rivals the finest ateliers. My wardrobe has never felt more intentional.',
    name: 'Amara Osei', title: 'Fashion Editor, Lagos', initial: 'A',
  },
  {
    text: 'The silk midi dress arrived like a dream. Worn it three times already and each time it draws compliments. Worth every penny and then some.',
    name: 'Sofia Reyes', title: 'Interior Designer, Madrid', initial: 'S',
  },
];

const FILTERS = ['All', 'Fashion', 'Beauty', 'Home', 'Accessories', 'Sale'];

const TICKER_TEXT = [
  'NEW ARRIVALS', 'FREE SHIPPING OVER $350', 'LUXURY EDITORIAL STYLE',
  'CURATED COLLECTIONS', 'ARTISAN CRAFTED', 'EXCLUSIVE OFFERS',
];

// ─── HELPERS ─────────────────────────────────────────────────────────────────

function Stars({ rating }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1,2,3,4,5].map(i => (
        <Star
          key={i}
          size={11}
          className={i <= Math.floor(rating) ? 'text-gold fill-gold' : 'text-gold/30 fill-gold/10'}
          style={{ color: i <= Math.floor(rating) ? '#C8A96E' : '#C8A96E44' }}
        />
      ))}
    </div>
  );
}

function Badge({ type }) {
  if (!type) return null;
  const map = {
    new:  { label: 'NEW',  bg: '#0F0E0C', color: '#C8A96E' },
    sale: { label: 'SALE', bg: '#8B3A3A', color: '#F5F0E8' },
    hot:  { label: 'HOT',  bg: '#C8A96E', color: '#0F0E0C' },
  };
  const s = map[type];
  return (
    <span
      className="absolute top-3 left-3 z-10 px-2 py-0.5 text-[10px] tracking-widest font-mono font-medium"
      style={{ background: s.bg, color: s.color }}
    >
      {s.label}
    </span>
  );
}

// ─── HOOKS ───────────────────────────────────────────────────────────────────

function useScrolled(threshold = 60) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > threshold);
    window.addEventListener('scroll', fn, { passive: true });
    return () => window.removeEventListener('scroll', fn);
  }, [threshold]);
  return scrolled;
}

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal');
    if (!els.length) return;
    const io = new IntersectionObserver(
      (entries) => entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); } }),
      { threshold: 0.12 }
    );
    els.forEach(el => io.observe(el));
    return () => io.disconnect();
  }, []);
}

// ─── NAVBAR ──────────────────────────────────────────────────────────────────

function Navbar({ cartCount, onCartOpen }) {
  const scrolled = useScrolled(60);
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-40 transition-all duration-500"
      style={{
        background: scrolled ? 'rgba(245,240,232,0.92)' : 'transparent',
        backdropFilter: scrolled ? 'blur(14px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(200,169,110,0.2)' : '1px solid transparent',
      }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10 flex items-center justify-between h-16 lg:h-20">
        {/* Logo */}
        <a href="#" className="text-3xl lg:text-4xl tracking-widest" style={{ fontFamily: '"Bebas Neue", cursive', color: '#0F0E0C' }}>
          <span style={{ fontFamily: '"Bebas Neue", cursive', color: '#0F0E0C' }}>LUXE</span><span style={{ color: '#C8A96E' }}>.</span><span style={{ fontFamily: '"Bebas Neue", cursive', color: '#0F0E0C' }}>COLLECTIVE</span>
        </a>

        {/* Desktop Nav */}
        <ul className="hidden lg:flex items-center gap-10">
          {['Women\'s', 'Men\'s', 'Jewelry', 'Home', 'About'].map(link => (
            <li key={link}>
              <a
                href={`#${link.toLowerCase()}`}
                className="text-[11px] tracking-widest uppercase transition-colors duration-200"
                style={{ fontFamily: '"DM Mono", monospace', color: '#0F0E0C' }}
                onMouseEnter={e => e.target.style.color = '#C8A96E'}
                onMouseLeave={e => e.target.style.color = '#0F0E0C'}
              >
                {link}
              </a>
            </li>
          ))}
        </ul>

        {/* Right actions */}
        <div className="flex items-center gap-4">
          <button className="hidden lg:flex items-center gap-2 text-[11px] tracking-widest uppercase" style={{ fontFamily: '"DM Mono", monospace' }}>
            <Search size={15} style={{ color: '#0F0E0C' }} />
          </button>
          <button
            onClick={onCartOpen}
            className="relative flex items-center gap-2 px-4 py-2 transition-all duration-200"
            style={{ border: '1px solid #C8A96E' }}
            onMouseEnter={e => { e.currentTarget.style.background = '#C8A96E'; e.currentTarget.querySelector('svg').style.color = '#0F0E0C'; e.currentTarget.querySelector('span.label') && (e.currentTarget.querySelector('span.label').style.color = '#0F0E0C'); }}
            onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.querySelector('svg').style.color = '#0F0E0C'; e.currentTarget.querySelector('span.label') && (e.currentTarget.querySelector('span.label').style.color = '#0F0E0C'); }}
          >
            <ShoppingBag size={16} style={{ color: '#0F0E0C' }} />
            <span className="label hidden lg:inline text-[10px] tracking-widest" style={{ fontFamily: '"DM Mono", monospace', color: '#0F0E0C' }}>BAG</span>
            {cartCount > 0 && (
              <span
                className="absolute -top-2 -right-2 w-5 h-5 flex items-center justify-center text-[10px] font-bold rounded-full"
                style={{ background: '#8B3A3A', color: '#F5F0E8', fontFamily: '"DM Mono", monospace' }}
              >
                {cartCount}
              </span>
            )}
          </button>
          <button className="lg:hidden" onClick={() => setMenuOpen(!menuOpen)}>
            <Menu size={22} style={{ color: '#0F0E0C' }} />
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="lg:hidden px-6 pb-6 pt-2" style={{ background: 'rgba(245,240,232,0.97)', borderTop: '1px solid rgba(200,169,110,0.2)' }}>
          {['Women\'s', 'Men\'s', 'Jewelry', 'Home', 'About'].map(link => (
            <a key={link} href={`#${link.toLowerCase()}`} onClick={() => setMenuOpen(false)}
              className="block py-3 text-[12px] tracking-widest uppercase border-b"
              style={{ fontFamily: '"DM Mono", monospace', borderColor: 'rgba(200,169,110,0.2)' }}
            >
              {link}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}

// ─── HERO ────────────────────────────────────────────────────────────────────

function Hero({ onShop }) {
  return (
    <section className="min-h-screen grid lg:grid-cols-2" style={{ background: '#F5F0E8' }}>
      {/* Left */}
      <div className="flex flex-col justify-center px-8 lg:px-16 xl:px-24 pt-28 pb-16 lg:pt-24 xl:pt-28">
        <div className="flex items-center gap-3 mb-8">
          <span className="gold-line" style={{ width: '60px', height: '2px', display: 'inline-block', background: '#C8A96E' }} />
          <span className="text-[10px] tracking-[0.3em] uppercase" style={{ fontFamily: '"DM Mono", monospace', color: '#C8A96E' }}>
            SS 2026 Collection
          </span>
        </div>
        <h1
          className="text-6xl lg:text-7xl xl:text-8xl leading-none mb-8"
          style={{ fontFamily: '"Cormorant Garamond", serif', color: '#0F0E0C', fontWeight: 300, lineHeight: 1.02 }}
        >
          The Art of<br />
          <em style={{ fontStyle: 'italic', fontWeight: 400 }}>Dressing</em><br />
          Beautifully
        </h1>
        <p className="text-[12px] leading-relaxed mb-10 max-w-sm"
          style={{ fontFamily: '"DM Mono", monospace', color: '#6B6560', lineHeight: 1.9 }}>
          Curated luxury pieces for those who believe that style is not just what you wear —
          it is every detail of how you inhabit the world.
        </p>
        <div className="flex flex-wrap gap-4">
          <button
            onClick={onShop}
            className="flex items-center gap-3 px-8 py-4 text-[11px] tracking-widest uppercase transition-all duration-300 group"
            style={{ background: '#0F0E0C', color: '#F5F0E8', fontFamily: '"DM Mono", monospace' }}
            onMouseEnter={e => e.currentTarget.style.background = '#C8A96E'}
            onMouseLeave={e => e.currentTarget.style.background = '#0F0E0C'}
          >
            Shop the Edit
            <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
          </button>
          <button
            className="flex items-center gap-3 px-8 py-4 text-[11px] tracking-widest uppercase transition-all duration-300"
            style={{ border: '1px solid #0F0E0C', color: '#0F0E0C', fontFamily: '"DM Mono", monospace', background: 'transparent' }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = '#C8A96E'; e.currentTarget.style.color = '#C8A96E'; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = '#0F0E0C'; e.currentTarget.style.color = '#0F0E0C'; }}
          >
            Our Story
          </button>
        </div>
        <div className="flex items-center gap-8 mt-16 pt-8" style={{ borderTop: '1px solid rgba(200,169,110,0.3)' }}>
          {[['2.4K', 'Products'], ['180+', 'Brands'], ['94%', 'Satisfaction']].map(([num, label]) => (
            <div key={label}>
              <div className="text-2xl font-light" style={{ fontFamily: '"Cormorant Garamond", serif', color: '#0F0E0C' }}>{num}</div>
              <div className="text-[10px] tracking-widest uppercase" style={{ fontFamily: '"DM Mono", monospace', color: '#6B6560' }}>{label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Right — hero image */}
      <div className="relative hidden lg:flex overflow-hidden" style={{ background: '#1A1917', height: 'calc(100vh - 6rem)', marginTop: '6rem' }}>
        <div className="hero-img-wrap absolute inset-0 overflow-hidden">
          <img
            src="/src/assets/hero.png"
            alt="Luxury fashion editorial"
            className="w-full h-full object-cover"
            style={{ opacity: 0.85 }}
          />
        </div>
        {/* Gradient overlay */}
        <div className="absolute inset-0" style={{ background: 'linear-gradient(135deg, rgba(15,14,12,0.35) 0%, rgba(200,169,110,0.08) 100%)' }} />

        {/* Spinning circular badge */}
        <div className="absolute bottom-16 right-12 w-32 h-32">
          <div className="relative w-full h-full">
            {/* Spinning ring */}
            <svg
              className="absolute inset-0 w-full h-full animate-spin-slow"
              viewBox="0 0 120 120"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <circle cx="60" cy="60" r="56" stroke="#000000" strokeWidth="0.8" strokeDasharray="4 6" />
              {Array.from({ length: 14 }).map((_, i) => {
                const angle = (i * 360) / 14;
                const rad = (angle * Math.PI) / 180;
                const x = 60 + 48 * Math.cos(rad);
                const y = 60 + 48 * Math.sin(rad);
                return <circle key={i} cx={x} cy={y} r="1.5" fill="#000000" />;
              })}
            </svg>
            {/* Text path */}
            <svg
              className="absolute inset-0 w-full h-full animate-spin-slow"
              viewBox="0 0 120 120"
              xmlns="http://www.w3.org/2000/svg"
            >
              <defs>
                <path id="circlePath" d="M60,60 m-40,0 a40,40 0 1,1 80,0 a40,40 0 1,1 -80,0" />
              </defs>
              <text fill="#000000" style={{ fontSize: '7.5px', fontFamily: '"DM Mono", monospace', letterSpacing: '0.28em' }}>
                <textPath href="#circlePath">NEW SEASON 2026 • LUXE COLLECTIVE •</textPath>
              </text>
            </svg>
            {/* Inner content — counter-rotates */}
            <div className="absolute inset-0 flex items-center justify-center animate-counter-spin">
              <div className="text-center">
                <div className="text-[10px] tracking-widest uppercase" style={{ fontFamily: '"DM Mono", monospace', color: '#000000' }}>Shop</div>
                <div className="text-[10px] tracking-widest uppercase" style={{ fontFamily: '"DM Mono", monospace', color: '#000000' }}>Now</div>
              </div>
            </div>
          </div>
        </div>

        {/* Image annotation */}
        <div className="absolute top-16 left-8 flex items-center gap-3">
          <div className="w-8 h-px" style={{ background: '#000000' }} />
          <span className="text-[10px] tracking-widest uppercase" style={{ fontFamily: '"DM Mono", monospace', color: '#000000' }}>Editorial SS/26</span>
        </div>
      </div>
    </section>
  );
}

// ─── MARQUEE ─────────────────────────────────────────────────────────────────

function Marquee() {
  const items = [...TICKER_TEXT, ...TICKER_TEXT];
  return (
    <div className="overflow-hidden py-4" style={{ background: '#0F0E0C' }}>
      <div className="flex animate-marquee whitespace-nowrap" style={{ width: 'max-content' }}>
        {items.map((text, i) => (
          <span key={i} className="flex items-center gap-4 px-6" style={{ fontFamily: '"DM Mono", monospace', color: '#F5F0E8', fontSize: '11px', letterSpacing: '0.25em' }}>
            {text}
            <span style={{ color: '#C8A96E', fontSize: '8px' }}>◆</span>
          </span>
        ))}
      </div>
    </div>
  );
}

// ─── CATEGORIES ──────────────────────────────────────────────────────────────

function Categories() {
  return (
    <section id="categories" className="py-24 px-6 lg:px-12 max-w-7xl mx-auto">
      <div className="reveal flex flex-col lg:flex-row lg:items-end justify-between mb-14 gap-4">
        <div>
          <p className="text-[10px] tracking-[0.3em] uppercase mb-3" style={{ fontFamily: '"DM Mono", monospace', color: '#C8A96E' }}>Browse Curations</p>
          <h2 className="text-5xl lg:text-6xl font-light" style={{ fontFamily: '"Cormorant Garamond", serif', color: '#0F0E0C' }}>
            Shop by<br /><em style={{ fontStyle: 'italic' }}>Category</em>
          </h2>
        </div>
        <a href="#collections" className="flex items-center gap-2 text-[11px] tracking-widest uppercase transition-colors"
          style={{ fontFamily: '"DM Mono", monospace', color: '#6B6560' }}
          onMouseEnter={e => e.currentTarget.style.color = '#C8A96E'}
          onMouseLeave={e => e.currentTarget.style.color = '#6B6560'}
        >
          All Categories <ArrowRight size={14} />
        </a>
      </div>

      {/* Asymmetric grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4" style={{ gridTemplateRows: 'auto' }}>
        {/* Large card — left, spans 2 rows */}
        <div className="cat-card relative overflow-hidden cursor-pointer" style={{ height: '580px', gridRow: 'span 2' }}>
          <img src={CATEGORIES[0].img} alt={CATEGORIES[0].name} className="cat-img absolute inset-0 w-full h-full object-cover" />
          <div className="cat-overlay absolute inset-0" />
          <div className="absolute bottom-0 left-0 right-0 p-8 flex items-end justify-between">
            <div>
              <div className="text-[10px] tracking-widest uppercase mb-1" style={{ fontFamily: '"DM Mono", monospace', color: 'rgba(245,240,232,0.65)' }}>{CATEGORIES[0].count} items</div>
              <div className="text-4xl font-light" style={{ fontFamily: '"Cormorant Garamond", serif', color: '#F5F0E8' }}>{CATEGORIES[0].name}</div>
            </div>
            <span className="cat-arrow w-10 h-10 flex items-center justify-center" style={{ border: '1px solid #C8A96E' }}>
              <ArrowRight size={16} style={{ color: '#C8A96E' }} />
            </span>
          </div>
        </div>

        {/* Two small cards — right column */}
        {CATEGORIES.slice(1).map(cat => (
          <div key={cat.id} className="cat-card relative overflow-hidden cursor-pointer" style={{ height: '280px' }}>
            <img src={cat.img} alt={cat.name} className="cat-img absolute inset-0 w-full h-full object-cover" />
            <div className="cat-overlay absolute inset-0" />
            <div className="absolute bottom-0 left-0 right-0 p-6 flex items-end justify-between">
              <div>
                <div className="text-[10px] tracking-widest uppercase mb-1" style={{ fontFamily: '"DM Mono", monospace', color: 'rgba(245,240,232,0.65)' }}>{cat.count} items</div>
                <div className="text-3xl font-light" style={{ fontFamily: '"Cormorant Garamond", serif', color: '#F5F0E8' }}>{cat.name}</div>
              </div>
              <span className="cat-arrow w-9 h-9 flex items-center justify-center" style={{ border: '1px solid #C8A96E' }}>
                <ArrowRight size={14} style={{ color: '#C8A96E' }} />
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

// ─── PRODUCT CARD ────────────────────────────────────────────────────────────

function ProductCard({ product, onAddToCart, onWishlist }) {
  const [wishlisted, setWishlisted] = useState(false);
  return (
    <div className="product-card group relative flex flex-col">
      {/* Image wrapper */}
      <div className="relative overflow-hidden" style={{ aspectRatio: '3/4', background: '#EAE5DA' }}>
        <Badge type={product.badge} />
        <img
          src={product.img}
          alt={product.name}
          className="product-img w-full h-full object-cover"
        />
        {/* Slide-up action buttons */}
        <div className="product-actions absolute bottom-0 left-0 right-0 flex">
          <button
            onClick={() => onAddToCart(product)}
            className="flex-1 flex items-center justify-center gap-2 py-3.5 text-[10px] tracking-widest uppercase transition-colors duration-200"
            style={{ background: '#0F0E0C', color: '#F5F0E8', fontFamily: '"DM Mono", monospace' }}
            onMouseEnter={e => e.currentTarget.style.background = '#C8A96E'}
            onMouseLeave={e => e.currentTarget.style.background = '#0F0E0C'}
          >
            <ShoppingBag size={13} /> Add to Bag
          </button>
          <button
            onClick={() => { setWishlisted(w => !w); onWishlist && onWishlist(product); }}
            className="flex items-center justify-center px-4 transition-colors duration-200"
            style={{ background: wishlisted ? '#8B3A3A' : '#1A1917', color: wishlisted ? '#F5F0E8' : '#C8A96E' }}
          >
            <Heart size={14} fill={wishlisted ? '#F5F0E8' : 'none'} />
          </button>
        </div>
      </div>

      {/* Info */}
      <div className="pt-3 flex-1 flex flex-col gap-1.5">
        <p className="text-[9px] tracking-[0.3em] uppercase" style={{ fontFamily: '"DM Mono", monospace', color: '#C8A96E' }}>{product.brand}</p>
        <p className="text-base leading-snug" style={{ fontFamily: '"Cormorant Garamond", serif', color: '#0F0E0C', fontWeight: 500 }}>{product.name}</p>
        <div className="flex items-center gap-3 mt-auto">
          <span className="text-[13px] font-medium" style={{ fontFamily: '"DM Mono", monospace', color: '#0F0E0C' }}>₹{product.price}</span>
          {product.oldPrice && (
            <span className="text-[12px] line-through" style={{ fontFamily: '"DM Mono", monospace', color: '#9E988E' }}>₹{product.oldPrice}</span>
          )}
        </div>
        <div className="flex items-center gap-2 mt-1">
          <Stars rating={product.rating} />
          <span className="text-[10px]" style={{ fontFamily: '"DM Mono", monospace', color: '#9E988E' }}>({product.reviews})</span>
        </div>
      </div>
    </div>
  );
}

// ─── PRODUCTS ────────────────────────────────────────────────────────────────

function Products({ onAddToCart }) {
  const [active, setActive] = useState('All');

  const filtered = PRODUCTS.filter(p => {
    if (active === 'All') return true;
    if (active === 'Sale') return p.badge === 'sale';
    return p.category === active.toLowerCase();
  });

  return (
    <section id="collections" className="py-24 px-6 lg:px-12 max-w-7xl mx-auto">
      <div className="reveal flex flex-col lg:flex-row lg:items-end justify-between mb-12 gap-6">
        <div>
          <p className="text-[10px] tracking-[0.3em] uppercase mb-3" style={{ fontFamily: '"DM Mono", monospace', color: '#C8A96E' }}>The Edit</p>
          <h2 className="text-5xl lg:text-6xl font-light" style={{ fontFamily: '"Cormorant Garamond", serif', color: '#0F0E0C' }}>
            Featured<br /><em style={{ fontStyle: 'italic' }}>Pieces</em>
          </h2>
        </div>
        {/* Filter buttons */}
        <div className="flex flex-wrap gap-2">
          {FILTERS.map(f => (
            <button
              key={f}
              onClick={() => setActive(f)}
              className="px-5 py-2 text-[10px] tracking-widest uppercase transition-all duration-200"
              style={{
                fontFamily: '"DM Mono", monospace',
                background: active === f ? '#0F0E0C' : 'transparent',
                color:  active === f ? '#F5F0E8' : '#6B6560',
                border: active === f ? '1px solid #0F0E0C' : '1px solid rgba(107,101,96,0.4)',
              }}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-7">
        {filtered.map(p => (
          <div key={p.id} className="reveal">
            <ProductCard product={p} onAddToCart={onAddToCart} />
          </div>
        ))}
      </div>

      <div className="flex justify-center mt-16">
        <button
          className="flex items-center gap-3 px-10 py-4 text-[11px] tracking-widest uppercase transition-all duration-300"
          style={{ border: '1px solid #0F0E0C', color: '#0F0E0C', fontFamily: '"DM Mono", monospace' }}
          onMouseEnter={e => { e.currentTarget.style.background = '#0F0E0C'; e.currentTarget.style.color = '#F5F0E8'; }}
          onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#0F0E0C'; }}
        >
          View All Products <ArrowRight size={14} />
        </button>
      </div>
    </section>
  );
}

// ─── FEATURED BANNER ─────────────────────────────────────────────────────────

function FeaturedBanner({ onAddToCart }) {
  const featured = PRODUCTS[0];
  return (
    <section className="py-0" style={{ background: '#0F0E0C' }}>
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 items-center">
        {/* Left — editorial copy */}
        <div className="px-8 lg:px-16 xl:px-24 py-20 reveal">
          <div className="flex items-center gap-3 mb-10">
            <span className="inline-block" style={{ width: '40px', height: '1px', background: '#C8A96E' }} />
            <span className="text-[10px] tracking-[0.3em] uppercase" style={{ fontFamily: '"DM Mono", monospace', color: '#C8A96E' }}>Featured Drop</span>
          </div>
          <h2 className="text-5xl lg:text-6xl xl:text-7xl font-light leading-none mb-6" style={{ fontFamily: '"Cormorant Garamond", serif', color: '#F5F0E8' }}>
            Dressed for<br /><em style={{ color: '#C8A96E' }}>Every</em><br />Occasion.
          </h2>
          <p className="text-[12px] leading-relaxed mb-10 max-w-xs" style={{ fontFamily: '"DM Mono", monospace', color: 'rgba(245,240,232,0.55)', lineHeight: 1.9 }}>
            The Silk Draped Midi Dress — a statement of effortless grace woven from the finest Italian silk.
            Cut for the contemporary woman who commands every room.
          </p>
          <div className="flex items-center gap-4 mb-10">
            <span className="text-3xl" style={{ fontFamily: '"Cormorant Garamond", serif', color: '#C8A96E' }}>₹{featured.price}</span>
            <span className="text-lg line-through" style={{ fontFamily: '"DM Mono", monospace', color: 'rgba(245,240,232,0.3)' }}>₹{featured.oldPrice}</span>
          </div>
          <div className="flex gap-4">
            <button
              onClick={() => onAddToCart(featured)}
              className="flex items-center gap-3 px-8 py-4 text-[11px] tracking-widest uppercase transition-all duration-300"
              style={{ background: '#C8A96E', color: '#0F0E0C', fontFamily: '"DM Mono", monospace' }}
              onMouseEnter={e => e.currentTarget.style.background = '#D4B97E'}
              onMouseLeave={e => e.currentTarget.style.background = '#C8A96E'}
            >
              Add to Bag <ShoppingBag size={14} />
            </button>
            <button
              className="flex items-center gap-3 px-8 py-4 text-[11px] tracking-widest uppercase transition-all duration-300"
              style={{ border: '1px solid rgba(200,169,110,0.4)', color: '#C8A96E', fontFamily: '"DM Mono", monospace' }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = '#C8A96E'; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(200,169,110,0.4)'; }}
            >
              View Details
            </button>
          </div>
        </div>

        {/* Right — product image with gold price tag */}
        <div className="relative hidden lg:flex justify-center items-center py-16 pr-12 overflow-visible">
          <div className="relative" style={{ width: '420px', height: '560px' }}>
            <img
              src={featured.img}
              alt={featured.name}
              className="w-full h-full object-cover"
              style={{ filter: 'brightness(0.95)' }}
            />
            {/* Gold price tag outside image boundary */}
            <div
              className="absolute -right-12 top-20 flex flex-col items-center justify-center px-5 py-4"
              style={{ background: '#C8A96E', transform: 'rotate(3deg)', minWidth: '90px' }}
            >
              <span className="text-[9px] tracking-widest uppercase mb-1" style={{ fontFamily: '"DM Mono", monospace', color: '#0F0E0C' }}>NOW</span>
              <span className="text-xl font-medium" style={{ fontFamily: '"Cormorant Garamond", serif', color: '#0F0E0C' }}>₹{featured.price}</span>
              <div className="mt-1 w-6 h-px" style={{ background: 'rgba(15,14,12,0.3)' }} />
              <span className="text-[10px] line-through mt-1" style={{ fontFamily: '"DM Mono", monospace', color: 'rgba(15,14,12,0.5)' }}>₹{featured.oldPrice}</span>
            </div>

            {/* Brand watermark */}
            <div className="absolute bottom-4 left-4">
              <span className="text-[10px] tracking-[0.3em] uppercase" style={{ fontFamily: '"DM Mono", monospace', color: 'rgba(245,240,232,0.5)' }}>Maison Élara</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── TESTIMONIALS ────────────────────────────────────────────────────────────

function Testimonials() {
  return (
    <section className="py-24 px-6 lg:px-12 max-w-7xl mx-auto">
      <div className="reveal text-center mb-16">
        <p className="text-[10px] tracking-[0.3em] uppercase mb-3" style={{ fontFamily: '"DM Mono", monospace', color: '#C8A96E' }}>Client Stories</p>
        <h2 className="text-5xl lg:text-6xl font-light" style={{ fontFamily: '"Cormorant Garamond", serif', color: '#0F0E0C' }}>
          Voices of <em style={{ fontStyle: 'italic' }}>Excellence</em>
        </h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {TESTIMONIALS.map((t, i) => (
          <div
            key={i}
            className="testimonial-card reveal p-8 flex flex-col gap-6"
            style={{ background: '#F0EBE1', border: '1px solid rgba(200,169,110,0.2)' }}
          >
            <Quote size={32} style={{ color: '#C8A96E', opacity: 0.5 }} />
            <p className="text-xl leading-relaxed flex-1" style={{ fontFamily: '"Cormorant Garamond", serif', fontStyle: 'italic', color: '#0F0E0C', lineHeight: 1.7 }}>
              "{t.text}"
            </p>
            <div className="flex items-center gap-4 pt-4" style={{ borderTop: '1px solid rgba(200,169,110,0.2)' }}>
              <div
                className="w-10 h-10 flex items-center justify-center text-sm font-medium"
                style={{ background: '#C8A96E', color: '#0F0E0C', fontFamily: '"Cormorant Garamond", serif', fontSize: '18px' }}
              >
                {t.initial}
              </div>
              <div>
                <div className="text-[12px] font-medium" style={{ fontFamily: '"DM Mono", monospace', color: '#0F0E0C' }}>{t.name}</div>
                <div className="text-[10px]" style={{ fontFamily: '"DM Mono", monospace', color: '#9E988E' }}>{t.title}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

// ─── NEWSLETTER ──────────────────────────────────────────────────────────────

function Newsletter() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email) return;
    setSubmitted(true);
    setName(''); setEmail('');
    setTimeout(() => setSubmitted(false), 4000);
  };

  const inputStyle = {
    background: 'rgba(245,240,232,0.07)',
    border: '1px solid rgba(200,169,110,0.25)',
    color: '#F5F0E8',
    fontFamily: '"DM Mono", monospace',
    fontSize: '12px',
    letterSpacing: '0.05em',
    outline: 'none',
    padding: '14px 16px',
    width: '100%',
    transition: 'border-color 0.2s ease',
  };

  return (
    <section style={{ background: '#1A1917' }} className="py-24 px-6 lg:px-12">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-14 items-center">
        {/* Left */}
        <div className="reveal">
          <div className="flex items-center gap-3 mb-8">
            <span style={{ display: 'inline-block', width: '40px', height: '1px', background: '#C8A96E' }} />
            <span className="text-[10px] tracking-[0.3em] uppercase" style={{ fontFamily: '"DM Mono", monospace', color: '#C8A96E' }}>Inner Circle</span>
          </div>
          <h2 className="text-5xl lg:text-6xl font-light mb-6" style={{ fontFamily: '"Cormorant Garamond", serif', color: '#F5F0E8', lineHeight: 1.1 }}>
            Join the<br /><em style={{ color: '#C8A96E', fontStyle: 'italic' }}>Edit.</em>
          </h2>
          <p className="text-[12px] leading-relaxed max-w-sm" style={{ fontFamily: '"DM Mono", monospace', color: 'rgba(245,240,232,0.5)', lineHeight: 1.9 }}>
            First access to new arrivals, exclusive editorial content, and private sale events — reserved for our inner circle.
          </p>
        </div>

        {/* Right */}
        <div className="reveal">
          {submitted ? (
            <div className="flex flex-col items-center justify-center py-10 gap-4">
              <div className="text-4xl font-light" style={{ fontFamily: '"Cormorant Garamond", serif', color: '#C8A96E' }}>Thank you.</div>
              <p className="text-[11px] tracking-widest text-center" style={{ fontFamily: '"DM Mono", monospace', color: 'rgba(245,240,232,0.5)' }}>You're on the list. Expect something beautiful.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div className="relative">
                <User size={14} className="absolute left-4 top-1/2 -translate-y-1/2" style={{ color: 'rgba(200,169,110,0.5)' }} />
                <input
                  type="text"
                  placeholder="Your name"
                  value={name}
                  onChange={e => setName(e.target.value)}
                  style={{ ...inputStyle, paddingLeft: '40px' }}
                  onFocus={e => e.target.style.borderColor = '#C8A96E'}
                  onBlur={e => e.target.style.borderColor = 'rgba(200,169,110,0.25)'}
                />
              </div>
              <div className="relative">
                <Mail size={14} className="absolute left-4 top-1/2 -translate-y-1/2" style={{ color: 'rgba(200,169,110,0.5)' }} />
                <input
                  type="email"
                  placeholder="Your email address"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  required
                  style={{ ...inputStyle, paddingLeft: '40px' }}
                  onFocus={e => e.target.style.borderColor = '#C8A96E'}
                  onBlur={e => e.target.style.borderColor = 'rgba(200,169,110,0.25)'}
                />
              </div>
              <button
                type="submit"
                className="flex items-center justify-center gap-3 py-4 text-[11px] tracking-widest uppercase transition-all duration-300"
                style={{ background: '#C8A96E', color: '#0F0E0C', fontFamily: '"DM Mono", monospace' }}
                onMouseEnter={e => e.currentTarget.style.background = '#D4B97E'}
                onMouseLeave={e => e.currentTarget.style.background = '#C8A96E'}
              >
                Join the Inner Circle <Send size={13} />
              </button>
              <p className="text-[9px] text-center tracking-wider" style={{ fontFamily: '"DM Mono", monospace', color: 'rgba(245,240,232,0.28)' }}>
                No spam, ever. Unsubscribe at any time.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

// ─── FOOTER ──────────────────────────────────────────────────────────────────

function Footer() {
  const cols = [
    {
      title: 'Collections',
      links: ['New Arrivals', 'Best Sellers', 'Fashion Edit', 'Beauty & Wellness', 'Home & Living', 'Accessories'],
    },
    {
      title: 'Company',
      links: ['Our Story', 'Sustainability', 'Careers', 'Press & Media', 'Partnerships', 'Affiliates'],
    },
    {
      title: 'Support',
      links: ['Help Centre', 'Shipping & Returns', 'Size Guide', 'Track Order', 'Gift Cards', 'Contact Us'],
    },
  ];

  return (
    <footer style={{ background: '#0F0E0C' }} className="pt-20 pb-8 px-6 lg:px-12">
      <div className="max-w-7xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-12 pb-16" style={{ borderBottom: '1px solid rgba(200,169,110,0.15)' }}>
        {/* Brand column */}
        <div className="col-span-2 lg:col-span-1">
          <div className="text-4xl mb-4" style={{ fontFamily: '"Bebas Neue", cursive', color: '#F5F0E8' }}>
            <span style={{ fontFamily: '"Bebas Neue", cursive', color: '#F5F0E8' }}>LUXE</span><span style={{ color: '#C8A96E' }}>.</span><span style={{ fontFamily: '"Bebas Neue", cursive', color: '#F5F0E8' }}>COLLECTIVE</span>
          </div>
          <p className="text-[11px] leading-relaxed mb-8 max-w-xs" style={{ fontFamily: '"DM Mono", monospace', color: 'rgba(245,240,232,0.4)', lineHeight: 1.9 }}>
            Luxury curated fashion and lifestyle — for those who live with intention and dress with purpose.
          </p>
          <div className="flex gap-4">
            {[MessageCircle, AtSign, Globe, Rss].map((Icon, i) => (
              <a
                key={i}
                href="#"
                className="w-9 h-9 flex items-center justify-center transition-all duration-200"
                style={{ border: '1px solid rgba(200,169,110,0.25)', color: 'rgba(245,240,232,0.5)' }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = '#C8A96E'; e.currentTarget.style.color = '#C8A96E'; e.currentTarget.style.background = 'rgba(200,169,110,0.08)'; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(200,169,110,0.25)'; e.currentTarget.style.color = 'rgba(245,240,232,0.5)'; e.currentTarget.style.background = 'transparent'; }}
              >
                <Icon size={15} />
              </a>
            ))}
          </div>
        </div>

        {/* Link columns */}
        {cols.map(col => (
          <div key={col.title}>
            <h4 className="mb-5 text-[10px] tracking-[0.3em] uppercase" style={{ fontFamily: '"DM Mono", monospace', color: '#C8A96E' }}>{col.title}</h4>
            <ul className="flex flex-col gap-3">
              {col.links.map(link => (
                <li key={link}>
                  <a
                    href="#"
                    className="text-[11px] tracking-wide transition-colors"
                    style={{ fontFamily: '"DM Mono", monospace', color: 'rgba(245,240,232,0.45)' }}
                    onMouseEnter={e => e.target.style.color = '#C8A96E'}
                    onMouseLeave={e => e.target.style.color = 'rgba(245,240,232,0.45)'}
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Bottom bar */}
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 pt-8">
        <p className="text-[10px] tracking-wider" style={{ fontFamily: '"DM Mono", monospace', color: 'rgba(245,240,232,0.3)' }}>
          © 2026 Luxe Collective. All rights reserved.
        </p>
        <div className="flex gap-6">
          {['Privacy Policy', 'Terms of Service', 'Cookie Preferences'].map(link => (
            <a
              key={link}
              href="#"
              className="text-[10px] tracking-wider transition-colors"
              style={{ fontFamily: '"DM Mono", monospace', color: 'rgba(245,240,232,0.3)' }}
              onMouseEnter={e => e.target.style.color = '#C8A96E'}
              onMouseLeave={e => e.target.style.color = 'rgba(245,240,232,0.3)'}
            >
              {link}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}

// ─── CART SIDEBAR ────────────────────────────────────────────────────────────

function CartSidebar({ items, onClose, onQtyChange }) {
  const total = items.reduce((sum, it) => sum + it.price * it.qty, 0);

  return (
    <>
      <div className="cart-overlay" onClick={onClose} />
      <div
        className="fixed right-0 top-0 bottom-0 z-50 flex flex-col"
        style={{
          width: 'min(420px, 94vw)',
          background: '#F5F0E8',
          borderLeft: '1px solid rgba(200,169,110,0.3)',
          animation: 'slide-in-right 0.4s cubic-bezier(0.16,1,0.3,1) forwards',
        }}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-7 py-5" style={{ borderBottom: '1px solid rgba(200,169,110,0.2)' }}>
          <div>
            <div className="text-lg tracking-wider" style={{ fontFamily: '"Bebas Neue", cursive', color: '#0F0E0C', fontSize: '22px' }}>Your Bag</div>
            <div className="text-[10px] tracking-widest uppercase" style={{ fontFamily: '"DM Mono", monospace', color: '#9E988E' }}>{items.length} {items.length === 1 ? 'item' : 'items'}</div>
          </div>
          <button
            onClick={onClose}
            className="w-9 h-9 flex items-center justify-center transition-all"
            style={{ border: '1px solid rgba(200,169,110,0.3)' }}
            onMouseEnter={e => e.currentTarget.style.borderColor = '#C8A96E'}
            onMouseLeave={e => e.currentTarget.style.borderColor = 'rgba(200,169,110,0.3)'}
          >
            <X size={16} style={{ color: '#0F0E0C' }} />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-7 py-4">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full gap-4 opacity-50">
              <ShoppingBag size={40} style={{ color: '#C8A96E' }} />
              <p className="text-[12px] tracking-widest" style={{ fontFamily: '"DM Mono", monospace', color: '#6B6560' }}>Your bag is empty</p>
            </div>
          ) : (
            <div className="flex flex-col gap-5">
              {items.map(it => (
                <div key={it.id} className="flex gap-4" style={{ borderBottom: '1px solid rgba(200,169,110,0.15)', paddingBottom: '16px' }}>
                  <img src={it.img} alt={it.name} className="w-20 h-24 object-cover flex-shrink-0" style={{ background: '#EAE5DA' }} />
                  <div className="flex flex-col flex-1 gap-1 min-w-0">
                    <p className="text-[9px] tracking-[0.25em] uppercase" style={{ fontFamily: '"DM Mono", monospace', color: '#C8A96E' }}>{it.brand}</p>
                    <p className="text-sm leading-snug" style={{ fontFamily: '"Cormorant Garamond", serif', color: '#0F0E0C', fontWeight: 500 }}>{it.name}</p>
                    <p className="text-[12px] mt-auto" style={{ fontFamily: '"DM Mono", monospace', color: '#0F0E0C' }}>₹{it.price}</p>
                    {/* Qty */}
                    <div className="flex items-center gap-0 mt-1" style={{ border: '1px solid rgba(200,169,110,0.3)', width: 'fit-content' }}>
                      <button onClick={() => onQtyChange(it.id, it.qty - 1)} className="w-8 h-7 flex items-center justify-center transition-colors"
                        style={{ color: '#0F0E0C' }}
                        onMouseEnter={e => e.currentTarget.style.background = 'rgba(200,169,110,0.1)'}
                        onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                      ><Minus size={10} /></button>
                      <span className="w-8 text-center text-[11px]" style={{ fontFamily: '"DM Mono", monospace', color: '#0F0E0C' }}>{it.qty}</span>
                      <button onClick={() => onQtyChange(it.id, it.qty + 1)} className="w-8 h-7 flex items-center justify-center transition-colors"
                        style={{ color: '#0F0E0C' }}
                        onMouseEnter={e => e.currentTarget.style.background = 'rgba(200,169,110,0.1)'}
                        onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                      ><Plus size={10} /></button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="px-7 py-6" style={{ borderTop: '1px solid rgba(200,169,110,0.2)' }}>
            <div className="flex items-center justify-between mb-2">
              <span className="text-[11px] tracking-widest uppercase" style={{ fontFamily: '"DM Mono", monospace', color: '#6B6560' }}>Subtotal</span>
              <span className="text-xl font-light" style={{ fontFamily: '"Cormorant Garamond", serif', color: '#0F0E0C' }}>₹{total.toFixed(2)}</span>
            </div>
            <p className="text-[10px] mb-5 tracking-wide" style={{ fontFamily: '"DM Mono", monospace', color: '#9E988E' }}>Taxes and shipping calculated at checkout</p>
            <button
              className="w-full py-4 flex items-center justify-center gap-3 text-[11px] tracking-widest uppercase transition-all duration-300"
              style={{ background: '#0F0E0C', color: '#F5F0E8', fontFamily: '"DM Mono", monospace' }}
              onMouseEnter={e => e.currentTarget.style.background = '#C8A96E'}
              onMouseLeave={e => e.currentTarget.style.background = '#0F0E0C'}
            >
              Checkout <ArrowRight size={14} />
            </button>
          </div>
        )}
      </div>
    </>
  );
}

// ─── TOAST ───────────────────────────────────────────────────────────────────

function Toast({ product, onDone }) {
  useEffect(() => {
    const t = setTimeout(onDone, 2500);
    return () => clearTimeout(t);
  }, [onDone]);

  return (
    <div
      className="fixed bottom-6 left-1/2 z-[60] flex items-center gap-4 px-5 py-3.5 shadow-2xl"
      style={{
        transform: 'translateX(-50%)',
        background: '#0F0E0C',
        border: '1px solid rgba(200,169,110,0.3)',
        borderLeft: '3px solid #C8A96E',
        animation: 'toast-up 2.5s ease forwards',
        minWidth: '280px',
        maxWidth: '90vw',
      }}
    >
      <ShoppingBag size={15} style={{ color: '#C8A96E', flexShrink: 0 }} />
      <div>
        <p className="text-[11px] tracking-widest" style={{ fontFamily: '"DM Mono", monospace', color: '#F5F0E8' }}>Added to bag</p>
        <p className="text-[10px]" style={{ fontFamily: '"DM Mono", monospace', color: 'rgba(245,240,232,0.5)' }}>{product.name}</p>
      </div>
    </div>
  );
}

// ─── APP ROOT ────────────────────────────────────────────────────────────────

export default function App() {
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [toast, setToast] = useState(null);
  const productsRef = useRef(null);

  // ── Reveal on scroll
  useReveal();

  // ── Cart helpers
  const addToCart = useCallback((product) => {
    setCart(prev => {
      const existing = prev.find(i => i.id === product.id);
      if (existing) return prev.map(i => i.id === product.id ? { ...i, qty: i.qty + 1 } : i);
      return [...prev, { ...product, qty: 1 }];
    });
    setToast(product);
  }, []);

  const changeQty = useCallback((id, qty) => {
    if (qty <= 0) {
      setCart(prev => prev.filter(i => i.id !== id));
    } else {
      setCart(prev => prev.map(i => i.id === id ? { ...i, qty } : i));
    }
  }, []);

  const cartCount = cart.reduce((s, i) => s + i.qty, 0);

  // ── Lock body when cart / overlay open
  useEffect(() => {
    document.body.style.overflow = cartOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [cartOpen]);

  return (
    <>
      <Navbar cartCount={cartCount} onCartOpen={() => setCartOpen(true)} />

      <main>
        <Hero onShop={() => productsRef.current?.scrollIntoView({ behavior: 'smooth' })} />
        <Marquee />
        <Categories />
        <div ref={productsRef}>
          <Products onAddToCart={addToCart} />
        </div>
        <FeaturedBanner onAddToCart={addToCart} />
        <Testimonials />
        <Newsletter />
      </main>

      <Footer />

      {/* Cart sidebar */}
      {cartOpen && (
        <CartSidebar
          items={cart}
          onClose={() => setCartOpen(false)}
          onQtyChange={changeQty}
        />
      )}

      {/* Toast */}
      {toast && <Toast product={toast} onDone={() => setToast(null)} />}
    </>
  );
}
