import { PharmacyApi } from "../libs/axios";
import { Ionboarding } from "../interface/Ionboarding";
// import toast, { Toaster } from "react-hot-toast";
// import useToaster from "../hooks/useToaster";


export async function hoshpitalRegister(payload: Ionboarding) {
  const register = await PharmacyApi.post("auth/signup", payload);
  return register;
}


export async function login(loginCredential: unknown) {
  const login = await PharmacyApi.post("/auth/login", loginCredential);
  return login;
}

export async function getMe() {
  const AuthUser = await PharmacyApi.get("auth/me");
  return AuthUser;
}

export async function logout() {
  const { data } = await PharmacyApi.post("auth/logout");
  return data.success;
}