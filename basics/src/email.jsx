import React,{useState} from 'react';
// import './email.css'
const Email = () => {
    const[email, setEmail] = useState('')
    const[error, setError] = useState('')
    const validEmail = ()=>{
        const regex = /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i
        regex.test(email)
    }
    const handleChange =(e)=>{
        const value = e.target.value
        setEmail(value);
         setError(validEmail(value)? '':'Invalid email address')


    }
    const handleSubmit = ()=>{
        e.preventDefault();
        if(!validEmail){
            setError("please enter a valid email")
        }else{
            setError('')
            setError('')
            alert("Email submitted : " + email)
        }

    }
  return (
    <div className='form'>
        <h2>Email Validation form</h2>
      <form onSubmit={handleSubmit}>
        <input type="text" placeholder='enter your email' value={email} onChange={handleChange} className='email-input'/>
        {error && <div className='error-text'>{error}</div>}
        <button type='submit'>Submit</button>
      </form>
    </div>
  )
}

export default Email;
