import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShoppingCart, Star } from 'lucide-react';
import { Product } from '../types';
import { formatPrice } from '../utils/format';
import { cn } from '../utils/cn';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const discount = product.compareAtPrice
    ? Math.round(((product.compareAtPrice - product.price) / product.compareAtPrice) * 100)
    : 0;

  return (
    <div className="group bg-white rounded-lg overflow-hidden hover:shadow-lg transition-shadow duration-300">
      <div className="relative aspect-square overflow-hidden bg-gray-100">
        <Link to={`/product/${product._id}`}>
          <img
            src={product.images[0] || 'https://via.placeholder.com/400x400?text=VELORA'}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        </Link>
        
        {discount > 0 && (
          <span className="absolute top-3 left-3 bg-red-500 text-white text-xs font-semibold px-2 py-1 rounded">
            -{discount}%
          </span>
        )}
        
        {product.bestseller && (
          <span className="absolute top-3 right-3 bg-gold-500 text-white text-xs font-semibold px-2 py-1 rounded">
            Bestseller
          </span>
        )}

        <div className="absolute bottom-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity flex space-x-2">
          <button
            className="bg-white p-2 rounded-full shadow-md hover:bg-gray-100 transition-colors"
            aria-label="Add to wishlist"
          >
            <Heart className="w-4 h-4 text-charcoal-600" />
          </button>
          <button
            className="bg-white p-2 rounded-full shadow-md hover:bg-gray-100 transition-colors"
            aria-label="Add to cart"
          >
            <ShoppingCart className="w-4 h-4 text-charcoal-600" />
          </button>
        </div>
      </div>

      <div className="p-4">
        <Link to={`/product/${product._id}`}>
          <h3 className="font-medium text-charcoal-900 mb-1 line-clamp-2 hover:text-gold-600 transition-colors">
            {product.name}
          </h3>
        </Link>
        
        <p className="text-sm text-gray-500 mb-2 line-clamp-1">
          {product.shortDescription}
        </p>

        <div className="flex items-center mb-2">
          <div className="flex items-center">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={cn(
                  'w-4 h-4',
                  i < Math.floor(product.rating) ? 'fill-gold-500 text-gold-500' : 'text-gray-300'
                )}
              />
            ))}
          </div>
          <span className="text-xs text-gray-500 ml-2">({product.reviewCount})</span>
        </div>

        <div className="flex items-center space-x-2">
          <span className="text-lg font-semibold text-charcoal-900">
            {formatPrice(product.price)}
          </span>
          {product.compareAtPrice && (
            <span className="text-sm text-gray-400 line-through">
              {formatPrice(product.compareAtPrice)}
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
