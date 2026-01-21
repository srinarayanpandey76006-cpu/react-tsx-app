import React,{Component} from "react";
interface Props{
    l:number,
    b:number,
    h:number
}
export default class Result extends Component<Props>{
    constructor(props:Props){
        super(props)
    }
    render(){
        return(
            <>
             <h3>Area:{this.props.l*this.props.b}</h3>
             <h3>Volume:{this.props.l*this.props.b*this.props.h}</h3>
            </>
        )
    }
}