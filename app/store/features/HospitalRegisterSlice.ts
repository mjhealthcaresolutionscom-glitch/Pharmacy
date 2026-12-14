
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { hoshpitalRegister } from "../../services/Auth";
import { Ionboarding } from "../../interface/Ionboarding";
import axios from "axios";

interface HospitalRegisterState {
  hospitalRegister: unknown;
  loading: boolean;
  error: string | null;
}

const initialState: HospitalRegisterState = {
  hospitalRegister: {},
  loading: false,
  error: null,
};

// Async thunk for hospital registration
export const registerHospital = createAsyncThunk( "hospital/register", async (registerData: Ionboarding, thunkAPI) =>{
    try {
      const updatedData = {
        ...registerData,

        role: "Hospital",
        role_type: "Institution",
      };

      const response = await hoshpitalRegister(updatedData);

        // Check whether Access_Token is returned by backend
      if (response.data?.Access_Token) {
        return response.data;
      }
    
    } catch (error) {
      console.log("Registration Failed: ",error);
    }
  }
);

//Hospital registration slice
const HospitalRegisterSlice = createSlice({
  name: "hospitalRegister",
  initialState,

  reducers: {
    clearHospitalRegister: (state) => {
      state.hospitalRegister = {};
      state.loading = false;
      state.error = null;
    },

    logout: () => {
      // This action can be used by the root reducer
      // to clear the authentication state.
    },
  },

  extraReducers: (builder) => {
    builder

      .addCase(registerHospital.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(registerHospital.fulfilled, (state, action) => {
        state.loading = false;
        state.error = null;
        state.hospitalRegister = action.payload;
      })

      .addCase(registerHospital.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Registration failed";
      });
  },
});

export const { clearHospitalRegister, logout } = HospitalRegisterSlice.actions;

export default HospitalRegisterSlice.reducer;
