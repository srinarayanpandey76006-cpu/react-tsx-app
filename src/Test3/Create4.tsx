import React from "react";

export interface CartItem {
  id: number;
  name: string;
  price: number;
  qty: number;
}

interface ItemContextType {
  cart: CartItem[];
  addToCart: (item: CartItem) => void;
}

const itemcontext = React.createContext<ItemContextType>({
  cart: [],
  addToCart: () => {},
});

export default itemcontext;
