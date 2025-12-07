import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface User {
  id: string;
  name: string;
  email: string;
  isAdmin: boolean;
  isLoggedIn: boolean;
}

const initialState: User = {
  id: "",
  name: "",
  email: "",
  isAdmin: false,
  isLoggedIn: false,
};

const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    setUser(state, action: PayloadAction<Omit<User, "isLoggedIn">>) {
      return { ...action.payload, isLoggedIn: true };
    },
    clearUser() {
      return initialState;
    },
  },
});

export const { setUser, clearUser } = userSlice.actions;
export default userSlice.reducer;
