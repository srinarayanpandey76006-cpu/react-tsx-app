import React, { useState } from "react";
import itemcontext from "./Create4";
import type { CartItem } from "./Create4";
import Cart from "./Cart";


interface Item {
  id: number;
  name: string;
  price: number;
  qty: number;
}

const Items16 = () => {
  const [items, setItems] = useState<Item[]>([
    { id: 1, name: "TSHIRT", price: 1000, qty: 1 },
    { id: 2, name: "JEANS", price: 500, qty: 1 },
  ]);

  const [cart, setCart] = useState<CartItem[]>([]);

  const increaseQty = (id: number) => {
    setItems(prev =>
      prev.map(item =>
        item.id === id ? { ...item, qty: item.qty + 1 } : item
      )
    );
  };

  const decreaseQty = (id: number) => {
    setItems(prev =>
      prev.map(item =>
        item.id === id && item.qty > 1
          ? { ...item, qty: item.qty - 1 }
          : item
      )
    );
  };

  const addToCart = (item: CartItem) => {
    setCart(prev => [...prev, item]);
  };

  return (
    <itemcontext.Provider value={{ cart, addToCart }}>
      <table border={1} cellPadding={10}>
        <thead>
          <tr>
            <th>SL NO.</th>
            <th>ITEM NAME</th>
            <th>ITEM PRICE</th>
            <th>QUANTITY</th>
            <th>ACTION</th>
          </tr>
        </thead>

        <tbody>
          {items.map((item, index) => (
            <tr key={item.id}>
              <td>{index + 1}</td>
              <td>{item.name}</td>
              <td>{item.price}</td>
              <td>
                <button onClick={() => decreaseQty(item.id)}>-</button>
                {item.qty}
                <button onClick={() => increaseQty(item.id)}>+</button>
              </td>
              <td>
                <button onClick={() => addToCart(item)}>BUY NOW</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <br />
      <Cart />
    </itemcontext.Provider>
  );
};

export default Items16;
