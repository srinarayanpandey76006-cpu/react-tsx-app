import React,{Component} from "react";
import Bill from "./Bill";
interface Test2{
    nm:string,
    qty:number,
    price:number,
    flag:boolean
}
export default class Items1 extends Component{
    state:Test2={
        nm:'',
        qty:0,
        price:0,
        flag:false
    }
   valup=(e:React.ChangeEvent<HTMLInputElement>)=>{
       const {name,value}=e.target;
       this.setState({
         [name]:[value]
       })
   }
   disp=()=>{
      this.setState({
        flag:true
      })
   }

    render(){
        return(
            <>
              Enter Name:
              <input type="text" name="nm" onChange={this.valup} />
              <br></br>
              Enter Qty:
              <input type="number" name="qty" onChange={this.valup} />
              <br></br>
              Enter Price:
              <input type="number" name="price" onChange={this.valup}  />
              <br></br>
              <button onClick={this.disp}>Invoice</button>
              <br></br>
              {
                (this.state.flag)?<Bill n={this.state.nm} q={this.state.qty} p={this.state.price}/>:null
              }
            
            </>
        )
    }
}