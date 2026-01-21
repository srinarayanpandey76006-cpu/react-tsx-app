import React,{Component} from "react";
interface Test
{
    nm:string,
    age:number,
    dept:string
}
interface Props{}
export default class Lifecycle1 extends Component<Props,Test>{
    constructor(props:Props){
        super(props);
        console.log("costructor is called");
        this.state={nm:'sourav',age:33,dept:'IT'}
    }
    componentWillMount(){
        console.log("componentWillMount is called");
        alert("welcome my component is loading now...!");
    }
    valupd=()=>{
        this.setState({nm:'Ujjawal',age:38,dept:'CSE'});
    }
    render(){
        return(
            <>
              <ul>
                <li>Name:{this.state.nm}</li>
                <li>Age:{this.state.age}</li>
                <li>Dept:{this.state.dept}</li>
              </ul>
              <br></br>
              <button onClick={this.valupd}>Update</button>
            </>
        )
    }
    componentDidMount(){
        console.log("componentDidMount is called");
    }
    shouldComponentUpdate(): boolean {
        console.log("shouldComponentUpdate is called");
        return true;
    }
    componentWillUpdate(){
        console.log("componentWillUpdate is called");
        alert("Update will be done soon...!");
    }
    componentDidUpdate() {
        console.log("componentDidUpdate is called");
    }
}