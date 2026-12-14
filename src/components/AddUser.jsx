import axios from 'axios'
import React, { useState } from 'react'

function AddUser() {
    const[success,setSucess]=useState(false)
    const handleSubmit=async (e)=>{
        e.preventDefault()
        const name=e.target.name.value
        const email=e.target.email.value
        const password=e.target.password.value

        // const res=axios.post("")
        const payload = {
    name: [{ value: name }],
    mail: [{ value: email }],
    pass: [{ value: password }],
    status: [{ value: true }]
};
        try{
                const res=await axios.post("/entity/user?_format=json",payload,{
                     auth:{

                        username: import.meta.env.VITE_username,
                        password: import.meta.env.VITE_password,

                    },
                    headers:{
                                'AUTH-METHOD': import.meta.env.VITE_AUTH_METHOD,
                                'Accept': 'application/json',
                                'Content-Type': 'application/json'
                                }
                })
                 if (res.status === 201) {
        setSucess(true)

    }

        }catch(error){
            console.log(error)
        }
    }
    return (
        <div>
            <h1 className='h2 text-center' >Enter New User Details</h1>
            <form onSubmit={handleSubmit}>
                <div className="container">
                    
                        
                            <div className="row">
                                <div className="col col-12 col-sm-4 col-md-4">
                                    <label htmlFor="name" className='form-label'>Name</label>
                                    <input type="text" name="name" id="" required className="form-control" />
                                </div>
                                <div className="col col-12 col-sm-4 col-md-4">
                                    <label htmlFor="email" className='form-label' >Email</label>
                                    <input type="email" name="email" id="" required className="form-control" />
                                </div>
                                <div className="col col-12 col-sm-4 col-md-4">
                                    <label htmlFor="password" className='form-label'>Password</label>
                                    <input type="password" name="password" id="" className="form-control" required/>
                                </div>
                                <div className="col col-12 col-sm-4 col-md-4">
                                    <button type="submit" className='theme-primary btn-solid mt-5 w-100'  >Submit</button>
                                </div>
                                <div className="col col-12 col-sm-4 col-md-4">
                                    <button type="submit" className='theme-danger btn-outline responsive-btn mt-5 w-100' >Clear</button>
                                </div>
                            </div>

                 {success && (<div className="alert theme-success mt-5" role="alert">
                         <p>A simple success alert—check it out!</p>
                    </div>)
                    }
                </div>

            </form>

        </div>
    )
}

export default AddUser
