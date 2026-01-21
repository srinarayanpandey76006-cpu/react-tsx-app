import React,{Component} from "react";
import Deptlist from "./Deptlist";

interface Test7{
    nm:string,
    dp:string,
    info:{nm:string,dp:string}[]
}
export default class Nameinfo extends Component{
    state:Test7={
        nm:'',
        dp:'',
        info:[]
    }
    valupd=(e:React.ChangeEvent<HTMLInputElement>)=>{
        const {name,value}=e.target
        this.setState({
            [name]:[value]
        })
    }
    addinfo=()=>{
        const v={nm:this.state.nm,dp:this.state.dp}
        this.setState({
            info:[...this.state.info,v],nm:'',dp:''
        })
    }
    render(){
        return(
            <>
             Enter name:
             <input type="text" name="nm" onChange={this.valupd} value={this.state.nm} />
             <br></br>
             Enter dept:
             <input type="text" name="dp" onChange={this.valupd}  value={this.state.dp}/>
             <br></br>
             <button onClick={this.addinfo}>ADD</button>
             <br></br>
             {
                (this.state.info.length>0)?
                <Deptlist data={this.state.info}/>:<h3>No names added</h3>
             }
            
            </>
        )
    }
}