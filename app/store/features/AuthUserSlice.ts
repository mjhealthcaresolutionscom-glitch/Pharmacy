import {createSlice, createAsyncThunk} from "@reduxjs/toolkit"
import axios from "axios"
import { login } from "../../services/Auth";
import { ILogin } from "../../interface/ILogin";

interface LoginState {
    login: unknown;
    loading: boolean;
    error: string | null;
}


const initialState: LoginState = {
    login: {},
    loading: false,
    error: null,
};

export const loginUser = createAsyncThunk ("auth/login", async (loginData: ILogin, thunkAPI) => {
    try{
        const res = await login(loginData);

        if (!res.data) {
            console.log("Invalid email or password");
        }
        
        return res.data;

    }catch(error) {
        console.log("Login failed: ",error);
    }
});