import React, { useEffect } from 'react'

const EmployeRecords = () => {

    useEffect(()=>(fetchDetails),[])

    const fetchDetails=async ()=>{
        const res= await fetch(`http://drupalproject.ddev.site/jsonapi/user/user`)//replace with axios
        const data= await res.json()
        console.log(data)
    }

  return (
    <div>
      
    </div>
  )
}

export default EmployeRecords
