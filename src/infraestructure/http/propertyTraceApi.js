import { api } from '../axiosConfig';

export const createPropertyTrace = async (propertyTrace) => {
  const { data } = await api.post('/PropertyTrace', propertyTrace);
  return data;
};