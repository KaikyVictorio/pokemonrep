
import { BrowserRouter, Routes, Route } from  "react-router"
import Home from "./pages/home"
import Profile from "./pages/profile"
import Register from "./pages/Register"

import Navbar from "./UI/Navbar"

function App() {


  return (
    <>
      <BrowserRouter>
        <Navbar/>
        <Routes>
          <Route path = "/" element={<Home/>}/>
          <Route path = "/profile" element={<Profile/>}/>
          <Route path = "/register" element={<Register/>}/>
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
