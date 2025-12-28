import { httpClient } from '../../../shared/lib/axios/index.js';

export const getReservations = async (customerId) => {
  try {
    const response = await httpClient.get('/reservations', {
      params: { customer_id: customerId }
    });
    return response.data;
  } catch (error) {
    console.error('Error fetching reservations:', error);
    throw error;
  }
};