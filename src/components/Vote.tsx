import React,{Component} from "react";
import Voteresult from "./Voteresult";

interface Test9{
     party:string,
     result:{tmc:number,cpm:number,bjp:number},
     pass:boolean
}
export default class Vote extends Component{
    state:Test9={
          party:'',
          result:{tmc:0,cpm:0,bjp:0},
          pass:false
    }
    valupd=(e:React.ChangeEvent<HTMLInputElement>)=>{
         const {name,value}=e.target
         this.setState({
            [name]:[value]
         })
    }
   chkvote =()=>{
        if(this.state.party=="TMC"){
            this.setState({
                result:{...this.state.result,
                    tmc:this.state.result.tmc+1
                }
            })
        }
        else if(this.state.party=="CPIM"){
            this.setState({
                result:{...this.state.result,
                    cpm:this.state.result.cpm+1
                }
            })
        }
        else if(this.state.party=="BJP"){
            this.setState({
                result:{...this.state.result,
                    bjp:this.state.result.bjp+1
                }
            })
        }
        this.setState({
            pass:true,party:""
        })

    }
    render(){
        return(
            <>
              <h3>Cast Your Vote plz:</h3>
              <ul>
                <li>
                    TMC:
                    <input type="radio" name="party" value="TMC"
                    onChange={this.valupd} checked={this.state.party=="TMC"?true:false} />
                    
                </li>
                <li>
                     CPIM:
                    <input type="radio" name="party" value="CPIM"
                    onChange={this.valupd} checked={this.state.party=="CPIM"?true:false}/>
                </li>
                <li>
                     BJP:
                    <input type="radio" name="party" value="BJP"
                    onChange={this.valupd} checked={this.state.party=="BJP"?true:false} />
                </li>
              </ul>
              <br></br>
              <button onClick={this.chkvote}>Vote Submit</button>
              {
                this.state.pass?
                <Voteresult info={this.state.result}/>:<h3>voting not started yet..!</h3>
              }
            </>
        )
    }
}