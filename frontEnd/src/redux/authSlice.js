import {
  createSlice,
  createAsyncThunk,
} from "@reduxjs/toolkit";

import API from "../services/api";

// ==========================
// Register User
// ==========================

export const registerUser =
  createAsyncThunk(
    "auth/registerUser",
    async (
      userData,
      { rejectWithValue }
    ) => {
      try {
        const response =
          await API.post( "/auth/register",userData);

        return response.data;
      } 
      catch (error)
       {
        return rejectWithValue(
          error.response.data
        );
      }
    }
  );

// ==========================
// Login User
// ==========================

export const loginUser =
  createAsyncThunk("auth/loginUser",async ( userData,{ rejectWithValue }) => {
      try {
        const response =
          await API.post("/auth/login",userData);

        return response.data;
      } 
      catch (error)
       {
        return rejectWithValue(
          error.response.data
        );
      }
    }
  );

// ==========================
// Initial State
// ==========================

const initialState = {
  user:
    JSON.parse(
      localStorage.getItem("user")
    ) || null,

  token:
    localStorage.getItem("token") ||
    null,

  loading: false,

  success: false,

  error: null,
};

// ==========================
// Slice
// ==========================

const authSlice = createSlice({
  name: "auth",

  initialState,

  reducers: {
    logout: (state) => {
      localStorage.removeItem("token");

      localStorage.removeItem("user");

      state.user = null;
      state.token = null;
      state.success = false;
      state.error = null;
    },

    clearError: (state) => {
      state.error = null;
    },
  },

  extraReducers: (builder) => {
    builder

      // REGISTER

      .addCase(
        registerUser.pending,
        (state) => {
          state.loading = true;
        }
      )

      .addCase(
        registerUser.fulfilled,
        (state) => {
          state.loading = false;
          state.success = true;
        }
      )

      .addCase(
        registerUser.rejected,
        (state, action) => {
          state.loading = false;

          state.error =
            action.payload?.message;
        }
      )

      // LOGIN

      .addCase(
        loginUser.pending,
        (state) => {
          state.loading = true;
        }
      )

      .addCase(
        loginUser.fulfilled,
        (state, action) => {
          state.loading = false;

          state.success = true;

          state.user =
            action.payload.user;

          state.token =
            action.payload.token;

          localStorage.setItem(
            "token",
            action.payload.token
          );

          localStorage.setItem(
            "user",
            JSON.stringify(
              action.payload.user
            )
          );
        }
      )

      .addCase(
        loginUser.rejected,
        (state, action) => {
          state.loading = false;

          state.error =
            action.payload?.message;
        }
      );
  },
});

export const {
  logout,
  clearError,
} = authSlice.actions;

export default authSlice.reducer;