import React,{Component} from "react";
import Result1 from "./Result1";
interface Stud{
    nm:string,
    dp:string,
    rolno:number,
    bio:number,
    chem:number,
    phy:number,
    flag:boolean
}
export default class Studentdata extends Component{
    state:Stud={
        nm:'',
        dp:'',
        rolno:0,
        bio:0,
        chem:0,
        phy:0,
        flag:false
    }
    valup=(e:React.ChangeEvent<HTMLInputElement>)=>{
        const {name,value}=e.target
        this.setState({
            [name]:[value]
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
              Enter Name:
              <input type="text" name="nm" onChange={this.valup} />
              <br></br>
              Enter Dept:
              <input type="text" name="dp" onChange={this.valup} />
              <br></br>
              Enter roll no:
              <input type="number" name="rolno" onChange={this.valup}/>
              <br></br>
              bio marks:
              <input type="number" name="bio" onChange={this.valup} />
              <br></br>
              chem marks:
              <input type="number" name="chem" onChange={this.valup}/>
              <br></br>
              phy marks:
              <input type="number" name="phy" onChange={this.valup} />
              <br></br>
              <button onClick={this.disp}>Show</button>
              <br></br>
              {
                 (this.state.flag)?<Result1 n={this.state.nm} d={this.state.dp} rol={this.state.rolno} b={this.state.bio} c={this.state.chem} p={this.state.phy}/>:null
              }
              
            </>
        )
    }
}