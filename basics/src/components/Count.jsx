import React,{useState} from 'react';

const Counter = ({count,handler}) => {
    
  return (
    <div>
      <h3 onMouseOver={handler}>{count}</h3>
   
    </div>
  );
}

export default Counter;
