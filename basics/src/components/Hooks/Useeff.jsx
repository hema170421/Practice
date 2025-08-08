import React,{useEffect, useState} from 'react';

const Useeff = () => {
      let [count, setCount] = useState(0);
    useEffect(() => {
       let timer= setInterval(() => {
            console.log('Call Started.....!')
            setCount(e => e + 1)
        }, 2000)
        return(()=>{
            console.log('Call Ended......!')
            clearInterval(timer)
        })
    }, [])
  return (
    <div>
      {count}

    </div>
  );
}

export default Useeff;

