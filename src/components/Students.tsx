import React,{Component} from "react";
interface test5{
  stnm:string,
  phy:number,
  chem:number,
  bio:number,
  grade:string,
  msg:string,
  mrks:number
}
class Students extends Component{
    state:test5={
        stnm:'',
        phy:0,
        chem:0,
        bio:0,
        grade:'',
        msg:'',
        mrks:0
    }
    updt=(e:React.ChangeEvent<HTMLInputElement>)=>{
        const {name,value}=e.target
        this.setState({
            [name]:[value]
        })
     }
    disp=()=>{
          const mrks=Number(this.state.phy)+Number(this.state.chem)+Number(this.state.bio);
        const avg=mrks/3;
        let grd="";
        if(avg>=75){
           grd="Excellent"
        }
        else if(avg>60 && avg<75)
        {
            grd="very good"
        }
        else if(avg>40 && avg<60){
           grd ="good"
        }
        else{
            grd="fail"
        }

        this.setState({
            msg:`
               Name:${this.state.stnm}, Total Marks:${mrks},Average:${avg},Grade:${grd}
            `
        })
    }


    render(){
        return(
            <>
              Enter Student Name:
              <input type="text" name="stnm" onChange={this.updt} />
              <br></br>
              Enter Physics Marks:
              <input type="number" name="phy" onChange={this.updt}/>
              <br></br>
              Enter Chemistry Marks:
              <input type="number" name="chem" onChange={this.updt} />
              <br></br>
              Enter Bio marks:
              <input type="number" name="bio" onChange={this.updt}  />
              <br></br>
              <button onClick={this.disp}>Result</button>
              <br></br>
              <h3>{this.state.msg}</h3>
            
            </>
        )
    }
}


export default Students;