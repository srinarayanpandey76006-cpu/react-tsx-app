import React,{Component} from "react";
interface Props{
    n:string,
    q:number,
    p:number
}
export default class Bill extends Component<Props>{
    constructor(props:Props){
        super(props)
    }
    render(){
        return(
            <>
              <ol>
                <li>Name:{this.props.n}</li>
                <li>Total Order Price:{this.props.q*this.props.p}</li>
              </ol>
            </>
        )
    }
}