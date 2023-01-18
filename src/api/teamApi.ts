import authApi from "./authApi";
import type { ILoginResponse, ISignUpInput, IUser } from "./types";

export const getGroupById = async (user: IUser) => {
  const response = await authApi.get<IUser>(`/user/getGroupById/${user}`);
  return response.data;
};

export const teamMembersFn = async (user: ISignUpInput) => {
  const response = await authApi.post<ILoginResponse>("/user/register", user);
  return response.data;
};

export const verifyEmailResendFn = async (email: string) => {
  console.log(email);
};

export const getRoles = async (teamId: string) => {
  const response = await authApi.get(`/role/getRoles/${teamId}`);
  return response.data;
};

export const getTeams = async (user: IUser) => {
  console.log("Team Api user id ", user.id);
  const response = await authApi.get(`/team/${user.id}`);
  return response.data;
};

export const getMembers = async (teamId: string) => {
  const response = await authApi.get(`/team/${teamId}/member`);
  return response.data;
};

export const getMemberById = async (teamId: string, userId: string) => {
  const response = await authApi.get(`/team/${teamId}/member`);
  return response.data;
};

export const getGroups = async (teamId: String) => {
  const response = await authApi.get(`/group/getGroups/${teamId}`);
  return response.data;
};

export const removeMember = async (userId: string, teamId: string) => {
  console.log("team id ", teamId);
  console.log("user id ", userId);
  const response = await authApi.delete(
    `/team/${teamId}/delete-member/${userId}`
  );
  return response.data;
};

export const deleteRoleById = async (id: string) => {
  const response = await authApi.delete(`/role/deleteRole/${id}`);
  return response;
};

export const deleteGroupById = async (id: string) => {
  const response = await authApi.delete(`/group/deleteGroup/${id}`);
  return response;
};

export const acceptRequest = async (teamId: string, userId: string) => {
  const response = await authApi.patch(`/team/accept-request/${teamId}`, {
    userId,
  });
  return response;
};

export const declineRequest = async (teamId: string, userId: string) => {
  const reponse = await authApi.patch(`/team/decline-request/${teamId}`, {
    userId,
  });
  return reponse;
};
