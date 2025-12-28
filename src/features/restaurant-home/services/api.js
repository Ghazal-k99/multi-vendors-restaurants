import { httpClient } from '../../../shared/lib/axios/index.js';

/* =======================
   Category Service
======================= */
class CategoryService {
  #endPoint = '/categories';

  async getAll() {
    const response = await httpClient.get(this.#endPoint);
    return response.data;
  }

  async getById(id) {
    const response = await httpClient.get(`${this.#endPoint}/${id}`);
    return response.data;
  }

  async getByName(name) {
    const response = await httpClient.get(
      `${this.#endPoint}?name_like=${encodeURIComponent(name)}`
    );
    return response.data;
  }

  async getByFilter(filter) {
    const response = await httpClient.get(
      `${this.#endPoint}?filter=${encodeURIComponent(filter)}`
    );
    return response.data;
  }

  async getWithProducts(restaurantAdminId, sortBy = 'name', sortTerm = 'desc') {
    const url =
      `${this.#endPoint}` +
      `?with_products=1` +
      `&restaurant_admin_id=${restaurantAdminId}` +
      `&sort_term=${sortTerm}` +
      `&sort_by=${sortBy}`;

    const response = await httpClient.get(url);
    return response.data;
  }
}

/* =======================
   Product Service
======================= */
class ProductService {
  #endPoint = '/products';

  async getAll() {
    const response = await httpClient.get(this.#endPoint);
    return response.data;
  }

  async getByCategory(categoryId) {
    const response = await httpClient.get(
      `${this.#endPoint}?category_id=${categoryId}`
    );
    return response.data;
  }
}

/* =======================
   Restaurant Service
======================= */
class RestaurantService {
  async getWorkingHours(restaurantSlug) {
    const response = await httpClient.get(
      `/restaurant-working-hours?restaurant_slug=${restaurantSlug}`
    );
    return response.data;
  }

  async getSettings(restaurantAdminId) {
    const response = await httpClient.get(
      `/restaurants/settings?restaurant_admin_id=${restaurantAdminId}`
    );
    return response.data;
  }
}

/* =======================
   Slider Service
======================= */
class SliderService {
  #endPoint = '/sliders';

  async getBySlug(slug) {
    const response = await httpClient.get(
      `${this.#endPoint}?slug=${encodeURIComponent(slug)}`
    );
    return response.data;
  }
}

/* =======================
   Exports
======================= */
export const categoryService = new CategoryService();
export const productService = new ProductService();
export const restaurantService = new RestaurantService();
export const sliderService = new SliderService();

export default categoryService;
