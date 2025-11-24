import { configureStore } from "@reduxjs/toolkit";
import counterReducer from "/src/features/counter/counterslice.js";

const store = configureStore({ reducer: { counter: counterReducer } });
  
  console.log(typeof store);
  
export default store