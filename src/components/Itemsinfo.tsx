import React, { Component } from "react";

interface Item {
  itmnm: string;
  type: string;
  totalprice: number;
}

interface Test11 {
  itmnm: string;
  itmprc: number;
  qty: number;
  type: string;
  totalprice: number;
  arr: Item[];
}

export default class Itemsinfo extends Component{
  state: Test11 = {
    itmnm: "",
    itmprc: 0,
    qty: 1,
    type: "",
    totalprice: 0,
    arr: [],
  };

  valupd = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    this.setState({
      [name]:value
    });
  };

  additm = () => {
    const newItem: Item = {
      itmnm: this.state.itmnm,
      type: this.state.type,
      totalprice: this.state.itmprc * this.state.qty,
    };

    this.setState({
      arr: [...this.state.arr, newItem],
      itmnm: "",
      itmprc: 0,
      qty: 1,
      type: "",
    });
  };

  render() {
    return (
      <>
        <div>
          Enter itemname:
          <input
            type="text"
            name="itmnm"
            value={this.state.itmnm}
            onChange={this.valupd}
          />
          <br />
          Enter itemprice:
          <input
            type="number"
            name="itmprc"
            value={this.state.itmprc}
            onChange={this.valupd}
          />
          <br />
          Enter quantity:
          <select name="qty" value={this.state.qty} onChange={this.valupd}>
            <option value="1">1</option>
            <option value="2">2</option>
            <option value="3">3</option>
            <option value="4">4</option>
            <option value="5">5</option>
          </select>
          <br />
         <input
  type="radio"
  name="type"
  value="dress"
  checked={this.state.type === "dress"}
  onChange={this.valupd}
/>
dress
<input
  type="radio"
  name="type"
  value="kitchen"
  checked={this.state.type === "kitchen"}
  onChange={this.valupd}
/>
kitchen
<input
  type="radio"
  name="type"
  value="electronics"
  checked={this.state.type === "electronics"}
  onChange={this.valupd}
/>
electronics
<input
  type="radio"
  name="type"
  value="cosmetics"
  checked={this.state.type === "cosmetics"}
  onChange={this.valupd}
/>
cosmetics

          <br />
          <button onClick={this.additm}>Add</button>
          <br />
        </div>

        {this.state.arr.length > 0 ? (
  <table>
      <tr>
        <th>Name</th>
        <th>Type</th>
        <th>Total order cost</th>
      </tr>
      {this.state.arr.map((val, index) => {
        return (
          <tr key={index}>
            <td>{val.itmnm}</td>
            <td>{val.type}</td>
            <td>{val.totalprice}</td>
          </tr>
        );
      })}
  </table>
) : (
  "No items added yet"
)}

      </>
    );
  }
}
