import { getAllProperties, createProperty, getPropertyById } from '../../../infraestructure/http/propertyApi';

export async function fetchAllProperties(filters) {
  const response = await getAllProperties(filters);
  return response;
}

export async function createNewProperty(data) {
  const response = await createProperty(data);
  return response;
}

export async function getById(id){
  const response = await getPropertyById(id);
  return response;
}


