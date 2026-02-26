import { createSlice } from "@reduxjs/toolkit"
import type { UserDto } from "../../types/UserDto"

const initialState: UserDto = {
  firstName: "",
  lastName: "",
  email: "",
}

export const loginSlice = createSlice({
  name: "loginCredentials",
  initialState,
  reducers: {
    setUserCredentials: (state, action: { payload: UserDto }) => {
      state.firstName = action.payload.firstName
      state.lastName = action.payload.lastName
      state.email = action.payload.email
    },
  },
})

export const { setUserCredentials } = loginSlice.actions
export default loginSlice.reducer
