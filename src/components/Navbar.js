import { Link } from "react-router-dom";

function Navbar(){

return(

<div className="navbar">

<h2>Akshay Portfolio</h2>

<div>

<Link to="/">Home</Link>
<Link to="/about">About</Link>
<Link to="/skills">Skills</Link>
<Link to="/projects">Projects</Link>
<Link to="/certificates">Certificates</Link>
<Link to="/contact">Contact</Link>

</div>

</div>

)

}

export default Navbar