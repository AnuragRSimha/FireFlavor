import { configureStore } from "@reduxjs/toolkit"
import counterReducer from "./slices/counterSlice"
import authReducer from "./slices/auth"
import loginReducer from "./slices/credentialSlice"
import authTokenReducer from "./slices/authToken"

export const store = configureStore({
  reducer: {
    counter: counterReducer,
    auth: authReducer,
    login: loginReducer,
    authToken: authTokenReducer,
  },
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
