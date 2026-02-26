import { configureStore } from "@reduxjs/toolkit"
import counterReducer from "./slices/counterSlice"
import authReducer from "./slices/auth"
import credentialsReducer from "./slices/credentialSlice"
import authTokenReducer from "./slices/authToken"
import homeReducer from "./slices/home"

export const store = configureStore({
  reducer: {
    counter: counterReducer,
    auth: authReducer,
    credentials: credentialsReducer,
    authToken: authTokenReducer,
    home: homeReducer,
  },
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
