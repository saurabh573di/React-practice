import { createSlice } from "@reduxjs/toolkit";

const CounterSlice = createSlice(
    {
        name:"counter",
        initialState:{count:1},
        reducers:{
            increment:(state,action)=>{
               return { count: state.count + 1 };
            },
            decrement:(state,action)=>{

                return { count: state.count - 1 };
            },

        }

    
    
    }
)
export const {increment,decrement} =  CounterSlice.actions;
export default CounterSlice.reducer