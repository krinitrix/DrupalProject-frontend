import { useState } from 'react'
import Navbar from './components/Navbar'
import EmployeRecords from './components/EmployeRecords'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import AddUser from './components/AddUser'


function App() {
  

  return (
    <div>
      <BrowserRouter>
        <Navbar/>
        <Routes>
          <Route path='/' element={<EmployeRecords/>}></Route>
          <Route path='/addUser' element={<AddUser/>}/>
        </Routes>

      </BrowserRouter>
    </div>
  )
}

export default App
