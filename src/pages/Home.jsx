import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';

export default function Home() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch('http://localhost:5000/api/products')
      .then(res => res.json())
      .then(data => setProducts(data.products || []))
      .catch(err => console.error('Error fetching products:', err));
  }, []);

  return (
    <div style={{ background: '#f4faf7', minHeight: '100vh' }}>

      {/* ── Hero ─────────────────────────────────────── */}
      <section className="relative overflow-hidden flex items-center justify-center"
               style={{ minHeight: '480px', background: 'linear-gradient(135deg, #071f17 0%, #0f3d2e 45%, #1a6b4a 80%, #0d3326 100%)' }}>

        {/* Mountain SVG silhouette */}
        <div className="absolute bottom-0 left-0 w-full pointer-events-none">
          <svg viewBox="0 0 1440 140" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" className="w-full">
            <path fill="rgba(201,162,39,0.12)" d="M0,140 L0,90 L160,30 L320,110 L480,15 L640,85 L800,25 L960,95 L1120,35 L1280,80 L1440,40 L1440,140 Z"/>
            <path fill="rgba(201,162,39,0.06)" d="M0,140 L0,110 L200,60 L400,125 L600,50 L800,115 L1000,55 L1200,100 L1440,65 L1440,140 Z"/>
          </svg>
        </div>

        {/* Glow blobs */}
        <div className="absolute top-10 left-12 w-64 h-64 rounded-full blur-3xl pointer-events-none"
             style={{ background: 'rgba(26,107,74,0.3)' }}></div>
        <div className="absolute bottom-10 right-12 w-80 h-80 rounded-full blur-3xl pointer-events-none"
             style={{ background: 'rgba(201,162,39,0.12)' }}></div>

        {/* Content */}
        <div className="relative z-10 text-center px-4 py-16 animate-[fadeInUp_0.9s_ease-out_forwards]">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold mb-6"
               style={{ background: 'rgba(201,162,39,0.15)', border: '1px solid rgba(201,162,39,0.3)', color: '#e8c547' }}>
            <i className="fas fa-certificate text-[10px]"></i>
            100% Natural · Lab Certified · Direct from GB Mountains
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold text-white mb-4 leading-tight"
              style={{ fontFamily: "'Playfair Display', serif" }}>
            Mountain
            <span className="me-logo-text block sm:inline sm:ml-4">Essence</span>
          </h1>

          <p className="text-base sm:text-lg mb-3" style={{ color: '#9fcfb8' }}>
            Premium Dry Fruits & Pure Shilajit
          </p>
          <p className="text-sm mb-10" style={{ color: '#5a8a74' }}>
            🏔️ Sourced directly from the Karakoram & Himalayan peaks of Gilgit Baltistan
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/products"
                  className="btn-gold px-10 py-3.5 rounded-full text-sm font-bold tracking-wide shadow-xl">
              🛒 Shop Now
            </Link>
            <Link to="/products?category=Shilajit"
                  className="px-10 py-3.5 rounded-full text-sm font-semibold transition-all"
                  style={{ border: '1.5px solid rgba(201,162,39,0.4)', color: '#e8c547', background: 'rgba(201,162,39,0.06)' }}
                  onMouseEnter={e => e.currentTarget.style.background = 'rgba(201,162,39,0.12)'}
                  onMouseLeave={e => e.currentTarget.style.background = 'rgba(201,162,39,0.06)'}>
              Explore Shilajit
            </Link>
          </div>
        </div>
      </section>

      {/* ── Benefits Bar ─────────────────────────────── */}
      <section className="bg-white py-7 shadow-sm" style={{ borderBottom: '2px solid rgba(201,162,39,0.2)' }}>
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 text-center">
            {[
              { icon: 'fa-truck',        title: 'Free Delivery',    sub: 'On orders above Rs 999' },
              { icon: 'fa-certificate',  title: '100% Authentic',   sub: 'Lab tested & certified' },
              { icon: 'fa-shield-alt',   title: 'Secure Payment',   sub: 'Safe & encrypted' },
              { icon: 'fa-headset',      title: '24/7 Support',     sub: 'Always here to help' },
            ].map((b, i) => (
              <div key={i} className="flex flex-col items-center">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-3 shadow-sm"
                     style={{ background: 'linear-gradient(135deg, rgba(15,61,46,0.08), rgba(26,107,74,0.12))' }}>
                  <i className={`fas ${b.icon} text-lg`} style={{ color: '#1a6b4a' }}></i>
                </div>
                <h3 className="font-bold text-sm" style={{ color: '#0f3d2e' }}>{b.title}</h3>
                <p className="text-xs mt-0.5" style={{ color: '#7abf9e' }}>{b.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Products Grid ─────────────────────────────── */}
      <main className="py-14 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-10">
            <p className="text-xs font-semibold uppercase tracking-widest mb-2" style={{ color: '#c9a227' }}>
              Our Collection
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold" style={{ color: '#0f3d2e', fontFamily: "'Playfair Display', serif" }}>
              Shop by <span style={{ color: '#1a6b4a' }}>Category</span>
            </h2>
            <div className="w-16 h-1 mx-auto mt-3 rounded-full" style={{ background: 'linear-gradient(90deg, #c9a227, #e8c547)' }}></div>
          </div>

          {products.length === 0 ? (
            <div className="text-center py-20">
              <i className="fas fa-mountain text-5xl mb-4" style={{ color: '#c9a227', opacity: 0.4 }}></i>
              <p style={{ color: '#7abf9e' }}>Loading products from the mountains…</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {products.map((product, i) => (
                <ProductCard key={product.id} product={product} delay={i * 80} />
              ))}
            </div>
          )}
        </div>

        {/* ── Why Us Banner ─────────────────────────── */}
        <div className="max-w-7xl mx-auto mt-16">
          <div className="rounded-3xl overflow-hidden relative"
               style={{ background: 'linear-gradient(135deg, #071f17 0%, #0f3d2e 50%, #1a6b4a 100%)' }}>
            <svg className="absolute bottom-0 left-0 w-full opacity-10 pointer-events-none"
                 viewBox="0 0 800 80" xmlns="http://www.w3.org/2000/svg">
              <path fill="#c9a227" d="M0,80 L0,50 L100,15 L200,55 L300,5 L400,40 L500,10 L600,50 L700,20 L800,40 L800,80 Z"/>
            </svg>
            <div className="relative z-10 p-10 sm:p-14 text-center">
              <p className="text-xs font-semibold uppercase tracking-widest mb-2" style={{ color: '#c9a227' }}>Why Choose Us</p>
              <h2 className="text-2xl sm:text-3xl font-bold text-white mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>
                The Mountain Essence Promise
              </h2>
              <p className="text-sm mb-10" style={{ color: '#7abf9e' }}>
                Quality, authenticity and your health — straight from the heart of Gilgit Baltistan
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {[
                  { icon: 'fa-mountain',   title: 'Sourced from Karakoram', desc: 'Authentic Shilajit from the pristine peaks of GB' },
                  { icon: 'fa-microscope', title: 'Lab Certified',           desc: 'Every batch tested for purity & fulvic acid content' },
                  { icon: 'fa-users',      title: '50,000+ Customers',      desc: 'Trusted by health-conscious families across Pakistan' },
                ].map((item, i) => (
                  <div key={i} className="flex flex-col items-center">
                    <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-4"
                         style={{ background: 'rgba(201,162,39,0.15)', border: '1px solid rgba(201,162,39,0.3)' }}>
                      <i className={`fas ${item.icon} text-2xl`} style={{ color: '#c9a227' }}></i>
                    </div>
                    <h3 className="font-bold text-base text-white mb-2">{item.title}</h3>
                    <p className="text-sm" style={{ color: '#7abf9e' }}>{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
