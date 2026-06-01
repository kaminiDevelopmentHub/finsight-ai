import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface AccountState {
  selectedAccount: string | null;
}

const initialState: AccountState = {
  selectedAccount: null,
};

const accountSlice = createSlice({
  name: "account",
  initialState,
  reducers: {
    setAccount: (state, action: PayloadAction<string>) => {
      state.selectedAccount = action.payload;
    },
  },
});

export const { setAccount } = accountSlice.actions;

export default accountSlice.reducer;