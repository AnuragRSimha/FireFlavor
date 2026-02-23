import { configureStore } from "@reduxjs/toolkit"
import counterReducer from "./slices/counterSlice"
import authReducer from "./slices/auth"
import loginReducer from "./slices/credentialSlice"

export const store = configureStore({
    reducer: {
        counter: counterReducer,
        auth: authReducer,
        login: loginReducer,
    },
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
