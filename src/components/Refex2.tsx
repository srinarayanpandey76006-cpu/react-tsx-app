import React,{Component} from "react";

interface Matchstate{
    runs:number,
    balls:number
}
export default class Refex2 extends Component{
    state:Matchstate={
        runs:0,
        balls:0
    }
    ref1=React.createRef<HTMLSelectElement>();
    disp=()=>{
        const r=this.ref1.current?.value;
        if(r=="wd"||r=="nb"){
              this.setState({
                  runs:Number(this.state.runs)+Number(1)
              })
            // runs=runs+1
        }
        else{
              this.setState({
                  runs:Number(this.state.runs)+Number(r),
                  balls:Number(this.state.balls)+Number(1)
              })
            // runs:runs+this.ref1.current?.value;
            // balls:balls+1;
        }
    }

    render(){
        return(
            <>
               Batting:
               <select ref={this.ref1} onChange={this.disp}>
                  <option value="1">1</option>
                  <option value="2">2</option>
                  <option value="3">3</option>
                  <option value="4">4</option>
                  <option value="6">6</option>
                  <option value="wd">wd</option>
                  <option value="nb">nb</option>
               </select>
               <br></br>
               {/* <button onClick={this.disp}>Display</button>
               <br></br> */}
               <h3>balls faced:{this.state.balls}</h3>
               <h3>runs scored:{this.state.runs}</h3>
               
            </>
        )
    }
}