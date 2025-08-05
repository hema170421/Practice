import React from 'react';
import { UserConsumer } from './UseContext';

const ContextC = () => {
  return (
    <div>
      <UserConsumer>
        {
            (e)=>{
                return(
                    <div>

                        {e}
                    </div>
                )
            }
        }
      </UserConsumer>
    </div>
  );
}

export default ContextC;
