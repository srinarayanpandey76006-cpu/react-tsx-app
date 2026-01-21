import React, { Component } from "react";

interface Props {
  data: {
    itmnm: string;
    prc: number;
    qty: number;
  }[];
}

export default class Cartinfo extends Component<Props> {
  render() {
    return (
      <>
        <h2>Cart Information</h2>

        <ol>
          {this.props.data.map((v, i) => {
           return <li key={i}>
              Name: {v.itmnm} ---- Total Order Price: {v.prc * v.qty}
            </li>
  })} 
        </ol>
      </>
    );
  }
}
