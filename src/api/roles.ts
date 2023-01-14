import authApi from "./authApi";
import type {
  GenericResponse,
} from './types';

export const getRolesAPI = () => {
  return authApi.get("/roles");
}

export const createRoleAPI = async(role: Object) => {
  console.log("role is ", role);
  const response = await authApi.post<GenericResponse>("/role/createRole/", role);
  return response.data;
}

export const updateRoleAPI = (role: Object) => {
  return authApi.patch("/role/editRole/", role);
}
