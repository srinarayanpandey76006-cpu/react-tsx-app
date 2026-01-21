import React,{Component} from "react";
interface Para{
    prin:number,
    rt:number,
    time:number,
    msg:string
}
class SimpleInterest extends Component{
    state:Para={
        prin:0,rt:0,time:0,msg:""
    }
    valueChng=(e:React.ChangeEvent<HTMLInputElement>)=>{
        const {name,value}=e.target;
        this.setState({
            [name]:[value]
        })
    }
   calSi = () => {
    const si = (this.state.prin * this.state.rt * this.state.time) / 100;
    const amount =Number(si ) + Number(this.state.prin);
    const r = `SI: ${si} Amount: ${amount}`;
    this.setState({ msg: r });
}


    render(){
        return(
            <>
             Enter Principal:
             <input type="number" name="prin" onChange={this.valueChng}/>
             <br></br>
             Enter Rate:
             <input type="number" name="rt" onChange={this.valueChng}/>
            <br></br>
            Enter Time:
            <input type="number" name="time" onChange={this.valueChng} />
            <br></br>
            <button onClick={this.calSi}>Calc</button>
            <br></br>
           <h3>{this.state.msg}</h3>
            </>
        )
    }

}





export default SimpleInterest;