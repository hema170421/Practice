import React from 'react';

const Func = (props) => {
    console.log(props)
    const {name,location,age}=props
  return (
    <div>
        <h1>{name}</h1>
        <h2>{location}</h2>
        <h3>{age}</h3>
      <h1>Functional Component</h1>
    </div>
  );
}

export default Func;
