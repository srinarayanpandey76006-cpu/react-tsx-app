import React,{Component} from "react";

interface Test1
{
    name:string,
    age:number,
    dept:string,
    email:string,
    skills:string[]
}
class Exam3 extends Component{
    state:Test1={
        name:"Rahul",
        age:25,
        dept:"IT",
        email:"94hdp@example.com",
        skills:["c","c++","java","react"]
    }
    valupd=()=>{
        console.log("update function is called");
        this.setState({
            age:35,
            dept:"Computer",
            email:"ujk123@gmail.com",
        });
    }
    render(){
        return(
            <>
             <ul>
                <li>Name:{this.state.name}</li>
                <li>Age:{this.state.age}</li>
                <li>Dept:{this.state.dept}</li>
                <li>Email:{this.state.email}</li>
                <li>Skills:{this.state.skills.join(",")}</li>
             </ul>
             <br></br>
             <button onClick={this.valupd}>Update</button>
            
            </>
        )
    }

}
export default Exam3