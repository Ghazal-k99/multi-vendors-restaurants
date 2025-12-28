import { httpClient } from '../../../shared/lib/axios/index.js';

class OrdersService {
  #endPoint = '/orders';

  async getAll() {
    const response = await httpClient.get(this.#endPoint);
    return response.data;
  }

  async getOrderById(orderId) {
    const response = await httpClient.get(`${this.#endPoint}/${orderId}`);
    return response.data;
  }
}

export const ordersService = new OrdersService();
export default ordersService;
