import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export type CartItem = {
  id: string;
  title: string;
  price: number;
  image?: string;
  qty: number;
};

type CartState = { items: Record<string, CartItem> };

const initialState: CartState = { items: {} };

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart: (state, action: PayloadAction<CartItem>) => {
      const item = state.items[action.payload.id];
      if (item) item.qty += action.payload.qty;
      else state.items[action.payload.id] = action.payload;
    },
    removeFromCart: (state, action: PayloadAction<string>) => {
      delete state.items[action.payload];
    },
    setQty: (state, action: PayloadAction<{ id: string; qty: number }>) => {
      const item = state.items[action.payload.id];
      if (item) item.qty = action.payload.qty;
    },
    clearCart: (state) => {
      state.items = {};
    },
  },
});

export const { addToCart, removeFromCart, setQty, clearCart } =
  cartSlice.actions;
export default cartSlice.reducer;
