import { createSlice } from "@reduxjs/toolkit"

interface LoginCredentialState {
  value: { email: string; password: string }
}

const initialState: LoginCredentialState = {
  value: { email: "", password: "" },
}

export const loginSlice = createSlice({
  name: "loginCredentials",
  initialState,
  reducers: {
    setLoginCredentials: (state, action: { payload: LoginCredentialState }) => {
      state.value = action.payload.value
    },
  },
})

export const { setLoginCredentials } = loginSlice.actions
export default loginSlice.reducer
