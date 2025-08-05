import React,{useRef} from 'react';

const Ref = () => {
    let x = useRef()
    let y = useRef()
  return (
    <div>
      <h1 ref={x}>Kothi moham odaaa</h1>
      <button onClick={()=>{
        x.current.innerHTML=y.current.innerText
      }}>click me</button>
      <h2 ref={y}>siggu undali koncham ayina</h2>
      


    </div>
  );
}

export default Ref;
