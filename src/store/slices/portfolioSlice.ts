import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  totalValue: 280000,
  stocks: [
    {
      name: "Infosys",
      value: 50000,
    },
    {
      name: "TCS",
      value: 40000,
    },
  ],
};

const portfolioSlice = createSlice({
  name: "portfolio",
  initialState,
  reducers: {},
});

export default portfolioSlice.reducer;