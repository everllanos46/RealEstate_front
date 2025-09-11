import { createOwner, uploadOwnerFile } from '../../../infraestructure/http/ownerApi';

export async function createNewOwner(data) {
  const response = await createOwner(data);
  return response;
}

export async function uploadOwner(ownerId, formData) {
    const response = await uploadOwnerFile(ownerId, formData);
  return response;
}