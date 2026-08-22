import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Heart, Star, Plus, Minus, Check } from 'lucide-react';
import { Navbar, Footer, Button, LoadingSpinner } from '../components';
import { productService, cartService, wishlistService, reviewService } from '../services';
import { Product, Review } from '../types';
import { formatPrice } from '../utils/format';
import { useAuth } from '../context/AuthContext';

const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [product, setProduct] = useState<Product | null>(null);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const [addingToCart, setAddingToCart] = useState(false);
  const [addedToWishlist, setAddedToWishlist] = useState(false);
  const { isAuthenticated } = useAuth();

  useEffect(() => {
    const fetchData = async () => {
      if (!id) return;
      setLoading(true);
      try {
        const [productData, reviewsData] = await Promise.all([
          productService.getProductById(id),
          reviewService.getProductReviews(id),
        ]);
        setProduct(productData);
        setReviews(reviewsData);
      } catch (error) {
        console.error('Error fetching product:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [id]);

  const handleAddToCart = async () => {
    if (!product || !isAuthenticated) return;
    setAddingToCart(true);
    try {
      await cartService.addToCart(product._id, quantity);
      alert('Added to cart!');
    } catch (error) {
      console.error('Error adding to cart:', error);
      alert('Failed to add to cart');
    } finally {
      setAddingToCart(false);
    }
  };

  const handleAddToWishlist = async () => {
    if (!product || !isAuthenticated) return;
    try {
      await wishlistService.addToWishlist(product._id);
      setAddedToWishlist(true);
    } catch (error) {
      console.error('Error adding to wishlist:', error);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen">
        <Navbar />
        <div className="flex items-center justify-center py-20">
          <LoadingSpinner />
        </div>
        <Footer />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen">
        <Navbar />
        <div className="max-w-7xl mx-auto px-4 py-20 text-center">
          <h1 className="text-2xl font-bold mb-4">Product not found</h1>
          <Link to="/shop">
            <Button>Back to Shop</Button>
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-2 gap-12">
          {/* Product Images */}
          <div>
            <div className="aspect-square bg-gray-100 rounded-lg overflow-hidden mb-4">
              <img
                src={product.images[0] || 'https://via.placeholder.com/600x600?text=VELORA'}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="grid grid-cols-4 gap-2">
              {product.images.slice(0, 4).map((image, index) => (
                <div key={index} className="aspect-square bg-gray-100 rounded-lg overflow-hidden cursor-pointer">
                  <img
                    src={image}
                    alt={`${product.name} ${index + 1}`}
                    className="w-full h-full object-cover hover:opacity-75"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div>
            <p className="text-gold-600 font-medium mb-2">{product.category.name}</p>
            <h1 className="text-3xl md:text-4xl font-serif font-bold text-charcoal-900 mb-4">
              {product.name}
            </h1>
            
            <div className="flex items-center mb-4">
              <div className="flex items-center">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-5 h-5 ${
                      i < Math.floor(product.rating) ? 'fill-gold-500 text-gold-500' : 'text-gray-300'
                    }`}
                  />
                ))}
              </div>
              <span className="text-sm text-gray-500 ml-2">
                {product.rating} ({product.reviewCount} reviews)
              </span>
            </div>

            <div className="flex items-center space-x-4 mb-6">
              <span className="text-3xl font-bold text-charcoal-900">
                {formatPrice(product.price)}
              </span>
              {product.compareAtPrice && (
                <span className="text-xl text-gray-400 line-through">
                  {formatPrice(product.compareAtPrice)}
                </span>
              )}
            </div>

            <p className="text-charcoal-600 mb-6">{product.shortDescription}</p>

            <div className="mb-6">
              <p className={`text-sm font-medium mb-2 ${product.stock > 0 ? 'text-green-600' : 'text-red-600'}`}>
                {product.stock > 0 ? `In Stock (${product.stock} available)` : 'Out of Stock'}
              </p>
            </div>

            <div className="flex items-center space-x-4 mb-6">
              <div className="flex items-center border border-gray-200 rounded-md">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-3 py-2 hover:bg-gray-100"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="px-4 py-2">{quantity}</span>
                <button
                  onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                  className="px-3 py-2 hover:bg-gray-100"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
              <Button
                onClick={handleAddToCart}
                disabled={!product.stock || addingToCart || !isAuthenticated}
                className="flex-1"
              >
                {addingToCart ? 'Adding...' : 'Add to Cart'}
              </Button>
              <button
                onClick={handleAddToWishlist}
                disabled={!isAuthenticated}
                className="p-3 border border-gray-200 rounded-md hover:bg-gray-100 disabled:opacity-50"
              >
                <Heart className={`w-5 h-5 ${addedToWishlist ? 'fill-red-500 text-red-500' : ''}`} />
              </button>
            </div>

            <div className="border-t border-gray-200 pt-6 space-y-4">
              <div>
                <h3 className="font-semibold mb-2">Description</h3>
                <p className="text-charcoal-600 text-sm">{product.description}</p>
              </div>
              
              <div>
                <h3 className="font-semibold mb-2">Benefits</h3>
                <ul className="text-sm text-charcoal-600 space-y-1">
                  {product.benefits.map((benefit, index) => (
                    <li key={index} className="flex items-center">
                      <Check className="w-4 h-4 text-green-500 mr-2" />
                      {benefit}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="font-semibold mb-2">Ingredients</h3>
                <p className="text-sm text-charcoal-600">{product.ingredients.join(', ')}</p>
              </div>

              <div>
                <h3 className="font-semibold mb-2">How to Use</h3>
                <p className="text-sm text-charcoal-600">{product.howToUse}</p>
              </div>

              <div>
                <h3 className="font-semibold mb-2">Suitable For</h3>
                <p className="text-sm text-charcoal-600">{product.skinType.join(', ')} skin</p>
              </div>
            </div>
          </div>
        </div>

        {/* Reviews Section */}
        <div className="mt-16">
          <h2 className="text-2xl font-serif font-bold text-charcoal-900 mb-8">Customer Reviews</h2>
          {reviews.length === 0 ? (
            <p className="text-charcoal-600">No reviews yet. Be the first to review this product!</p>
          ) : (
            <div className="space-y-6">
              {reviews.map((review) => (
                <div key={review._id} className="bg-white p-6 rounded-lg border border-gray-100">
                  <div className="flex items-center mb-4">
                    <div className="flex items-center">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-4 h-4 ${
                            i < review.rating ? 'fill-gold-500 text-gold-500' : 'text-gray-300'
                          }`}
                        />
                      ))}
                    </div>
                    <span className="ml-4 font-medium">{review.title}</span>
                  </div>
                  <p className="text-charcoal-600">{review.comment}</p>
                  <p className="text-sm text-gray-500 mt-2">- {review.user.name}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default ProductDetail;
