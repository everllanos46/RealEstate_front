import { uploadPropertyImage } from '../../../infraestructure/http/propertyImageApi';

export async function uploadImage(propertyId, file) {
  const response = await uploadPropertyImage(propertyId, file);
  return response;
}