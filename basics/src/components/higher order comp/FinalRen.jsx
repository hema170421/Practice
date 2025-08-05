import React,{useState} from 'react';

const FinalRen = ({render}) => {
    const[count,setCount]=useState(0)
       const handler=()=>{
            setCount(count+1)
        }
  return (
    <div>
      {render(count,handler)}
    </div>
  );
}

export default FinalRen;
