import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface CartItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
  image?: string;
}

interface CartState {
  items: CartItem[];
}

const initialState: CartState = {
  items: [],
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart: (state, action: PayloadAction<CartItem>) => {
      const existingItem: CartItem | undefined = state.items.find(
        (item: CartItem) => item.id === action.payload.id
      );
      if (existingItem) {
        existingItem.quantity += action.payload.quantity;
      } else {
        state.items.push(action.payload);
      }
    },

    removeFromCart: (state, action: PayloadAction<number>) => {
      state.items = state.items.filter(
        (item: CartItem) => item.id !== action.payload
      );
    },
    increaseQuantity: (state, action: PayloadAction<number>) => {
      const item: CartItem | undefined = state.items.find(
        (item: CartItem) => item.id === action.payload
      );
      if (item) item.quantity += 1;
    },
    decreaseQuantity: (state, action: PayloadAction<number>) => {
      const item: CartItem | undefined = state.items.find(
        (item: CartItem) => item.id === action.payload
      );
      if (item && item.quantity >= 1) item.quantity -= 1;
      if (item && item.quantity === 0) {
        state.items = state.items.filter(
          (item: CartItem) => item.id !== action.payload
        );
      }
    },
    clearCart: (state) => {
      state.items = [];
    },
  },
});

export const {
  addToCart,
  removeFromCart,
  increaseQuantity,
  decreaseQuantity,
  clearCart,
} = cartSlice.actions;

export default cartSlice.reducer;
