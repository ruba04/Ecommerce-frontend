import api from './api';

export const wishlistService = {
  getWishlist: async (): Promise<string[]> => {
    const response = await api.get<string[]>('/wishlist');
    return response.data;
  },

  addToWishlist: async (productId: string): Promise<string[]> => {
    const response = await api.post<string[]>('/wishlist', { productId });
    return response.data;
  },

  removeFromWishlist: async (productId: string): Promise<string[]> => {
    const response = await api.delete<string[]>(`/wishlist/${productId}`);
    return response.data;
  },
};
