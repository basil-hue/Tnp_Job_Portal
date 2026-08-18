import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

export interface UserProfile {
  id?: string;
  avatarUrl?: string;
  headline?: string;
  phone?: string;
  bio?: string;
  degree?: string;
  batch?: string;
  skills?: string[];
  resumeUrl?: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'USER' | 'CANDIDATE' | 'ADMIN';
  profile?: UserProfile | null;
}

interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
}

const initialState: AuthState = {
  user: JSON.parse(localStorage.getItem('user') || 'null'),
  token: localStorage.getItem('token'),
  isAuthenticated: !!localStorage.getItem('token'),
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    loginSuccess: (state, action: PayloadAction<{ user: User; token: string }>) => {
      state.user = action.payload.user;
      state.token = action.payload.token;
      state.isAuthenticated = true;
      localStorage.setItem('token', action.payload.token);
      localStorage.setItem('user', JSON.stringify(action.payload.user));
    },
    updateUserProfile: (state, action: PayloadAction<Partial<User>>) => {
      if (state.user) {
        state.user = {
          ...state.user,
          ...action.payload,
          profile: {
            ...(state.user.profile || {}),
            ...(action.payload.profile || {})
          }
        };
        localStorage.setItem('user', JSON.stringify(state.user));
      }
    },
    logout: (state) => {
      state.user = null;
      state.token = null;
      state.isAuthenticated = false;
      localStorage.removeItem('token');
      localStorage.removeItem('user');
    },
  },
});

export const { loginSuccess, updateUserProfile, logout } = authSlice.actions;
export default authSlice.reducer;
