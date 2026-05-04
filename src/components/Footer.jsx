import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer>
      {/* Back to top */}
      <div
        onClick={scrollTop}
        className="flex items-center justify-center gap-2 h-11 text-sm font-semibold cursor-pointer transition-all"
        style={{ background: '#1a6b4a', color: '#e8f5ef' }}
        onMouseEnter={e => e.currentTarget.style.background = '#0f3d2e'}
        onMouseLeave={e => e.currentTarget.style.background = '#1a6b4a'}
      >
        <i className="fas fa-chevron-up text-[#c9a227]"></i>
        Back to Top
      </div>

      {/* Main Footer */}
      <div style={{ background: 'linear-gradient(135deg, #071f17 0%, #0f3d2e 100%)' }} className="text-white pt-14 pb-10 px-4">
        <div className="max-w-6xl mx-auto">

          {/* Brand block */}
          <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-3 mb-3">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center shadow-lg"
                   style={{ background: 'linear-gradient(135deg, #c9a227, #e8c547)' }}>
                <i className="fas fa-mountain text-[#071f17] text-xl"></i>
              </div>
              <div className="text-left">
                <p className="text-xl font-bold" style={{ fontFamily: "'Playfair Display', serif", color: '#c9a227' }}>
                  Mountain Essence
                </p>
                <p className="text-xs tracking-widest uppercase" style={{ color: '#7abf9e' }}>
                  Premium Dry Fruits & Shilajit
                </p>
              </div>
            </div>
            <p className="text-sm max-w-md mx-auto" style={{ color: '#7abf9e' }}>
              Bringing the finest dry fruits and pure Shilajit directly from the pristine mountains of Gilgit Baltistan, Pakistan.
            </p>
            {/* Social icons */}
            <div className="flex items-center justify-center gap-4 mt-5">
              {[
                { icon: 'fab fa-facebook-f', label: 'Facebook' },
                { icon: 'fab fa-instagram', label: 'Instagram' },
                { icon: 'fab fa-whatsapp', label: 'WhatsApp' },
                { icon: 'fab fa-youtube', label: 'YouTube' },
              ].map(s => (
                <a key={s.label} href="#" title={s.label}
                   className="w-9 h-9 rounded-lg flex items-center justify-center text-sm transition-all hover:-translate-y-1 hover:shadow-lg"
                   style={{ background: 'rgba(201,162,39,0.15)', color: '#c9a227', border: '1px solid rgba(201,162,39,0.2)' }}
                   onMouseEnter={e => { e.currentTarget.style.background = '#c9a227'; e.currentTarget.style.color = '#071f17'; }}
                   onMouseLeave={e => { e.currentTarget.style.background = 'rgba(201,162,39,0.15)'; e.currentTarget.style.color = '#c9a227'; }}>
                  <i className={s.icon}></i>
                </a>
              ))}
            </div>
          </div>

          {/* Links grid */}
          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
            <div>
              <p className="font-bold mb-4 text-sm uppercase tracking-widest" style={{ color: '#c9a227' }}>About Us</p>
              {['Our Story', 'Quality Promise', 'Sustainability', 'Blog'].map(t => (
                <p key={t} className="text-sm mb-2 cursor-pointer transition-colors" style={{ color: '#7abf9e' }}
                   onMouseEnter={e => e.currentTarget.style.color = '#e8c547'}
                   onMouseLeave={e => e.currentTarget.style.color = '#7abf9e'}>{t}</p>
              ))}
            </div>
            <div>
              <p className="font-bold mb-4 text-sm uppercase tracking-widest" style={{ color: '#c9a227' }}>Products</p>
              <Link to="/products" className="block text-sm mb-2 transition-colors" style={{ color: '#7abf9e' }}
                    onMouseEnter={e => e.currentTarget.style.color = '#e8c547'}
                    onMouseLeave={e => e.currentTarget.style.color = '#7abf9e'}>Dry Fruits</Link>
              <Link to="/products?category=Shilajit" className="block text-sm mb-2 transition-colors" style={{ color: '#7abf9e' }}
                    onMouseEnter={e => e.currentTarget.style.color = '#e8c547'}
                    onMouseLeave={e => e.currentTarget.style.color = '#7abf9e'}>Pure Shilajit</Link>
              <Link to="/products?category=Gift+Hampers" className="block text-sm mb-2 transition-colors" style={{ color: '#7abf9e' }}
                    onMouseEnter={e => e.currentTarget.style.color = '#e8c547'}
                    onMouseLeave={e => e.currentTarget.style.color = '#7abf9e'}>Gift Boxes</Link>
              <Link to="/products" className="block text-sm mb-2 transition-colors" style={{ color: '#7abf9e' }}
                    onMouseEnter={e => e.currentTarget.style.color = '#e8c547'}
                    onMouseLeave={e => e.currentTarget.style.color = '#7abf9e'}>All Products</Link>
            </div>
            <div>
              <p className="font-bold mb-4 text-sm uppercase tracking-widest" style={{ color: '#c9a227' }}>Customer Service</p>
              {['Contact Us', 'Track Order', 'Returns & Refunds', 'FAQs'].map(t => (
                <p key={t} className="text-sm mb-2 cursor-pointer transition-colors" style={{ color: '#7abf9e' }}
                   onMouseEnter={e => e.currentTarget.style.color = '#e8c547'}
                   onMouseLeave={e => e.currentTarget.style.color = '#7abf9e'}>{t}</p>
              ))}
            </div>
            <div>
              <p className="font-bold mb-4 text-sm uppercase tracking-widest" style={{ color: '#c9a227' }}>Contact</p>
              <div className="space-y-2">
                {[
                  { icon: 'fa-phone', text: '+92 312 6543210' },
                  { icon: 'fa-envelope', text: 'info@mountainessence.pk' },
                  { icon: 'fa-map-marker-alt', text: 'Gilgit, Gilgit-Baltistan, Pakistan' },
                  { icon: 'fa-clock', text: 'Mon–Sat: 9am – 7pm' },
                ].map(c => (
                  <div key={c.text} className="flex items-start gap-2 text-sm" style={{ color: '#7abf9e' }}>
                    <i className={`fas ${c.icon} text-[#c9a227] mt-0.5 text-xs w-3`}></i>
                    <span>{c.text}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Trust badges */}
          <div className="flex flex-wrap justify-center gap-6 py-8 border-t border-b mb-8"
               style={{ borderColor: 'rgba(201,162,39,0.15)' }}>
            {[
              { icon: 'fa-shield-alt', label: 'Lab Certified' },
              { icon: 'fa-truck', label: 'Free Delivery Rs 999+' },
              { icon: 'fa-undo', label: '7-Day Returns' },
              { icon: 'fa-lock', label: 'Secure Payments' },
              { icon: 'fa-star', label: '50,000+ Happy Customers' },
            ].map(b => (
              <div key={b.label} className="flex items-center gap-2 text-xs font-medium" style={{ color: '#9fcfb8' }}>
                <i className={`fas ${b.icon} text-[#c9a227]`}></i>
                {b.label}
              </div>
            ))}
          </div>

          {/* Bottom bar */}
          <div className="text-center text-xs" style={{ color: '#4d8a6a' }}>
            © {new Date().getFullYear()} Mountain Essence – Premium Dry Fruits & Pure Shilajit from Gilgit Baltistan. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
}
