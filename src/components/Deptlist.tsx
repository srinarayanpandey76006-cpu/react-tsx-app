import React,{Component} from "react";

interface Props{
    data:{nm:string,dp:string}[]
}
export default class Deptlist extends Component<Props>{
    constructor(props:Props){
        super(props)
    }
    render(){
        return(
            <>
               <ol>
                  {
                    this.props.data.map((v,i)=>{
                        return <li key={i}>
                            Name:{v.nm}
                            Dept:{v.dp}
                        </li>
                    })
                  }
               </ol>
            </>
        )
    }
}