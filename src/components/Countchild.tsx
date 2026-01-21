import React,{Component} from "react";

interface Props
{
    c:number,
    finc:()=>void,
    fdec:()=>void
}
export default class Countchild extends Component<Props>{
     constructor(props:Props){
        super(props)
     }
     render(){
        return(
            <>
              <h3>Counter using props example</h3>
              <h3>COUNT:{this.props.c}</h3>
              <button onClick={this.props.finc}>+</button>
              <br></br>
              <button onClick={this.props.fdec}>-</button>
            </>
        )
     }
}