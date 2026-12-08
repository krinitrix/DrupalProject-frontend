import axios from 'axios'
import React, { useEffect } from 'react'

const EmployeRecords = () => {

    useEffect(()=>(fetchDetails),[])

    const fetchDetails=async (data)=>{
        try{
                const res= await axios.get(`http://drupalproject.ddev.site/jsonapi/user/user`,{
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
                console.log(res);
        }catch(error)
    {
        console.log(error);
    }
    }

  return (
    <div>
      
    </div>
  )
}

export default EmployeRecords
