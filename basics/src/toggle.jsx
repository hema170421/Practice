import React, { useState } from 'react';

const Toggle = () => {
    let [name,update] = useState("Hema")
  return (
    <div>
      <h1>{name}</h1>
      <button onClick={()=>{
        let x = document.querySelector('h1')
        x.style.visibility=x.style.visibility=='hidden'?'visible':'hidden'
      }}>click me </button>

    </div>
  );
}

export default Toggle;
