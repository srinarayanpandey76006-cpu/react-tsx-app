import React,{Component} from "react";

interface Props{
    info:{tmc:number,cpm:number,bjp:number}
}
export default class Voteresult extends Component<Props>{
     constructor(props:Props){
             super(props)
     }
     render(){
        return(
            <>
             <ul>
                <li>TMC:{this.props.info.tmc}</li>
                <li>CPIM:{this.props.info.cpm}</li>
                <li>BJP:{this.props.info.bjp}</li>
             </ul>
            
            </>
        )
     }

}