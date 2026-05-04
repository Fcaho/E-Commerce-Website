import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const NAV_LINKS = [
  { label: 'Home',        to: '/' },
  { label: 'Dry Fruits',  to: '/products' },
  { label: 'Shilajit',   to: '/products?category=Shilajit' },
  { label: 'Gift Boxes',  to: '/products?category=Gift+Hampers' },
  { label: 'Best Sellers',to: '/#bestsellers' },
];

export default function Header() {
  const { count } = useCart();
  const [search, setSearch]       = useState('');
  const [menuOpen, setMenuOpen]   = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const navigate  = useNavigate();
  const location  = useLocation();

  const handleSearch = (e) => {
    e.preventDefault();
    if (search.trim()) {
      navigate(`/products?search=${encodeURIComponent(search.trim())}`);
      setSearchOpen(false);
      setSearch('');
    }
  };

  const isActive = (to) => location.pathname === to.split('?')[0];

  return (
    <header className="me-header sticky top-0 z-50 shadow-2xl">

      {/* ── Top Utility Bar ──────────────────────────── */}
      <div style={{ background: 'rgba(7,31,23,0.95)', borderBottom: '1px solid rgba(201,162,39,0.2)' }}
           className="hidden md:flex items-center justify-between px-6 py-1.5 text-xs">
        <div className="flex items-center gap-6" style={{ color: '#9fcfb8' }}>
          <span className="flex items-center gap-1.5">
            <i className="fas fa-phone text-[#c9a227] text-[10px]"></i>
            +92 312 6543210
          </span>
          <span className="flex items-center gap-1.5">
            <i className="fas fa-envelope text-[#c9a227] text-[10px]"></i>
            info@mountainessence.pk
          </span>
          <span className="flex items-center gap-1.5">
            <i className="fas fa-map-marker-alt text-[#c9a227] text-[10px]"></i>
            Gilgit, Pakistan
          </span>
        </div>
        <div className="flex items-center gap-5">
          <span className="shimmer-text font-semibold tracking-wide">
            🏔️ Free Shipping on Orders Above Rs 999
          </span>
          <div className="flex items-center gap-3" style={{ color: '#9fcfb8' }}>
            <a href="#" className="hover:text-[#e8c547] transition-colors"><i className="fab fa-facebook-f text-[11px]"></i></a>
            <a href="#" className="hover:text-[#e8c547] transition-colors"><i className="fab fa-instagram text-[11px]"></i></a>
            <a href="#" className="hover:text-[#e8c547] transition-colors"><i className="fab fa-whatsapp text-[11px]"></i></a>
          </div>
        </div>
      </div>

      {/* ── Main Header ──────────────────────────────── */}
      <div className="flex items-center justify-between px-4 sm:px-6 lg:px-10 py-3 gap-4">

        {/* ── Logo ── */}
        <Link to="/" className="flex items-center gap-3 flex-shrink-0 group">
          {/* Icon badge */}
          <div className="relative flex items-center justify-center w-11 h-11 rounded-xl shadow-lg group-hover:scale-105 transition-transform duration-300"
               style={{ background: 'linear-gradient(135deg, #c9a227, #e8c547)', boxShadow: '0 4px 14px rgba(201,162,39,0.4)' }}>
            <i className="fas fa-mountain text-[#071f17] text-xl"></i>
            {/* sparkle dot */}
            <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full border-2 border-[#0f3d2e] animate-ping"
                  style={{ background: '#e8c547' }}></span>
          </div>
          {/* Brand name */}
          <div className="flex flex-col leading-none">
            <span className="me-logo-text text-lg sm:text-xl font-bold tracking-tight" style={{ fontFamily: "'Playfair Display', serif" }}>
              Mountain Essence
            </span>
            <span className="text-[10px] sm:text-xs font-medium tracking-widest uppercase mt-0.5"
                  style={{ color: '#7abf9e', letterSpacing: '0.12em' }}>
              Premium Dry Fruits & Shilajit
            </span>
          </div>
        </Link>

        {/* ── Desktop Search Bar ── */}
        <form onSubmit={handleSearch}
              className="me-search-bar hidden lg:flex flex-1 max-w-xl mx-6 h-10">
          <select className="px-3 text-xs font-medium border-r focus:outline-none flex-shrink-0"
                  style={{ background: '#e8f5ef', borderColor: 'rgba(201,162,39,0.3)', color: '#0f3d2e', minWidth: '90px' }}>
            <option>All</option>
            <option>Dry Fruits</option>
            <option>Shilajit</option>
            <option>Gift Boxes</option>
          </select>
          <input
            type="text"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search almonds, shilajit, walnuts..."
            className="flex-1 px-4 text-sm focus:outline-none"
            style={{ background: '#fff', color: '#1a3a2a' }}
          />
          <button type="submit"
                  className="px-4 flex items-center justify-center flex-shrink-0 btn-gold h-full">
            <i className="fas fa-search text-sm"></i>
          </button>
        </form>

        {/* ── Right Actions ── */}
        <div className="flex items-center gap-1 sm:gap-2 text-white">

          {/* Mobile Search Toggle */}
          <button onClick={() => setSearchOpen(!searchOpen)}
                  className="lg:hidden me-nav-item p-2 text-[#9fcfb8]">
            <i className="fas fa-search text-base"></i>
          </button>

          {/* Deliver to */}
          <div className="me-nav-item hidden sm:flex flex-col text-center">
            <span className="text-[10px]" style={{ color: '#7abf9e' }}>Deliver to</span>
            <span className="text-xs font-bold flex items-center gap-1">
              <i className="fas fa-map-marker-alt text-[#c9a227] text-[10px]"></i>
              Pakistan
            </span>
          </div>

          {/* Account */}
          <Link to="/signup" className="me-nav-item hidden sm:flex flex-col text-center">
            <span className="text-[10px]" style={{ color: '#7abf9e' }}>Hello, Sign In</span>
            <span className="text-xs font-bold">My Account</span>
          </Link>

          {/* Orders */}
          <div className="me-nav-item hidden md:flex flex-col text-center">
            <span className="text-[10px]" style={{ color: '#7abf9e' }}>Returns &</span>
            <span className="text-xs font-bold">My Orders</span>
          </div>

          {/* Cart */}
          <Link to="/cart"
                className="me-nav-item relative flex items-center gap-2 px-3 py-2">
            <div className="relative">
              <i className="fas fa-shopping-cart text-xl"></i>
              {count > 0 && (
                <span className="absolute -top-2 -right-2 w-5 h-5 rounded-full text-[10px] font-bold flex items-center justify-center text-[#071f17] badge-pulse"
                      style={{ background: '#c9a227' }}>
                  {count}
                </span>
              )}
            </div>
            <div className="hidden sm:flex flex-col text-center">
              <span className="text-[10px]" style={{ color: '#7abf9e' }}>Your</span>
              <span className="text-xs font-bold">Cart</span>
            </div>
          </Link>

          {/* Hamburger */}
          <button onClick={() => setMenuOpen(!menuOpen)}
                  className="lg:hidden me-nav-item p-2.5">
            <i className={`fas ${menuOpen ? 'fa-times' : 'fa-bars'} text-base`}></i>
          </button>
        </div>
      </div>

      {/* ── Mobile Search Bar ─────────────────────────── */}
      {searchOpen && (
        <form onSubmit={handleSearch}
              className="lg:hidden px-4 pb-3 animate-[fadeInDown_0.3s_ease_forwards]">
          <div className="me-search-bar flex h-10">
            <input
              type="text"
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search products..."
              className="flex-1 px-4 text-sm focus:outline-none"
              style={{ background: '#fff', color: '#1a3a2a' }}
              autoFocus
            />
            <button type="submit"
                    className="px-4 flex items-center justify-center btn-gold">
              <i className="fas fa-search text-sm"></i>
            </button>
          </div>
        </form>
      )}

      {/* ── Desktop Sub Nav ───────────────────────────── */}
      <nav className="me-subnav hidden lg:flex items-center justify-between px-10 py-0.5">
        <div className="flex items-center gap-1">
          {/* All Categories dropdown trigger */}
          <button className="me-subnav-link flex items-center gap-2 font-semibold px-3 py-2">
            <i className="fas fa-th-large text-[#c9a227] text-xs"></i>
            All Categories
            <i className="fas fa-chevron-down text-[10px] opacity-60"></i>
          </button>

          <span className="h-4 w-px mx-1" style={{ background: 'rgba(201,162,39,0.25)' }}></span>

          {NAV_LINKS.map(link => (
            <Link key={link.to}
                  to={link.to}
                  className={`me-subnav-link ${isActive(link.to) ? 'active' : ''}`}>
              {link.label}
            </Link>
          ))}

          <Link to="/admin"
                className="me-subnav-link font-semibold"
                style={{ color: '#e8c547' }}>
            ⚙️ Admin
          </Link>
        </div>

        {/* Right side promo tag */}
        <div className="flex items-center gap-2 text-xs font-medium pr-2"
             style={{ color: '#9fcfb8' }}>
          <i className="fas fa-certificate text-[#c9a227] text-sm"></i>
          <span>Lab Certified • 100% Natural • Direct from Source</span>
        </div>
      </nav>

      {/* ── Mobile Menu ───────────────────────────────── */}
      {menuOpen && (
        <div className="lg:hidden border-t animate-[fadeInDown_0.3s_ease_forwards]"
             style={{ background: '#0a2b1e', borderColor: 'rgba(201,162,39,0.2)' }}>
          <div className="px-4 py-4 space-y-1">
            {NAV_LINKS.map(link => (
              <Link key={link.to}
                    to={link.to}
                    onClick={() => setMenuOpen(false)}
                    className={`flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium transition-all ${
                      isActive(link.to)
                        ? 'text-[#e8c547]'
                        : 'text-[#9fcfb8] hover:text-[#e8c547] hover:bg-[rgba(201,162,39,0.08)]'
                    }`}>
                <i className="fas fa-chevron-right text-[#c9a227] text-[10px]"></i>
                {link.label}
              </Link>
            ))}
            <div className="border-t my-3" style={{ borderColor: 'rgba(201,162,39,0.15)' }}></div>
            <Link to="/signup"
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium text-[#9fcfb8] hover:text-[#e8c547] hover:bg-[rgba(201,162,39,0.08)] transition-all">
              <i className="fas fa-user text-[#c9a227] text-[10px]"></i>
              My Account / Sign In
            </Link>
            <Link to="/cart"
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium text-[#9fcfb8] hover:text-[#e8c547] hover:bg-[rgba(201,162,39,0.08)] transition-all">
              <i className="fas fa-shopping-cart text-[#c9a227] text-[10px]"></i>
              Cart {count > 0 && <span className="ml-1 px-1.5 py-0.5 rounded-full text-[10px] font-bold text-[#071f17]" style={{ background: '#c9a227' }}>{count}</span>}
            </Link>
            <Link to="/admin"
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium hover:bg-[rgba(201,162,39,0.08)] transition-all"
                  style={{ color: '#e8c547' }}>
              <i className="fas fa-cog text-[#c9a227] text-[10px]"></i>
              Admin Panel
            </Link>
          </div>
        </div>
      )}

    </header>
  );
}
