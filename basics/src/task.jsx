import React, { useState } from 'react';
import './task.css'

const Task = () => {
    const[increase,setIncrease] = useState(0)
    let dec = increase==0?"disable":"notdisable"                                                                                                                                                                        
    let res = increase==0?"dis":"notdis"
  return (
    <>
    <div>
        <h2>{increase}</h2>
    </div>
    <div id='button'>
    <button id='btn1' onClick={()=>{setIncrease(increase+1)}} >+</button>
    <button onClick={()=>{
        if(increase>0){
            setIncrease(increase-1)
        }
    }}  className={dec}>-</button>
    <button onClick={()=>{setIncrease(0)}} className={res}>Reset</button>
    </div>

    </>
  );
}

export default Task;
