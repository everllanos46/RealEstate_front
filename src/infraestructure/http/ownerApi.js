import { api } from '../axiosConfig';


export const createOwner = async (owner) => {
  const response = await api.post('/Owner', owner);
  return response;
};

export const uploadOwnerFile = async (ownerId, formData) => {
  if (!formData) throw new Error('No se proporcionó ningún archivo.');

  const response = await api.post(`/Owner/${ownerId}/upload`, formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });

  return response;
};