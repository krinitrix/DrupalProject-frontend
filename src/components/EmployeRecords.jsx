import axios from 'axios'
import React, { useEffect, useState } from 'react'

const EmployeRecords = () => {
    const [users,setUsers]=useState([])
    useEffect( ()=>{ fetchDetails();},[])
    const filter=`filter[anon][condition][path]=uid&filter[anon][condition][value]=0&filter[anon][condition][operator]=${encodeURIComponent('<>')}`
    const fetchDetails=async (data)=>{
        try{
                const res= await axios.get(`/jsonapi/user/user?${filter}`,{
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
      <h1 className='text-center'>Employee Names</h1>
      
          <div className="container">
              <table className="table table-bordered table-striped table-hover">
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Mail</th>
                        <th>created at  </th>
                    </tr>
                </thead>
                <tbody>
                    {users.map((user) => (
                        <tr key={user.id}>
                            <td>{user.attributes.display_name}</td>
                            <td>{user.attributes.mail}</td>
                            <td>{user.attributes.created}</td>
                        </tr>
                    ))}
                </tbody>
              </table>
          </div>
      
    </div>
  )
}

export default EmployeRecords
