import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const ME = {
  primary:   '#0f3d2e',
  secondary: '#1a6b4a',
  gold:      '#c9a227',
  goldLight: '#e8c547',
  dark:      '#071f17',
  text:      '#0f3d2e',
  muted:     '#5a8a74',
};

export default function ProductCard({ product, delay = 0 }) {
  const { dispatch } = useCart();

  const handleAddToCart = (e) => {
    e.preventDefault();
    dispatch({ type: 'ADD_ITEM', payload: product });
  };

  const stars = Array.from({ length: 5 }, (_, i) => (
    <i key={i}
       className={`fas fa-star text-xs ${i < Math.floor(product.rating) ? '' : 'text-gray-300'}`}
       style={i < Math.floor(product.rating) ? { color: ME.gold } : {}}></i>
  ));

  return (
    <div
      className="bg-white rounded-2xl overflow-hidden group transition-all duration-300 hover:-translate-y-2"
      style={{
        animationDelay: `${delay}ms`,
        border: '1px solid #e2f0e8',
        boxShadow: '0 2px 12px rgba(15,61,46,0.06)',
      }}
      onMouseEnter={e => e.currentTarget.style.boxShadow = '0 12px 40px rgba(15,61,46,0.15)'}
      onMouseLeave={e => e.currentTarget.style.boxShadow = '0 2px 12px rgba(15,61,46,0.06)'}
    >
      {/* Image */}
      <div className="relative h-52 overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        {/* Dark overlay on hover */}
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
             style={{ background: 'linear-gradient(to top, rgba(7,31,23,0.5) 0%, transparent 60%)' }}></div>

        {product.badge && (
          <span className="absolute top-3 left-3 text-xs font-bold px-2.5 py-1 rounded-full"
                style={{ background: ME.gold, color: ME.dark }}>
            {product.badge}
          </span>
        )}
        {product.discount > 0 && (
          <span className="absolute top-3 right-3 text-xs font-bold px-2.5 py-1 rounded-full bg-red-600 text-white">
            -{product.discount}%
          </span>
        )}
      </div>

      {/* Content */}
      <div className="p-4">
        <p className="text-xs font-semibold uppercase tracking-widest mb-1" style={{ color: ME.secondary }}>
          {product.category} · {product.weight}
        </p>
        <h3 className="text-sm font-bold mb-1 line-clamp-1" style={{ color: ME.primary }}>{product.name}</h3>
        <p className="text-xs mb-3 line-clamp-2" style={{ color: ME.muted }}>{product.description}</p>

        {/* Rating */}
        <div className="flex items-center gap-1.5 mb-3">
          <div className="flex">{stars}</div>
          <span className="text-xs" style={{ color: ME.muted }}>({product.reviews})</span>
        </div>

        {/* Price */}
        <div className="flex items-center justify-between mb-4">
          <div>
            <span className="text-base font-bold" style={{ color: ME.primary }}>
              Rs {product.price.toLocaleString()}
            </span>
            {product.originalPrice > product.price && (
              <span className="text-xs text-gray-400 line-through ml-2">
                Rs {product.originalPrice.toLocaleString()}
              </span>
            )}
          </div>
          <span className={`text-xs font-semibold ${product.inStock ? 'text-green-600' : 'text-red-500'}`}>
            {product.inStock ? '● In Stock' : '● Out of Stock'}
          </span>
        </div>

        {/* Actions */}
        <div className="flex gap-2">
          <button
            onClick={handleAddToCart}
            disabled={!product.inStock}
            className="flex-1 py-2.5 px-3 rounded-xl text-sm font-semibold disabled:opacity-40 disabled:cursor-not-allowed transition-all hover:shadow-md btn-gold"
          >
            <i className="fas fa-cart-plus mr-1.5 text-xs"></i>
            Add to Cart
          </button>
          <Link
            to={`/products/${product.slug}`}
            className="px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-all hover:text-white"
            style={{ border: `2px solid ${ME.primary}`, color: ME.primary }}
            onMouseEnter={e => { e.currentTarget.style.background = ME.primary; e.currentTarget.style.color = '#fff'; }}
            onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = ME.primary; }}
          >
            View
          </Link>
        </div>
      </div>
    </div>
  );
}
