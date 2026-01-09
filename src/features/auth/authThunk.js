import { createAsyncThunk } from "@reduxjs/toolkit";
import { saveUser, getUser } from "../../utils/localstorage";
 
// Register
export const registerUser = createAsyncThunk(
  "auth/registerUser",
  async (userData) => {
    saveUser(userData);
    return userData;
  }
);
 
// Login
export const loginUser = createAsyncThunk(
  "auth/loginUser",
  async (loginData, { rejectWithValue }) => {
    const savedUser = getUser();
 
    if (
      savedUser &&
      savedUser.email === loginData.email &&
      savedUser.password === loginData.password
    ) {
      return savedUser;
    } else {
      return rejectWithValue("Invalid email or password");
    }
  }
);