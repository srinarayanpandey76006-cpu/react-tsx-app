import React,{Component} from "react";
import './mystyle.css'

export default class Cssex extends Component{

    render(){
        return(
            <>
            <div className="container">
            <h3 style={{
             color:'red',
             backgroundColor:'lightblue',
             fontFamily:'cursive',
             border:'2px solid green',
             width:'40%',
             textAlign:'center'
            }}>welcome to my css</h3>
            <ol style={{
                color:'blue',
                backgroundColor:'lightgrey',
                fontFamily:'cursive',
                border:'2px solid green',
                width:'40%',
                textAlign:'left'
            }}>
                <li>hello php</li>
                <li>hello java</li>
                <li>hello python</li>
            </ol>
            <br></br>
            <div id="d1">
                <p>
                    Lorem ipsum dolor sit amet consectetur adipisicing elit. Vel nihil illum est temporibus exercitationem quos quidem officiis, optio ipsam nostrum.
                </p>
            </div>
            <div className="bg-warning text-bg-primary p-3 mt-2 mb-2">
                <p className="text-center">
                    welcome to bootstrap example
                </p>
                <button className="btn btn-outline-danger">test</button>
            </div>
            </div>
            </>
        )
    }
}