import authApi from "./authApi";
import axios from 'axios';
import type { AxiosRequestConfig } from "axios";
import type { ILoginResponse, ISignUpInput, IUser } from "./types";

// const BASE_URL = 'http://localhost:7013';
const BASE_URL = import.meta.env.VITE_API_URL;

const teamsApi = axios.create({
    baseURL: BASE_URL
})

// Request interceptors
teamsApi.interceptors.request.use(
    (config: AxiosRequestConfig) => {
        teamsApi.defaults.headers.common['Authorization'] = `Bearer ${localStorage.getItem('token')}`
        return config;
    },
    (error: any) => {
        Promise.reject(error);
    }
);

// Response interceptors
teamsApi.interceptors.response.use(
    (response) => {
        return response;
    },
    async (error) => {
        return Promise.reject(error);
    }
);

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