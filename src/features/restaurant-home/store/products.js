import { create } from 'zustand';
import { productService } from '../services/api.js';

export const useProductStore = create((set, get) => ({
  products: [],
  loading: false,
  
  fetchProducts: async (categoryId = null) => {
    set({ loading: true });
    try {
      const response = categoryId
        ? await productService.getByCategory(categoryId)
        : await productService.getAll();
      set({ products: response.data, loading: false });
    } catch (error) {
      console.error('Error fetching products:', error);
      set({ loading: false });
    }
  }
}));
