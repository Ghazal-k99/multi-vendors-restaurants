import { httpClient } from '../../../shared/lib/axios/index.js';

class CartService {
  #endPoint = '/carts';

  async getAll() {
    const response = await httpClient.get(this.#endPoint);
    return response.data;
  }

  async addToCart(productData) {
    const response = await httpClient.post(this.#endPoint, productData);
    return response.data;
  }

  async updateCart(cartId, productData) {
    const response = await httpClient.put(`${this.#endPoint}/${cartId}`, productData);
    return response.data;
  }

  async deleteFromCart(cartId) {
    const response = await httpClient.delete(`${this.#endPoint}/${cartId}`);
    return response.data;
  }
}

export const cartService = new CartService();
export default cartService;