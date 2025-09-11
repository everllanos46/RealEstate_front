import { api } from '../axiosConfig';

export const uploadPropertyImage = async (propertyId, file) => {

  const { data } = await api.post(
    `/propertyimages/${propertyId}/upload`,
    file,
    { headers: { 'Content-Type': 'multipart/form-data' } }
  );

  return data;
};