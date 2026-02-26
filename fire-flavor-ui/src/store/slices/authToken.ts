import { createSlice } from "@reduxjs/toolkit"

interface tokenState {
  token: string
}

const initialState: tokenState = {
  token: sessionStorage.getItem("cookie") ?? "",
}

export const authTokenSlice = createSlice({
  name: "authToken",
  initialState,
  reducers: {
    setToken: (state, action: { payload: string }) => {
      state.token = action.payload
      sessionStorage.setItem("cookie", action.payload)
    },
    removeToken: (state) => {
      state.token = ""
      sessionStorage.removeItem("cookie")
    },
  },
})

export const { setToken, removeToken } = authTokenSlice.actions
export default authTokenSlice.reducer
