import { createSlice } from "@reduxjs/toolkit";
import { useState } from "react";

const initialState = {
  user: null,
  token: localStorage.getItem("token") || null,
  isAuthenticated: !!localStorage.getItem("token"),
  isLoading: false,
  error: null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    // reducers object to define actions and state updates
    // set loading state during API calls(login, register,fetchUser)
    setLoading(state, action) {
      state.isLoading = action.payload;
      state.error = null;
    },
    // set user data upon successful authentication
    // else stores token in localStorage
    setUser: (state, action) => {
      state.user = action.payload.user;
      state.token = action.payload.token; // getting token from action payload
      state.isAuthenticated = true;
      state.isLoading = false;
      state.error = null;

      if (action.payload.token) {
        localStorage.setItem("token", action.payload.token); // store token in localStorage
      }
    },

    setError: (state, action) => {
      state.error = action.payload;
      state.isLoading = false; // since an error occurred, loading is not required
    },

    logout: (state, action) => {
      state.user = null;
      state.token = null;
      state.isAuthenticated = false;
      state.isLoading = false;
      state.error = null;
      localStorage.removeItem("token"); // remove token from localStorage on logout
    },

    updateFavourites: (state, action) => {
      if (state.user) {
        state.user.favourites = action.payload;
      }
    },

    clearError: (state) => {
      state.error = null;
    },
  },
});

export const {
  setLoading,
  setUser,
  setError,
  logout,
  clearError,
  updateFavourites,
} = authSlice.actions;

export default authSlice.reducer;
