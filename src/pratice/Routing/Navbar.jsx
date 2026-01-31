import React from 'react'
import { Link ,Outlet} from 'react-router-dom'
const Navbar = () => {
  return (
    <div>
    <div>
        
        <Link to="/Home">  Home</Link>
        <Link to="/about">  About</Link>
    <Link to="/contact">  Contact</Link>
     <Link to="/user/101">User</Link>
    </div>

    <Outlet/>

    </div>
  )
}

export default Navbar