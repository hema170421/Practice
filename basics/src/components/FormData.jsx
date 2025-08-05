import React,{useState} from 'react';

const FormData = () => {
    const [name,setName]=useState('')
    const [number,setNumber]=useState('')
    const [email,setEmail]=useState('')
    const [pass,setPass]=useState('')
    const[drop,setDrop]=useState('')

    const submit=(e)=>{
        e.preventDefault()
        const data ={
            name,number,email,pass,drop
        }
        console.log(data)
    }
    
  return (
    <div>
      <form onSubmit={submit}>
        <label>Name</label> <br />
        <input type="text" placeholder='enter your name' value={name} onChange={(e)=>setName(e.target.value)}/> <br /> <br />

        <label>Phone Number</label> <br />
        <input type="number" placeholder='enter your number' value={number} onChange={(e)=>setNumber(e.target.value)}/> <br /><br />

        <label>E-mail</label> <br />
        <input type="email" placeholder='enter your email' value={email} onChange={(e)=>setEmail(e.target.value)}/> <br /><br />

        <label>Password</label> <br />
        <input type="password" placeholder='enter your password' value={pass} onChange={(e)=>setPass(e.target.value)}/> <br /><br />

        <select value={drop} onChange={(e)=>setDrop(e.target.value)}>
            <option value="">option</option>
            <option value="1">1</option>
            <option value="2">2</option>
            <option value="3">3</option>
        </select> <br /><br />
        <button type='submit'>Submit</button>
      </form>
    </div>
  );
  
}

export default FormData;
