import { api } from '../axiosConfig';

export const getAllProperties = async (filters) => {
  const { data } = await api.get('/properties', { params: filters });
  return data;
};

export const createProperty = async (property) => {
  const { data } = await api.post('/properties', property);
  return data;
};

export const getPropertyById = async (id) => {
  const { data } = await api.get(`/properties/${id}/get`);
  return data;
};