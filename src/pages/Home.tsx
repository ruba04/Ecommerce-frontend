import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Star, Shield, Leaf, Droplet } from 'lucide-react';
import { Navbar, Footer, ProductCard, Button, LoadingSpinner } from '../components';
import { productService } from '../services';
import { Product } from '../types';

const Home: React.FC = () => {
  const [featuredProducts, setFeaturedProducts] = useState<Product[]>([]);
  const [bestsellerProducts, setBestsellerProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [featured, bestsellers] = await Promise.all([
          productService.getFeaturedProducts(),
          productService.getBestsellerProducts(),
        ]);
        setFeaturedProducts(featured);
        setBestsellerProducts(bestsellers);
      } catch (error) {
        console.error('Error fetching products:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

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

  return (
    <div className="min-h-screen">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-ivory-50 to-taupe-100 py-20 md:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-5xl md:text-6xl font-serif font-bold text-charcoal-900 mb-6">
                Pure Science.<br />Beautiful Skin.
              </h1>
              <p className="text-lg text-charcoal-600 mb-8 max-w-md">
                Discover premium skincare crafted with the finest natural ingredients and cutting-edge science for radiant, healthy skin.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/shop">
                  <Button size="lg">Shop Collection</Button>
                </Link>
                <Link to="/shop">
                  <Button variant="outline" size="lg">Discover Your Routine</Button>
                </Link>
              </div>
            </div>
            <div className="relative">
              <img
                src="https://res.cloudinary.com/qjxw1in2/image/upload/v1787397072/velora_cleanser_product.webp"
                alt="VELORA Skincare"
                className="rounded-2xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-charcoal-900 mb-4">
              Featured Products
            </h2>
            <p className="text-charcoal-600 max-w-2xl mx-auto">
              Our carefully curated selection of premium skincare essentials
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.slice(0, 4).map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
          <div className="text-center mt-12">
            <Link to="/shop">
              <Button variant="outline">View All Products <ArrowRight className="ml-2 w-4 h-4" /></Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Best Sellers */}
      <section className="py-20 bg-ivory-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-charcoal-900 mb-4">
              Best Sellers
            </h2>
            <p className="text-charcoal-600 max-w-2xl mx-auto">
              Customer favorites loved by thousands
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {bestsellerProducts.slice(0, 4).map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Shop by Skin Type */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-charcoal-900 mb-4">
              Shop by Skin Type
            </h2>
            <p className="text-charcoal-600 max-w-2xl mx-auto">
              Find products tailored to your unique skin needs
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
            {['Normal', 'Dry', 'Oily', 'Combination', 'Sensitive'].map((type) => (
              <Link
                key={type}
                to={`/shop?skinType=${type}`}
                className="group relative overflow-hidden rounded-lg aspect-square"
              >
                <div className="absolute inset-0 bg-opacity-40 bg-charcoal-900 group-hover:bg-opacity-30 transition-all" />
                <img
                  src="https://res.cloudinary.com/qjxw1in2/image/upload/v1787397072/velora_cleanser_product.webp"
                  alt={type}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <h3 className="text-white text-xl font-semibold">{type}</h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Why VELORA */}
      <section className="py-20 bg-charcoal-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4">
              Why VELORA
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Experience the difference of science-backed skincare
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-gold-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Leaf className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Natural Ingredients</h3>
              <p className="text-gray-400">
                Sourced from nature, backed by science for optimal results
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-gold-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Dermatologist Tested</h3>
              <p className="text-gray-400">
                Clinically proven formulas for safe, effective skincare
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-gold-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Droplet className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Cruelty Free</h3>
              <p className="text-gray-400">
                Never tested on animals, always kind to our planet
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Customer Reviews */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-charcoal-900 mb-4">
              What Our Customers Say
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: 'Sarah M.',
                rating: 5,
                comment: 'The hyaluronic acid serum has transformed my skin. It\'s never looked more hydrated and radiant!',
              },
              {
                name: 'Emily R.',
                rating: 5,
                comment: 'Finally found a cleanser that doesn\'t dry out my sensitive skin. Absolutely love it!',
              },
              {
                name: 'Jessica L.',
                rating: 5,
                comment: 'The night cream is incredible. I wake up with glowing, soft skin every morning.',
              },
            ].map((review, index) => (
              <div key={index} className="bg-ivory-50 p-6 rounded-lg">
                <div className="flex items-center mb-4">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-gold-500 text-gold-500" />
                  ))}
                </div>
                <p className="text-charcoal-600 mb-4">"{review.comment}"</p>
                <p className="font-semibold text-charcoal-900">- {review.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-20 bg-taupe-100">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-charcoal-900 mb-4">
            Join the VELORA Family
          </h2>
          <p className="text-charcoal-600 mb-8">
            Subscribe for exclusive offers, skincare tips, and new product launches.
          </p>
          <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 rounded-md border border-gray-300 focus:outline-none focus:border-gold-500"
            />
            <Button type="submit">Subscribe</Button>
          </form>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Home;
