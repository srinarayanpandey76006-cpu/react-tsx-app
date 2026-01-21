import React,{Component} from "react";
interface Props{
     n:string,
    d:string,
    rol:number,
    b:number,
    c:number,
    p:number
}
export default class Result1 extends Component<Props>{
     constructor(props:Props){
        super(props)
     }
     ref1=React.createRef<HTMLHeadingElement>();
     componentDidMount() {
        const b= Number(this.props.b)
        const c=Number(this.props.c)
         const p=Number(this.props.p)
         const t=b+c+p
           
           setTimeout(()=>{
               const r=`Name:${this.props.n} Dept:${this.props.d} Roll:${this.props.rol}
           Total Marks:${t}`;
           this.ref1.current!.innerHTML=r;
           },5000)
     }
     render(){
        return(
            <>
            
            <h3 ref={this.ref1}>plz wait for 5 seconds</h3>
            </>
        )
     }
}