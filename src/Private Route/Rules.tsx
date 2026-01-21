import { useState } from "react";
import { BrowserRouter,Routes,Route } from "react-router-dom";
import Home from "./Home";
import Dashboard from "./Dashboard";
import Products from "./Products";
import Menubar from "./Menubar";
import Protected from "./Protected";

const Rules3=()=>{
    const [isSignedIn,setIsSignedIn]=useState<boolean>(false);
    const signin=()=>{
        setIsSignedIn(true)
    }
    const signout=()=>{
        setIsSignedIn(false)
    }

    return(
        <div className="container">
            <h2 className="mb-5 text-center">React protected routes example</h2>
            <BrowserRouter>
            <Menubar/>
            <Routes>
                <Route path="/" element={<Home/>}/>
                <Route path="/dashboard" element={<Protected isSignedIn={isSignedIn}>
                    <Dashboard/>
                </Protected>}/>
                <Route path="/products" element={<Protected isSignedIn={isSignedIn}>
                    <Products/>
                </Protected>}/>
            </Routes>
            <br></br>
            {
                isSignedIn?(
                        <div>
                            <button className="btn btn-danger" onClick={signout}>
                                sign out
                            </button>
                        </div>
                ):(
                    <div>
                            <button className="btn btn-success" onClick={signin}>
                                sign in
                            </button>
                        </div>
                )
            }
            
            </BrowserRouter>
        </div>
    )
}
export default Rules3;