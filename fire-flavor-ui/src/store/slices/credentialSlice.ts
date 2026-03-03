import { createSlice } from "@reduxjs/toolkit"
import type { UserDto } from "../../types/UserDto"

const initialState: UserDto = {
  firstName: "",
  lastName: "",
  email: "",
  allergies: "",
  favoriteFoods: ""
}

export const credentialsSlice = createSlice({
  name: "credentials",
  initialState,
  reducers: {
    setUserCredentials: (state, action: { payload: UserDto }) => {
      state.firstName = action.payload.firstName
      state.lastName = action.payload.lastName
      state.email = action.payload.email
      state.allergies = action.payload.allergies
      state.favoriteFoods = action.payload.favoriteFoods
    },
    clearUserCredentials: (state) => {
      state = initialState
    },
  },
})

export const { setUserCredentials, clearUserCredentials } =
  credentialsSlice.actions
export default credentialsSlice.reducer
