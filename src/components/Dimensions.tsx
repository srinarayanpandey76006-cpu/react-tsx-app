import React,{Component} from "react";
import Result from "./Result";
interface Test5{
    len:number,
    bred:number,
    hgt:number
}
export default class Dimensions extends Component{
    state:Test5={
        len:25,
        bred:10,
        hgt:15
    }
    render(){
        return(
            <>
             <h3>Props passing concept</h3>
             <Result l={this.state.len} b={this.state.bred}
             h={this.state.hgt}/>
            </>
        )
    }
}