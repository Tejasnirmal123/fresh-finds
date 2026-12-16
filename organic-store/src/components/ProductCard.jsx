import React, { useLayoutEffect, useRef, useState } from 'react';
import { addToCart, navigateTo } from '../services/api';
import { useAuth } from '../contexts/AuthContext';

function ProductDescription({ text }) {
  const [expanded, setExpanded] = useState(false);
  const [isTruncated, setIsTruncated] = useState(false);
  const textRef = useRef(null);

  // Offer the toggle only when the collapsed text is cut off; re-check as the card width changes
  useLayoutEffect(() => {
    const element = textRef.current;
    if (!element || expanded) return;

    const measure = () => setIsTruncated(element.scrollHeight > element.clientHeight);
    measure();

    const observer = new ResizeObserver(measure);
    observer.observe(element);
    return () => observer.disconnect();
  }, [text, expanded]);

  return (
    <div className="mb-2">
      <p
        ref={textRef}
        className={`text-sm text-gray-600 whitespace-pre-line break-words ${expanded ? '' : 'line-clamp-3'}`}
      >
        {text}
      </p>
      {isTruncated && (
        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          aria-expanded={expanded}
          className="text-fresh-green-600 text-sm font-semibold hover:underline mt-1"
        >
          {expanded ? 'View less' : 'View more'}
        </button>
      )}
    </div>
  );
}

export default function ProductCard({ product, onAddToCart }) {
  const [adding, setAdding] = useState(false);
  const { isAuthenticated } = useAuth();

  const description = product.description?.trim();
  const isOutOfStock = (product.stockQty || 0) < 1;

  return (
    <div className={`bg-white rounded-xl p-4 shadow-md hover:shadow-lg transition-shadow group ${isOutOfStock ? 'opacity-75' : ''}`}>
      <div className="relative mb-4">
        <div className={`w-full aspect-square bg-gray-100 rounded-lg overflow-hidden flex items-center justify-center ${isOutOfStock ? 'grayscale' : ''}`}>
          <div className="w-full h-full relative">
            <img
              src={product.image}
              alt={product.name}
              className={`w-full h-full object-cover transition-transform duration-300 ${isOutOfStock ? '' : 'group-hover:scale-110'}`}
              onError={(e) => {
                e.target.src = 'https://via.placeholder.com/300x300?text=No+Image';
              }}
            />
            {isOutOfStock && (
              <div className="absolute inset-0 bg-gray-900 bg-opacity-50 flex items-center justify-center">
                <span className="bg-red-600 text-white text-sm font-bold px-4 py-2 rounded-lg">
                  Out of Stock
                </span>
              </div>
            )}
          </div>
        </div>
        <div className="absolute top-2 left-2 flex flex-col gap-1">
          {product.isOrganic && (
            <span className="bg-gray-200 text-fresh-green-600 text-xs font-semibold px-3 py-1 rounded-full">
              ORGANIC
            </span>
          )}
          {product.isNonGmo && (
            <span className="bg-gray-200 text-fresh-green-600 text-xs font-semibold px-3 py-1 rounded-full">
              NON-GMO
            </span>
          )}
        </div>
        <button 
          onClick={async () => {
            if (adding) return;
            if (!isAuthenticated()) {
              navigateTo('login');
              return;
            }
            setAdding(true);
            try {
              await addToCart({ productId: product.id, quantity: 1 });
              if (onAddToCart) {
                onAddToCart();
              }
            } catch (error) {
              console.error('Error adding to cart:', error);
              alert('Failed to add item to cart. Please try again.');
            } finally {
              setAdding(false);
            }
          }}
          disabled={adding || isOutOfStock}
          className="absolute bottom-2 right-2 w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-md hover:bg-fresh-green-600 transition-colors group/btn disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {adding ? (
            <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-fresh-green-600"></div>
          ) : (
            <svg className="w-5 h-5 text-gray-700 group-hover/btn:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
          )}
        </button>
      </div>
      <div>
        <h3 className="font-bold text-gray-900 text-lg mb-2">{product.name}</h3>
        {description && <ProductDescription text={description} />}
        <div className="flex items-center gap-2 mb-4">
          {product.onSale && product.originalPrice ? (
            <>
              <p className="text-fresh-green-600 font-semibold">₹{product.price.toFixed(2)}</p>
              <p className="text-gray-400 line-through text-sm">₹{product.originalPrice.toFixed(2)}</p>
              <span className="text-red-600 text-xs font-semibold bg-red-100 px-2 py-1 rounded">SALE</span>
            </>
          ) : (
            <p className="text-gray-700 font-semibold">₹{product.price.toFixed(2)}</p>
          )}
          <span className="text-gray-500 text-sm">/ {product.unit}</span>
        </div>
      </div>
    </div>
  );
}
