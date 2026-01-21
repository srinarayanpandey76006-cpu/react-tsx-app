import React,{Component} from "react";
import Countchild from "./Countchild";
export default class Countparent extends Component{
    state:{count:number}={count:0};
    incr=()=>{
        this.setState({
            count:this.state.count+1
        });
    }
    decr=()=>{
        this.setState({
            count:this.state.count-1
        });
    }
    render(){
        return(
            <>
              <Countchild c={this.state.count} finc={this.incr} fdec={this.decr}/>
            </>
        )
    }
}