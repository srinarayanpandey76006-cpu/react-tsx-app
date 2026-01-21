import React,{Component} from "react";
import Profile from "./Profile";
interface Test6
{
    nm:string,
    em:string,
    loc:string,
    flag:boolean
}
export default class Userinfo extends Component{
    state:Test6={
        nm:'',
        em:'',
        loc:'',
        flag:false
    }
    valupd=(e:React.ChangeEvent<HTMLInputElement>)=>{
        this.setState({
            [e.target.name]:[e.target.value]
        })
    }
    disp=()=>{
        this.setState({
            flag:true
        })
    }
    render(){
        return(
            <>
             Enter name:
             <input type="text" name="nm" onChange={this.valupd} />
             <br></br>
             Enter Email:
             <input type="text" name="em" onChange={this.valupd}/>
             <br></br>
             Enter Location:
             <input type="text" name="loc" onChange={this.valupd} />
             <br></br>
             <button onClick={this.disp}>Show</button>
             <br></br>
             {
                (this.state.flag)?<Profile n={this.state.nm} e={this.state.em} l={this.state.loc}/>:null
             }
            </>
        )
    }
}