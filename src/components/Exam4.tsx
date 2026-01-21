import React,{Component} from "react";
interface Test1{
    len:number,
    bred:number,
    hgt:number,
    msg:string
}


class Exam4 extends Component{
    state:Test1={
        len:10,
        bred:15,
        hgt:5,
        msg:""
    }

    show=()=>{
        const r=`Area: ${this.state.len*this.state.bred}
        volume:${this.state.len*this.state.bred*this.state.hgt}
        `
        this.setState({ 
            msg:r
           });
        }
    render(){
        return(
            <>
              <ul>
                <li>Length:{this.state.len}</li>
                <li>Breadth:{this.state.bred}</li>
                <li>height:{this.state.hgt}</li>
            </ul>
                <br></br>
                <button onClick={this.show}>Result</button>
                <br></br>
                <h3>{this.state.msg}</h3>
                
              
            </>
        )
    }

}





export default Exam4;