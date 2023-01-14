import authApi from "./authApi";
import type { ILoginResponse, ISignUpInput, IUser } from "./types";


export const getGroupById = async (user: IUser) => {
    const response = await authApi.get<IUser>(`/user/getGroupById/${user}`);
    return response.data;
}

export const teamMembersFn = async (user: ISignUpInput) => {
    const response = await authApi.post<ILoginResponse>('/user/register', user);
    return response.data;
};

export const verifyEmailResendFn = async (email: string) => {
    console.log(email)
}

export const getRoles = async (teamId: string) => {
    const response = await authApi.get(`/role/getRoles/${teamId}`);
    return response.data;
}

export const getTeams = async (user: IUser) => {
    console.log("Team Api user id ", user.id)
    const response = await authApi.get(`/team/${user.id}`);
    return response.data;
}

export const getMembers = async (teamId: string) => {
    const response = await authApi.get(`/team/${teamId}/member`);
    return response.data;
}

export const getMemberById = async (teamId: string, userId: string) => {
    const response = await authApi.get(`/team/${teamId}/member`);
    return response.data;
}

export const getGroups = async (teamId: String) => {
    const response = await authApi.get(`/group/getGroups/${teamId}`);
    return response.data;
}