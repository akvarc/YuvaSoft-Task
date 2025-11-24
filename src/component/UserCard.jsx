import React from 'react'
import { useNavigate } from 'react-router-dom'

const UserCard = ({user}) => {
    const navigate= useNavigate();
    function handleClick(){
        navigate(`/user/${user.id}`)
    }
  return (
    <div onClick={handleClick} className='border p-3 w-90 hover:scale-104 shadow-lg rounded-xl  hover:bg-stone-200'>
        <h1 className='text-xl'>
           Name: {user.name}
        </h1>
        <p className='flex flex-col'>
           <span>Email: {user.email}</span>
          <span> Phone:{user.phone}</span>
           <span>Company:{user.company.name}</span>
           <span>City : {user.address.city}</span>
            
            
            
        </p>
        </div>
  )
}

export default UserCard