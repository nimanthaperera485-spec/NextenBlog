import React from 'react'
import { createBrowserRouter,RouterProvider } from 'react-router-dom'
import Home from './pages/Home'
import Blogs from './pages/Blogs'
import About from './pages/About'
import Signup from './pages/Signup'
import Login from './pages/Login'
import Navbar from './components/Navbar'
import Dashboard from './pages/Dashboard'
import Profile from './pages/Profile'
import CreateBlog from './pages/CreateBlog'
import Comments from './pages/Comments'
import YourBlog from './pages/YourBlog'
import UpdateBlog from './pages/UpdateBlog'
import BlogView from './pages/BlogView'


const router =createBrowserRouter([
   {
    path: "/",
    element:<><Navbar/> <Home/></>
  },
  {
    path: "/blogs",
    element: <> <Navbar/> <Blogs/> </>
  },
  {
    path: "/about",
    element:<> <Navbar/> <About/></>
  },
  {
    path: "/singnup",
    element: <> <Navbar/> <Signup/></>
  },
  {
   path: "/blogs/:blogId",
   element: <><Navbar/> <BlogView/></>
 },
  {
    path: "/login",
    element: <><Navbar/> <Login/> </>
  },
  
   {
    path:"/dashboard",
    element: <><Navbar/><Dashboard/></>,
    children:[
      
      {
        path: "profile",
        element:<Profile/>
      },
      {path:"write-blog",
        element:<CreateBlog/>
      },
      {
        path:"comments",
        element:<Comments/>
      },
      {
        path:"your-blog",
        element:<YourBlog/>
      },
      {
        path: "write-blog/:blogId",
        element: <><UpdateBlog /></>
      },
      
    ]
   },

])
const App = () => {
  return (
   <>
   
   <RouterProvider router={router}/>
   </>
  )
}

export default App