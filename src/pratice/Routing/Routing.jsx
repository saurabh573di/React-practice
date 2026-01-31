import {createBrowserRouter} from "react-router-dom"
import Home from "./Home"
import Contact from "./Contact"
import About from "./About"
import Navbar from "./Navbar"
import User from "./User"
export const myRouting = createBrowserRouter([
    {
        path:"/",
        element:<Navbar/>,
        children:[
        {
       path:"home",
        element: <Home />
      },
      {
        path: "about",
        element: <About />
      },
      {
        path: "contact",
        element: <Contact />
      },
            { path: "user/:id", element: <User /> }

    ]
    },

       
])
