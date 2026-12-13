import React from 'react'

function AddUser() {
    return (
        <div>
            <h1 className='h2 text-center' >Enter New User Details</h1>
            <form action="">
                <div className="container">
                    
                        
                            <div className="row">
                                <div className="col col-12 col-sm-4 col-md-4">
                                    <label htmlFor="name" className='form-label'>Name</label>
                                    <input type="text" name="name" id="" className="form-control" />
                                </div>
                                <div className="col col-12 col-sm-4 col-md-4">
                                    <label htmlFor="email" className='form-label'>Email</label>
                                    <input type="email" name="email" id="" className="form-control" />
                                </div>
                                <div className="col col-12 col-sm-4 col-md-4">
                                    <label htmlFor="password" className='form-label'>Password</label>
                                    <input type="password" name="password" id="" className="form-control" />
                                </div>
                                <div className="col col-12 col-sm-4 col-md-4">
                                    <button type="submit" className='theme-primary btn-solid mt-5 w-100' >Submit</button>
                                </div>
                                <div className="col col-12 col-sm-4 col-md-4">
                                    <button type="submit" className='theme-danger btn-outline responsive-btn mt-5 w-100' >Clear</button>
                                </div>
                            </div>


                </div>

            </form>

        </div>
    )
}

export default AddUser
