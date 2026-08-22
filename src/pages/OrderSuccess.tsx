import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle } from 'lucide-react';
import { Navbar, Footer, Button } from '../components';

const OrderSuccess: React.FC = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      
      <div className="max-w-md mx-auto px-4 py-20 text-center">
        <CheckCircle className="w-20 h-20 mx-auto mb-6 text-green-500" />
        <h1 className="text-3xl font-serif font-bold text-charcoal-900 mb-4">Order Placed Successfully!</h1>
        <p className="text-charcoal-600 mb-8">
          Thank you for your purchase. Your order has been received and is being processed.
        </p>
        <div className="space-y-4">
          <Link to="/orders">
            <Button className="w-full">View My Orders</Button>
          </Link>
          <Link to="/shop">
            <Button variant="outline" className="w-full">Continue Shopping</Button>
          </Link>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default OrderSuccess;
