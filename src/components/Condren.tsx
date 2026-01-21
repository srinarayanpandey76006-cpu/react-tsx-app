import React,{Component} from "react";
interface Exam3{
    nm:string,
    dp:string,
    msg:string,
    load:boolean
}
class Condren extends Component{
    state:Exam3={
        nm:'',dp:'',msg:'',load:false
    }
    handleChange=(e:React.ChangeEvent<HTMLInputElement>)=>{
        const{name,value}=e.target;
        this.setState({
            [name]:[value]
        })
}
  chkVal=()=>{
    const r=`name:${this.state.nm} dept:${this.state.dp}`;
    this.setState({
        msg:r,load:!this.state.load
    })
  }
    render(){
        return(
            <>
              Enter Name:
              <input type="text" name="nm" onChange={this.handleChange} />
              <br></br>
              Enter dept:
              <input type="text" name="dp" onChange={this.handleChange} />
              <br></br>
              <input type="button" value={(this.state.load)?'HIDE':'SHOW'} onClick={this.chkVal}/>
              <br></br>
              {
                (this.state.load)?<h3>{this.state.msg}</h3>:null
              }
            </>
        )
    }
}


export default Condren