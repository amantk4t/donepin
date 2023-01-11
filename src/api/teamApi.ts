import authApi from "./authApi";
import type { ILoginResponse, ISignUpInput, IUser } from "./types";


export const getGroup = async (user: IUser) => {
    const response = await authApi.post<IUser>('/user/getGroups', user);
    return response.data;
}

export const getGroups = async () => {
    const response = await authApi.get<IUser>('/user/getGroups');
    return response.data;
}

export const getGroupById = async (user: IUser) => {
    const response = await authApi.get<IUser>(`/user/getGroupById/${user}`);
    return response.data;
}

export const teamMembersFn = async (user: ISignUpInput) => {
    const response = await authApi.post<ILoginResponse>('/user/register', user);
    return response.data;
};

export const fetchMembers = async (user: IUser) => {
    const response = await authApi.post('/user/getTeamMembers', user);
    return response.data;
}

export const verifyEmailResendFn = async (email: string) => {
    console.log(email)
}