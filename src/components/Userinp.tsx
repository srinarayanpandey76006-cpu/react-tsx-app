import React,{Component} from "react";
interface Test3{
    nm:string,
    dept:string,
    age:number
}
class Userinp extends Component{
   state:Test3={
    nm:'',dept:'',age:0
   }
   valueupd=(e:React.ChangeEvent<HTMLInputElement>)=>{
       const {name,value}=e.target;
       this.setState({
        [name]:[value]
       })
   }


   render(){
    return(
        <>
          Enter name:
          <input type="text" name="nm" onChange={this.valueupd} />
          <br></br>
          Enter dept:
          <input type="text" name="dept" onChange={this.valueupd} />
          <br></br>
          Enter age:
          <input type="number" name="age" onChange={this.valueupd} />
          <br></br>
          <ul>
            <li>Name:{this.state.nm}</li>
            <li>Dept:{this.state.dept}</li>
            <li>Age:{this.state.age}</li>
          </ul>
        </>
    )
       
   }
}
export default Userinp;