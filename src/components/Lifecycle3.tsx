import React,{Component} from "react";

export default class Lifecycle3 extends Component{
     state:{count:number}={count:0}
     ref2=React.createRef<HTMLHeadingElement>()

     componentDidMount(){
          setTimeout(() => {
            this.ref2.current!.innerText=`Count latest value:${this.state.count}`
          }, 5000);
     }
     componentDidUpdate() {
          setTimeout(() => {
            this.ref2.current!.innerText=`Count latest value:${this.state.count}`
          }, 5000);
     }
     render(){
        return(
            <>
              <h3>Count:{this.state.count}</h3>
              <br></br>
              <button onClick={()=>{this.setState({count:this.state.count+1})}}>+</button>
              <br></br>
              <button onClick={()=>{this.setState({count:this.state.count-1})}}>-</button>
              <br></br>
              <h3 ref={this.ref2}></h3>
            </>
        )
     }
}