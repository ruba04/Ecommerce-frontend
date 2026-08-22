import api from './api';
import { Cart } from '../types';

export const cartService = {
  getCart: async (): Promise<Cart> => {
    const response = await api.get<Cart>('/cart');
    return response.data;
  },

  addToCart: async (productId: string, quantity: number): Promise<Cart> => {
    const response = await api.post<Cart>('/cart', { productId, quantity });
    return response.data;
  },

  updateCartItem: async (productId: string, quantity: number): Promise<Cart> => {
    const response = await api.put<Cart>('/cart', { productId, quantity });
    return response.data;
  },

  removeFromCart: async (productId: string): Promise<Cart> => {
    const response = await api.delete<Cart>(`/cart/${productId}`);
    return response.data;
  },

  clearCart: async (): Promise<Cart> => {
    const response = await api.delete<Cart>('/cart');
    return response.data;
  },
};
