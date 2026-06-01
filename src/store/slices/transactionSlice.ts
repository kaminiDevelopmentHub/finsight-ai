import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  transactions: [
    {
      id: 1,
      description: "Netflix",
      amount: 499,
    },
    {
      id: 2,
      description: "Swiggy",
      amount: 890,
    },
  ],
};

const transactionSlice = createSlice({
  name: "transactions",
  initialState,
  reducers: {},
});

export default transactionSlice.reducer;