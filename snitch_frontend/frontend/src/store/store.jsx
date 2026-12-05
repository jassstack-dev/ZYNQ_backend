import { configureStore } from "@reduxjs/toolkit";
import authReducer from '../admin/feature/auth/state/authSlice'

export const store = configureStore({
    reducer:{
        auth: authReducer
    }
})
