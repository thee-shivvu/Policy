import API from "./axiosInstance"

export const createAgent = (data) => API.post('/auth/register', data)

export const loginAgent = (data) => API.post('/auth/login', data)