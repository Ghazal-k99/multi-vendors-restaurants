
import { create } from 'zustand';
import { restaurantService } from '../services/api.js';

export const useRestaurantStore = create((set, get) => ({
  restaurants: [],
  currentRestaurant: null,
  loading: false,
  error: null,

  fetchRestaurant: async (restaurantAdminId = 8) => {
    try {
      set({ loading: true, error: null });
      const response = await restaurantService.getSettings(restaurantAdminId);

      if (response.status) {
        const restaurantData = {
          ...response.data,
          id: restaurantAdminId,
          slug: (response.data.settings.title || 'restaurant')
            .toLowerCase()
            .replace(/\s+/g, '-'),
          description: response.data.settings.description || '',
        };

        set({
          currentRestaurant: restaurantData,
          restaurants: [restaurantData],
          loading: false,
        });
      } else {
        set({ error: 'Failed to fetch restaurant', loading: false });
      }
    } catch (err) {
      set({ error: err.message, loading: false });
      console.error(err);
    }
  },
}));
