import api from './api';
import { Order, DashboardStats } from '../types';

export const orderService = {
  createOrder: async (data: {
    shippingAddress: any;
    paymentMethod: string;
  }): Promise<Order> => {
    const response = await api.post<Order>('/orders', data);
    return response.data;
  },

  getOrders: async (): Promise<Order[]> => {
    const response = await api.get<Order[]>('/orders');
    return response.data;
  },

  getOrderById: async (id: string): Promise<Order> => {
    const response = await api.get<Order>(`/orders/${id}`);
    return response.data;
  },

  getAllOrders: async (): Promise<Order[]> => {
    const response = await api.get<Order[]>('/orders/all');
    return response.data;
  },

  updateOrderStatus: async (id: string, orderStatus: string): Promise<Order> => {
    const response = await api.put<Order>(`/orders/${id}/status`, { orderStatus });
    return response.data;
  },

  getDashboardStats: async (): Promise<DashboardStats> => {
    const response = await api.get<DashboardStats>('/orders/stats');
    return response.data;
  },
};
