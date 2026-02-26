import { createSlice } from "@reduxjs/toolkit"
import type { UserDto } from "../../types/UserDto"

const initialState: UserDto = {
  firstName: "",
  lastName: "",
  email: "",
}

export const credentialsSlice = createSlice({
  name: "credentials",
  initialState,
  reducers: {
    setUserCredentials: (state, action: { payload: UserDto }) => {
      state.firstName = action.payload.firstName
      state.lastName = action.payload.lastName
      state.email = action.payload.email
    },
    clearUserCredentials: (state) => {
      state.firstName = ""
      state.lastName = ""
      state.email = ""
    },
  },
})

export const { setUserCredentials, clearUserCredentials } =
  credentialsSlice.actions
export default credentialsSlice.reducer
