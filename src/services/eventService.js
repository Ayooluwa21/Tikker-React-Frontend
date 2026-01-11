import apiClient from './apiClient';

export const fetchEvents = async () => {
  try {
    const response = await apiClient.get('/events');
    return response.data;
  } catch (error) {
    console.error('Error fetching events:', error);
    throw error;
  }
};

export const fetchEventById = async (id) => {
  try {
    const response = await apiClient.get(`/events/${id}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching event:', error);
    throw error;
  }
};

export const searchEvents = async (query) => {
  try {
    const response = await apiClient.get('/events/search', {
      params: { q: query },
    });
    return response.data;
  } catch (error) {
    console.error('Error searching events:', error);
    throw error;
  }
};

export const filterEvents = async (filters) => {
  try {
    const response = await apiClient.get('/events', {
      params: filters,
    });
    return response.data;
  } catch (error) {
    console.error('Error filtering events:', error);
    throw error;
  }
};

export const createBooking = async (bookingData) => {
  try {
    const response = await apiClient.post('/bookings', {
      eventId: bookingData.eventId,
      ticketTypeId: bookingData.ticketTypeId,
      quantity: bookingData.quantity,
      totalPrice: bookingData.totalPrice,
    });
    return response.data;
  } catch (error) {
    console.error('Error creating booking:', error);
    throw error;
  }
};
