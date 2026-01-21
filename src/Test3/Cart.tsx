import React, { useContext } from "react";
import itemcontext from "./Create4";

const Cart = () => {
  const { cart } = useContext(itemcontext);

  if (cart.length === 0) {
    return <h3>Cart is Empty</h3>;
  }

  return (
    <>
      <h2>Cart</h2>
      <table border={1} cellPadding={10}>
        <thead>
          <tr>
            <th>ITEM NAME</th>
            <th>QUANTITY</th>
            <th>ORDER TOTAL PRICE</th>
          </tr>
        </thead>

        <tbody>
          {cart.map((item, index) => (
            <tr key={index}>
              <td>{item.name}</td>
              <td>{item.qty}</td>
              <td>{item.price * item.qty}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
};

export default Cart;
