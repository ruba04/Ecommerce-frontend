import api from './api';
import { Review } from '../types';

export const reviewService = {
  getProductReviews: async (productId: string): Promise<Review[]> => {
    const response = await api.get<Review[]>(`/reviews/${productId}/reviews`);
    return response.data;
  },

  createReview: async (
    productId: string,
    data: { rating: number; title: string; comment: string }
  ): Promise<Review> => {
    const response = await api.post<Review>(`/reviews/${productId}/reviews`, data);
    return response.data;
  },
};
