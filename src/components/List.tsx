import React,{Component} from "react";
interface Test6 
{
    nm:string,
    dp:string,
    info:{nm:string,dp:string}[]
}
export default class List extends Component{
    state:Test6={
        nm:'',
        dp:'',
        info:[]
    };
    valchng=(e:React.ChangeEvent<HTMLInputElement>)=>{
        const {name,value}=e.target
        this.setState({
            [name]:[value]
        })
    }
    addinfo=()=>{
        const data={nm:this.state.nm,dp:this.state.dp}
        this.setState({
            info:[...this.state.info,data],nm:'',dp:''
        })
    }


    render(){
        return(
            <>
            Enter Name:
            <input type="text" name="nm" onChange={this.valchng} value={this.state.nm} />
            <br></br>
            Enter Dept:
            <input type="text" name="dp" onChange={this.valchng} value={this.state.dp} />
            <br></br>
            <button onClick={this.addinfo}>Add</button>
            <br></br>
            {
                (this.state.info.length>0)?<ol>
                {
                    this.state.info.map((val)=>{
                      return <li>Name:{val.nm}
                      Dept:{val.dp}</li>
                    })  } </ol>:<h3>no names listed</h3>
               
            }
            
            </>
        )
    }
}