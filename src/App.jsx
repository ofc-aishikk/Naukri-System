import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './Home';
import NavBar from './NavBar';
import CreateEmp from './CreateEmp';
import ReadEmp from './ReadEmp';
import UpdateEmp from './UpdateEmp';
import DeleteEmp from './DeleteEmp';




function App() {

  return (
    <>
     <Router>
      <div>
        <NavBar/>

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/CreateEmp" element={<CreateEmp />} />
          <Route path="/ReadEmp" element={<ReadEmp />} />
          <Route path="/UpdateEmp" element={<UpdateEmp />} />
          <Route path="/DeleteEmp" element={<DeleteEmp />} /> 
          <Route path="/jobseek" element={<ReadEmp/>} />    
          <Route path="/edit-employee/:id" element={<UpdateEmp/>} />    
        </Routes>
      </div>
    </Router>
    </>
  )
}


export default App