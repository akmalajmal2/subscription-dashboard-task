import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

const API_URL = "http://localhost:5000/api";

export const login = createAsyncThunk(
  "auth/login",
  async (creditionals, { rejectWithValue }) => {
    try {
      const response = await fetch(`${API_URL}/auth/login`, {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(creditionals),
      });
      if (!response.ok) {
        throw new Error("Invalid Creditionals");
      }
      const data = await response.json();
      return data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const register = createAsyncThunk(
  "auth/register",
  async (userData, { rejectWithValue }) => {
    try {
      const response = await fetch(`${API_URL}/auth/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(userData),
      });
      if (!response.ok) {
        throw new Error("Registration failed");
      }
      const data = await response.json();
      return data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const logoutData = createAsyncThunk(
  "auth/refreshToken",
  async (_, { rejectWithValue }) => {
    try {
      await fetch(`${API_URL}/auth/logout`, {
        method: "POST",
        credentials: "include",
      });

      return null;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const fetchRefreshTokens = createAsyncThunk(
  "auth/refreshToken",
  async (_, { rejectWithValue }) => {
    try {
      const response = await fetch(`${API_URL}/auth/refresh-token`, {
        method: "GET",
        credentials: "include",
      });
      if (!response.ok) {
        throw new Error("session expired");
      }
      const data = await response.json();
      return data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

const authSlice = createSlice({
  name: "auth",
  initialState: { user: null, token: null, status: "idle", error: null },
  reducers: {
    logout: (state) => {
      state.user = null;
      state.token = null;
      state.status = "unauthenticated";
      state.error = null;
    },
  },
  // extraReducers: (builder) => {
  //   builder
  //     .addCase(login.pending, (state) => {
  //       state.status = "loading";
  //       state.error = null;
  //     })
  //     .addCase(login.fulfilled, (state, action) => {
  //       state.user = action.payload.user;
  //       state.status = "authenticated";
  //       state.token = action.payload.accessToken;
  //       state.error = null;
  //     })
  //     .addCase(login.rejected, (state, action) => {
  //       state.status = "failed";
  //       state?.error = action.payload;
  //     })
  //     .addCase(register.pending, (state) => {
  //       // state.status = "loading";
  //       state.error = null;
  //     })
  //     .addCase(register.fulfilled, (state, action) => {
  //       state.user = action.payload.user;
  //       state.status = "registered";
  //       state.error = null;
  //     })
  //     .addCase(fetchRefreshToken.fulfilled, (state, action) => {
  //       state.token = action.payload.accessToken;
  //       state.user = action.payload.user;
  //       state.status = "authenticated";
  //     })
  //     .addCase(fetchRefreshToken.rejected, (state) => {
  //       state.status = "unauthenticated";
  //     })
  //     .addCase(logoutData.fulfilled, (state) => {
  //       state.user = null;
  //       state.token = null;
  //       state.status = "unauthenticated";
  //       state.error = null;
  //     });
  // },
});

export const { logout } = authSlice.actions;
export default authSlice.reducer;
