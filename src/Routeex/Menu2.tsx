
import {Link} from 'react-router-dom';

const Menu2=()=>{
    return(
        <div className="container">
            <nav className="navbar navbar-expand-md bg-dark navbar-dark">
                <ul className="navbar-nav">
                    <li className="nav-item">
                        <Link to="/sigma1" className="nav-link">hero section</Link>
                    </li>
                    <li className="nav-item">
                        <Link to="/sigma2" className="nav-link">about us</Link>
                    </li>
                    <li className="nav-item">
                        <Link to="/sigma3" className="nav-link">service</Link>
                    </li>
                    <li className="nav-item">
                        <Link to="/sigma4" className="nav-link">Contact</Link>
                    </li>
                </ul>
            </nav>
        </div>
    )
}




export default Menu2;