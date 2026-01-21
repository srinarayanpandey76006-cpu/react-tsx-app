import React,{Component} from "react";
interface Exam1{
    itnm:string,
    itpr:number,
    qty:number,
    cat:string,
    info:string
}

class Items extends Component{
    state:Exam1={
        itnm:'',
        itpr:0,
        qty:0,
        cat:'',
        info:''
    }
    valupd=(e:React.ChangeEvent<HTMLInputElement|HTMLSelectElement>)=>{
        const {name,value}=e.target;
        this.setState({
            [name]:[value]
        })
    }
    disp=()=>{
        const msg=`ITEMNAME:${this.state.itnm}
        ITEMPRICE:${this.state.itpr}`;
        this.setState({
            info:msg
        });
    }

    render(){
        return(
        <>
          Enter Itemname:
          <input type="text" name="itnm" onChange={this.valupd}/>
          <br></br>
          Enter Itemprice:
          <input type="number" name="itpr" onChange={this.valupd} />
          <br></br>
          Select Quantity:
          <select name="qty" onChange={this.valupd}>
             <option value="">Select qty</option>
             <option value="1">1</option>
             <option value="2">2</option>
             <option value="3">3</option>
             <option value="4">4</option>
             <option value="5">5</option>
          </select>
          <br></br>
          Choose Category:
          <input type="radio" name="cat" onChange={this.valupd} value="household" />household
          <input type="radio" name="cat" onChange={this.valupd} value="electronic"/>electronic
          <input type="radio" name="cat" onChange={this.valupd} value="dress"/>dress
          <br></br>
          <button onClick={this.disp}>Show</button>
          <br></br>
          <h3>{this.state.info}</h3>
        
        </>
        )
    }

}








export default Items;