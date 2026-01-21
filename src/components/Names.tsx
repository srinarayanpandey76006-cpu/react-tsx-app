import React,{Component} from "react";
interface Test2
{
    nm:string,
    all:string[]
}

export default class Names extends Component{
    state:Test2={
        nm:"",
        all:[]
    }
   addnm=()=>{
       this.setState({
         all:[...this.state.all,this.state.nm],
         nm:""
       })
   }
   delnm=(id:number)=>{
     this.state.all.splice(id,1);
     this.setState({
        all:this.state.all
     })
   }

    render(){
        return(
            <>
             Enter Name:
             <input type="text" name="nm" 
             onChange={(e:React.ChangeEvent<HTMLInputElement>)=>{
                this.setState({
                    nm:e.target.value
                })
             }}  value={this.state.nm}/>
             <br></br>
             <button onClick={this.addnm}>Add</button>
             <br></br>
             {
                (this.state.all.length>0)?<ol>
                   {
                     this.state.all.map((val,index)=>{
                        return <li key={index}>{val}
                        <button onClick={()=>{
                            this.delnm(index)
                        }}>DELETE</button> </li>
                     })
                   }
                </ol>:<h3>No names added yet...</h3>
             }
            </>
        )
    }
}