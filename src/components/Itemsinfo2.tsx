import React,{Component} from "react";
interface Test12{
    itmnm:string,
    itmprc:number,
    qty:number,
    type:string,
    info:{itmnm:string,itmprc:number,qty:number,type:string}[]
}
export default class Itemsinfo2 extends Component{
      state:Test12={
        itmnm:'',
        itmprc:0,
        qty:0,
        type:'',
        info:[]
      }

      valchng=(e:React.ChangeEvent<HTMLInputElement|HTMLSelectElement>)=>{
          const {name,value}=e.target
          this.setState({
            [name]:[value]
          })

      }

      additm=()=>{
          const data={itmnm:this.state.itmnm,itmprc:this.state.itmprc,qty:this.state.qty,type:this.state.type}
          this.setState({
             info:[...this.state.info,data],itmnm:'',itmprc:0,qty:0,type:''
         })
      }

      render(){
        return(
            <>
              Enter Itemname:
              <input type="text" name="itmnm" onChange={this.valchng} value={this.state.itmnm} />
              <br></br>
              Enter Item Price:
              <input type="number" name="itmprc" onChange={this.valchng} value={this.state.itmprc} />
              <br></br>
              Enter Quantity:
              <select name="qty" onChange={this.valchng} value={this.state.qty}>
                <option value="1">1</option>
                <option value="2">2</option>
                <option value="3">3</option>
                <option value="4">4</option>
                <option value="5">5</option>
              </select>
              <br></br>
              Enter Type:
              <input type="radio" name="type" onChange={this.valchng} value="electronics" checked={this.state.type=='electronics'} />electronics
              <input type="radio" name="type" onChange={this.valchng} value="cosmetics" checked={this.state.type=='cosmetics'} />cosmetics
              <input type="radio" name="type" onChange={this.valchng} value="dress" checked={this.state.type=='dress'}/>dress
              <input type="radio" name="type" onChange={this.valchng} value="kitchen" checked={this.state.type=='kitchen'}/>kitchen

              <br></br>
              <button onClick={this.additm}>Add</button>
              <br></br>
              {
                (this.state.info.length>0)?
                  <table>
                     <tr>
                        <th>Itemname</th>
                        <th>Itemprice</th>
                        <th>Qty</th>
                        <th>Type</th>
                     </tr>
                     {this.state.info.map((val)=>{
                        return(
                          <tr>
                            <td>{val.itmnm}</td>
                            <td>{val.itmprc}</td>
                            <td>{val.qty}</td>
                            <td>{val.type}</td>
                          </tr>)
                     })}
                  </table>:<h3>no items added yet..</h3>
              }
            
            </>
        )
      }
}