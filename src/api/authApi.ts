import axios, { type AxiosRequestConfig, type AxiosResponse } from 'axios';
import type {
  GenericResponse,
  ILoginInput,
  ILoginResponse,
  IRestPassword,
  IRestVerification,
  ISignUpInput,
  IUserResponse,
  IuserVerification,
} from './types';

// const BASE_URL = import.meta.env.VITE_API_URL;
const BASE_URL = "http://localhost:7013";
const token = localStorage.getItem('token');

export const authApi = axios.create({
  baseURL: BASE_URL,
  withCredentials: false,
});

authApi.defaults.headers.common['Content-Type'] = 'application/json';
authApi.defaults.headers.common['Access-Control-Allow-Origin'] = '*';
authApi.defaults.headers.common['Authorization'] = `Bearer ${token}`


// Request interceptors
// authApi.interceptors.request.use(
//   (config: AxiosRequestConfig) => {
//     authApi.defaults.headers.common['Authorization'] = `Bearer ${token}`
//     return config;
//   },
//   (error: any) => {
//     Promise.reject(error);
//   }
// );

// Response interceptors
authApi.interceptors.response.use(
  (response) => {
    return response;
  },
  async (error) => {
    return Promise.reject(error);
  }
);

export const signUpUserFn = async (user: ISignUpInput) => {
  const response = await authApi.post<ILoginResponse>('/user/register', user);
  return response.data;
};


export const loginUserFn = async (user: ILoginInput) => {
  const response = await authApi.post<ILoginResponse>('/user/login', user);
  return response.data;
};

export const verifyEmailFn = async (data: IuserVerification) => {
  const response = await authApi.patch<GenericResponse>('/user/verify', data);
  return response.data;
};

export const verifyEmailResendFn = async (email: string) => {
  console.log(email)
  const response = await authApi.post<GenericResponse>('/user/resend/verification/email', { email: email });
  return response.data;
};

//forgot password

export const forgotPasswordFn = async (email: string) => {
  const response = await authApi.get<GenericResponse>(
    `/user/reset/password?email=${email}`
  );
  return response.data;
}; 

export const verifyPasswordResetFn = async (token: number) => {
  const response = await authApi.get<GenericResponse>(
    `/user/verify/resetPasswordToken?resetPasswordToken=${token}`
  );
  return response.data;
};

export const passwordResetFn = async (data: IRestPassword) => {
  const response = await authApi.patch<GenericResponse>('/user/resetPassword', data);
  return response.data;
};


export const logoutUserFn = async () => {
  const response = await authApi.get<GenericResponse>('/user/logout');
  return response.data;
};

export const getMeFn = async () => {
  const response = await authApi.get<IUserResponse>('/user/getProfile');
  return response.data;
};

export default authApi;