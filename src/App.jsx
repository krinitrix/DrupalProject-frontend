import { useState } from 'react'
import Navbar from './components/Navbar'
import EmployeRecords from './components/EmployeRecords'


function App() {
  const [count, setCount] = useState(0)

  return (
    <div>
      <Navbar/>
      <EmployeRecords/>
    </div>
  )
}

export default App
