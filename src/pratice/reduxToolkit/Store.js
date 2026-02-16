import { configureStore } from "@reduxjs/toolkit";
import  counterReducer from "./features/CounterSlice"


const newStore = configureStore({

     reducer: {
    myCounter: counterReducer, // key defines state.counter
  },


})

export default newStore