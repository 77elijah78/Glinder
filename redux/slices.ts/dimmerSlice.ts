import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface DimmersState {
    values: Record<string, number>;
}


const initialState: DimmersState = {
  values: {}
}

const dimmerSlice = createSlice({
    name: "dimmers",
    initialState,
    reducers: {
        setDimmerValue: (state, action: PayloadAction<{ id: string; value: number }>) => {
            const { id, value } = action.payload;
            state.values[id] = value;
        },
    },
});

export const { setDimmerValue } = dimmerSlice.actions;
export default dimmerSlice.reducer;