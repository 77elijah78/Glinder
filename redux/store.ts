import { configureStore } from "@reduxjs/toolkit";
import dimmerReducer from "./slices.ts/dimmerSlice";


export const store = configureStore({
    reducer: {
        dimmers: dimmerReducer,
    },
});

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch