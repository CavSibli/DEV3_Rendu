import { createAsyncThunk, createSlice, type PayloadAction } from "@reduxjs/toolkit";
import axios from "axios";

axios.defaults.withCredentials = true;

export interface AuthUser {
  id: string;
  email: string;
  name: string;
  role: string;
}

export interface AuthState {
  user: AuthUser | null;
  isAuthenticated: boolean;
  status: "idle" | "loading" | "succeeded" | "failed";
  error: string | null;
  /** true une fois que le premier appel à /auth/me a répondu (évite redirection au refresh) */
  sessionChecked: boolean;
}

const initialState: AuthState = {
  user: null,
  isAuthenticated: false,
  status: "idle",
  error: null,
  sessionChecked: false,
};

interface LoginPayload {
  email: string;
  password: string;
}

interface RegisterPayload {
  email: string;
  name: string;
  password: string;
}

export const loginThunk = createAsyncThunk<AuthUser, LoginPayload, { rejectValue: string }>(
  "auth/login",
  async (payload, { rejectWithValue }) => {
    try {
      const response = await axios.post("/api/auth/login", payload);
      return response.data.data.user as AuthUser;
    } catch (error: any) {
      const message =
        error?.response?.data?.error?.message ?? "Erreur lors de la connexion, réessayez.";
      return rejectWithValue(message);
    }
  },
);

export const registerThunk = createAsyncThunk<AuthUser, RegisterPayload, { rejectValue: string }>(
  "auth/register",
  async (payload, { rejectWithValue }) => {
    try {
      const response = await axios.post("/api/auth/register", payload);
      return response.data.data.user as AuthUser;
    } catch (error: any) {
      const message =
        error?.response?.data?.error?.message ?? "Erreur lors de l'inscription, réessayez.";
      return rejectWithValue(message);
    }
  },
);

export const fetchCurrentUserThunk = createAsyncThunk<
  AuthUser,
  void,
  { rejectValue: string }
>("auth/me", async (_payload, { rejectWithValue }) => {
  try {
    const response = await axios.get("/api/auth/me");
    return response.data.data as AuthUser;
  } catch (error: any) {
    const message = error?.response?.data?.error?.message ?? "Non authentifié";
    return rejectWithValue(message);
  }
});

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    logoutSuccess(state) {
      state.user = null;
      state.isAuthenticated = false;
      state.error = null;
      state.status = "idle";
      state.sessionChecked = true;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginThunk.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(loginThunk.fulfilled, (state, action: PayloadAction<AuthUser>) => {
        state.status = "succeeded";
        state.user = action.payload;
        state.isAuthenticated = true;
        state.sessionChecked = true;
      })
      .addCase(loginThunk.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload ?? "Erreur de connexion";
      })
      .addCase(registerThunk.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(registerThunk.fulfilled, (state, action: PayloadAction<AuthUser>) => {
        state.status = "succeeded";
        state.user = action.payload;
        state.isAuthenticated = true;
        state.sessionChecked = true;
      })
      .addCase(registerThunk.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload ?? "Erreur d'inscription";
      })
      .addCase(fetchCurrentUserThunk.fulfilled, (state, action: PayloadAction<AuthUser>) => {
        state.user = action.payload;
        state.isAuthenticated = true;
        state.sessionChecked = true;
      })
      .addCase(fetchCurrentUserThunk.rejected, (state) => {
        state.sessionChecked = true;
      });
  },
});

export const { logoutSuccess } = authSlice.actions;
export const authReducer = authSlice.reducer;

