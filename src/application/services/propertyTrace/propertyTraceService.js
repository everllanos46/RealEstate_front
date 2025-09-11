import { createPropertyTrace } from "../../../infraestructure/http/propertyTraceApi"; 


export async function createNewPropertyTrace(data) {
  const response = await createPropertyTrace(data);
  return response;
}


