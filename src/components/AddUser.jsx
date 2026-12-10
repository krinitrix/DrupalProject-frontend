import React from 'react'

function AddUser() {
  return (
    <div>
      <table className='table'>
        <tbody>
            <tr>
                <td>Name</td>
                <td><input type="text" name="" id="" /></td>
            </tr>
            <tr>
                <td>Email</td>
                <td><input type="email" name="email" id="" /></td>
            </tr>
            <tr>
                <td>Password</td>
                <td><input type="password" name="" id="" /></td>
            </tr>
        </tbody>
             </table>
    </div>
  )
}

export default AddUser
