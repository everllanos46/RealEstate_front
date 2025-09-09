import { api } from './axiosConfig';

export const uploadPropertyImage = async (propertyId, file) => {
  const formData = new FormData();
  formData.append('file', file);

  const { data } = await api.post(
    `/propertyimages/${propertyId}/upload`,
    formData,
    { headers: { 'Content-Type': 'multipart/form-data' } }
  );

  return data;
};