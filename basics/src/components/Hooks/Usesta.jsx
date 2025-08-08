import React,{usestate} from 'react';

const Usesta = () => {
      let [data, update] = usestate({
        name: '', age: ''
    })
  return (
    <div>
      {data}<br></br><br></br>
<input type='text' value={data.name} onChange={(e) => {
                update({...data, name: e.target.value })
            }} placeholder='enter your name' /><br></br><br></br>
<input type='number' value={data.age} onChange={(e) => {
                update({...data, age: e.target.value })
            }} placeholder='enter the age' />

    </div>
  );
}

export default Usesta;
