import React, { useState } from 'react' 
import axios from 'axios'
import './Network.css'

const Networkcalls = () => {     

    const [users, setUsers]=useState([])   
    const [name, setName] = useState('');
    const [phone, setPhone] = useState('');

    let url="https://jsonplaceholder.typicode.com/users"  

    const postHandler=()=>{
    const newUser = {
      name: name,
      phone: phone
    };
    axios.post(url, newUser)
      .then(res => {
        console.log(res.data)
      })
      .catch(err=>{
        console.log(err)
      })
    }

     const Handler =()=>{
        axios.get(url).then(res=>{
            console.log(res.data)                                                                                    
            setUsers(res.data) 
        })
        .catch(err=>{
            console.log(err)
        })

     }

  return (
    <div> 
        <h2>Post Users</h2>
        <input type="text" placeholder='name' value={name} 
        onChange={e => setName(e.target.value)}/>
        <input type="number" placeholder='phone no' value={phone} 
        onChange={e => setPhone(e.target.value)} />
         <button onClick={postHandler}>Add User</button> <br /><br />
         {name} <br />
         {phone} <br /><br />



    <button onClick={Handler}> click here for data </button>    

   {
    users.map((i)=>{ 
        return ( 
           
            <div className='card' key={i.id}>
            <h5> {i.name}</h5>
            <h3>{i.phone}</h3>
            </div>

        )

    })}

   
    </div>
  )
}

export default Networkcalls    



