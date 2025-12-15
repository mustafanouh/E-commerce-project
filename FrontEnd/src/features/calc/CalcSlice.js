import { createSlice } from "@reduxjs/toolkit";


export const CalcSlice = createSlice({
    name: "calc",
    initialState: {
        value:323
    },
    reducers: {
        add: (state, action) => {

            const { firstNumber, secondNumber } = action.payload;
            console.log(firstNumber, secondNumber);
            state.value = Number(firstNumber) + Number(secondNumber);
        },
        sub: (state, action) => {

            const { firstNumber, secondNumber } = action.payload;
            console.log(firstNumber, secondNumber);
            state.value = Number(firstNumber) - Number(secondNumber);
        },
        mult: (state, action) => {

            const { firstNumber, secondNumber } = action.payload;
            console.log(firstNumber, secondNumber);
            state.value = Number(firstNumber) * Number(secondNumber);
        },
        div: (state, action) => {

            const { firstNumber, secondNumber } = action.payload;
            console.log(firstNumber, secondNumber);
            state.value = Number(firstNumber) / Number(secondNumber);
        }

    }
});
export const { add, sub, mult, div } = CalcSlice.actions;
export default CalcSlice.reducer;
