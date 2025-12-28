import { httpClient } from '../../../shared/lib/axios/index.js';

export const createReservation = async (reservationData) => {
  try {
    const response = await httpClient.post('/reservations', reservationData);
    return response.data;
  } catch (error) {
    console.error('Error creating reservation:', error);
    throw error;
  }
};

export const getEventTypes = async () => {
  try {
    const response = await httpClient.get('/event-types')
    return Array.isArray(response.data?.data) ? response.data.data : []
  } catch (error) {
    console.error('Error fetching event types:', error)
    return []
  }
}