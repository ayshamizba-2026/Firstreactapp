import React from 'react'
import {BrowserRouter,Routes,Route} from 'react-router-dom'
import Homepage from "../Homepage";
import Login from '../Components/Login'
import TopBar1 from '../Components/TopBar1'
import Register1 from '../Components/Register1'
import Prod from '../Components/Prod'
import Receipies from '../Components/Receipies';
export default function App() {
  return (
    <div>
     <BrowserRouter>
     <TopBar1/>
     <Routes>
      <Route path='/Login' element={<Login/>}/>
      <Route path='/Register1' element={<Register1/>}/>
      <Route path='/Homepage' element={<Homepage/>}/>
      <Route path='/Prod' element={<Prod/>}/>
      <Route path='/Receipies' element={<Receipies/>}/>
     </Routes>
      </BrowserRouter>

    </div>
  )
}
