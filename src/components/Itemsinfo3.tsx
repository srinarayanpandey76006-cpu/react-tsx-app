import React,{Component} from "react";
import Cartinfo from "./Cartinfo";
interface Test10
{
    itmnm:string,
    prc:number,
    
    itmlist:{
        itmnm:string,
    prc:number,
    qty:number
    }[],
    flag:boolean
}
export default class Itemsinfo3 extends Component{
    state:Test10={
        itmnm:'',
        prc:0,
        itmlist:[],
        flag:false
    }
    valupd=(e:React.ChangeEvent<HTMLInputElement>)=>{
        const {name,value}=e.target
        this.setState({
            [name]:[value]
        })
    }
    listitm=()=>{
        const r={
            itmnm:this.state.itmnm,
            prc:this.state.prc,
            qty:1
        }
        this.setState({
           itmlist:[...this.state.itmlist,r],itmnm:'',prc:0
        })
    }
      updateQty = (index: number, qty: number) => {
    const updated = [...this.state.itmlist];
    updated[index].qty = qty;
    this.setState({ itmlist: updated });
  };
    addcart=()=>{
        this.setState({
            flag:true
        })
    }

    render(){
        return(
            <>
               Enter Itemname:
               <input type="text" name="itmnm" onChange={this.valupd} value={this.state.itmnm}/>
               <br></br>
               Enter Price:
               <input type="number" name="prc" onChange={this.valupd} value={this.state.prc}/>
               <br></br>
               <button onClick={this.listitm}>List</button>
               <br></br>
               {
                  this.state.itmlist.length>0?
                  <ol>
                    <li>Itemname-----Itemprice-----Qty</li>
                    
                    {
                        this.state.itmlist.map((v,i)=>{
                            return(
                                
                            <li key={i}>{v.itmnm} ----- {v.prc}-----
                            <select name="qty"  onChange={(e) =>
                      this.updateQty(i, Number(e.target.value))
                    }>
                                <option value="1">1</option>
                                <option value="2">2</option>
                                <option value="3">3</option>
                                <option value="4">4</option>
                                <option value="5">5</option>
                            </select>
                            </li>
                              )  
                         })
                    }
                    </ol>:<h3>no items added...</h3>

                           
               }
               <button onClick={this.addcart}>Addcart</button>
                            <br></br>
                            {
                                this.state.flag?<Cartinfo data={this.state.itmlist}/>:
                                <h3>prices yet to be displayed...</h3>
                            }
            </>
        )
    }
}