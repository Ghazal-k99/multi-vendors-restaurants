import { httpClient } from '../../../shared/lib/axios/index.js';

class AuthService {
  #endPoint = '/auth';

  async register(userData) {
    const response = await httpClient.post(`${this.#endPoint}/register`, userData);
    return response.data;
  }

  async login(credentials) {
    console.log('Login request:', credentials);
    const response = await httpClient.post(`${this.#endPoint}/login`, credentials);
    console.log('Login response:', response.data);
    return response.data;
  }
}

export const authService = new AuthService();
export default authService;
