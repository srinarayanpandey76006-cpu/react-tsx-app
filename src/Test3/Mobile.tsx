import React,{useState} from "react";
import Mobilecart from "./Mobilecart";
interface Test{
    id:number,
    name:string,
    price:number,
    qty:number
}
const Mobile=()=>{
    const[data,setData] =useState<Test[]> ([
  { id: 1, name: "Mobile", price: 15000, qty: 1 },
  { id: 2, name: "Laptop", price: 50000, qty: 1 },
  { id: 3, name: "Headphone", price: 2000, qty: 1 }
]);
const[load,setLoad]=useState<boolean>(false);

 const decreaseQty=(index:number)=>{
     setData(
        data.map((a)=>{
           return (a.id==index && a.qty>1)?{...a,qty:a.qty-1}:a
        })
     )
 }

 const increaseQty=(index:number)=>{
    setData(
        data.map((a)=>{
            return (a.id==index)?{...a,qty:a.qty+1}:a
        })
    )
 }
 const auth=()=>{
    setLoad(true);
 }

  return(
    <>
       {
         data.length>0?
         <table border={1}>
            <tr>
                <th>Sl.No.</th>
                <th>Product</th>
                <th>Price</th>
                <th>Quantity</th>     
                <th>action</th>
            </tr>
            {
              data.map((v,i)=>{
                return  <tr>
                    <td>{v.id}</td>
                    <td>{v.name}</td>
                    <td>{v.price}</td>
                    <td>
                        <button onClick={()=>{decreaseQty(v.id)}}>-</button>
                        {v.qty}
                        <button onClick={()=>{increaseQty(v.id)}}>+</button>
                    </td>
                    <td><button onClick={auth}>BUY NOW</button></td>
                 </tr>
              })
            }
         </table>:<h3>no items</h3>
         }
         {
            load?<Mobilecart result={data}/>:<h3>no props passing:</h3>
         }
    
    </>
  )

}




export default Mobile