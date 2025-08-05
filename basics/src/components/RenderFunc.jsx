import React from 'react';

const RenderFunc = ({movie,language}) => {
  return (
    <div>
      {movie()}
      {language()}
    </div>
  );
}

export default RenderFunc;
