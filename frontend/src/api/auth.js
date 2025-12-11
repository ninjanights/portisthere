import { api } from "./api";

export const signUpApi = (data) => api.post("/auth/signup", data);

export const verifyOtpApi = (data) => api.post("/auth/verifyotp", data);
