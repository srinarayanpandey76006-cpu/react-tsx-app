import React,{Component} from "react";
interface Info{
    nm:string,
    age:number,
    dept:string,
    loc:string
}

export default class Lifecycle2 extends Component
{
    state:Info={
        nm:'Avishek',
        age:28,
        dept:'computer',
        loc:'kolkata'
    }
    ref1=React.createRef<HTMLHeadingElement>();

    componentDidMount(){
         setTimeout(()=>{
             const msg=`Name:${this.state.nm}
             Age:${this.state.age} Dept:${this.state.dept}
             Loc:${this.state.loc}`;
             this.ref1.current!.innerHTML=msg;
         },5000);
    }
   componentWillMount(){
      alert("all component is loading now....!");
   }
   componentWillUnmount() {
       alert("goodbye all component is getting unloaded now");
   }
    render(){
        return(
            <>
              <h3 ref={this.ref1}>Plz wait for 5 seconds</h3>
            </>
        )
    }

}