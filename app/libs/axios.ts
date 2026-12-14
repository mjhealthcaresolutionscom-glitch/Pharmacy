import axios from "axios";
import { getCookieServer } from "@/utils/cookies";

const createApi = (baseURL:any) => {
    const api = axios.create({
        baseURL,
        withCredentials: true,
    });

    api.interceptors.request.use(async(config) => {
      const token =  await getCookieServer("ACCESS_TOKEN");

        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }

        return config;
    });


    api.interceptors.response.use((response) => {
        console.log(response);
        return response;
    });


    return api;
};

// export const Axios = createApi(
//     "http://greenvally.localhost/api/v1"
// );

// export const accountService = createApi( 
//     `${process.env.ACCOUNT_SERVICE_URL}/api/v1`
// );


// export const authService = createApi(
//     `${process.env.AUTH_SERVICE_URL}/api/v1`
// );


// export const pharmacyService = createApi(
//     `${process.env.PHARMACY_SERVICE_URL}/api/v1`
// );

export const PharmacyApi = createApi("http:3000/api/v1");