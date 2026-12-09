import axios from 'axios'
import React, { useEffect, useState } from 'react'

const EmployeRecords = () => {
    const [users,setUsers]=useState([])
    useEffect( ()=>{ fetchDetails();},[])

    const fetchDetails=async (data)=>{
        try{
                const res= await axios.get(`/jsonapi/user/user  `,{
                    auth:{

                        username: import.meta.env.VITE_username,
                        password: import.meta.env.VITE_password,

                    },
                    headers:{
                        'AUTH-METHOD': import.meta.env.VITE_AUTH_METHOD,
                        'Accept': 'application/vnd.api+json',
                        'Content-Type': 'application/vnd.api+json'
                        }
                }
            );
                // const data= await res.data
                // console.log(res.data.data[0].attributes.display_name);
                setUsers(res.data.data)
        }catch(error)
    {
        console.log(error);
    }
    }

  return (
    <div>
      <h2>Employee Names</h2>
      <ul>
        {users.map((user) => (
          <li key={user.id}>
            
            {user.attributes.display_name}
          </li>
        ))}
      </ul>
    </div>
  )
}

export default EmployeRecords
