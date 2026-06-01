import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  totalBalance: 1240000,
  netWorth: 1850000,
  monthlyIncome: 210000,
  monthlyExpense: 125000,
};

const dashboardSlice = createSlice({
  name: "dashboard",
  initialState,
  reducers: {},
});

export default dashboardSlice.reducer;