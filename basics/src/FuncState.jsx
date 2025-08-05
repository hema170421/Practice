// import React, {useState} from 'react';
// const FuncState = () => {
//   const [fruit,setFruit] = useState("Mango")

//   return (
//     <div>
//       <h1>My fav fruit is {fruit}!</h1>
//       <button onClick={()=>{setFruit(fruit=='Mango'?'Berry':'Mango')}}>Change fruit</button>
//     </div>
//   );
// }

// export default FuncState;

import React, { useState } from 'react'
 
const GreetingFunc = () => {     
 
  const [logged, setLogged]=useState(false)         

 
// short
 
 return logged  && <div> logged </div>
 


//  element
 
   let element   
   if(logged){
    element= <div> logged </div> 
   }
   else{
    element=  <div> not logged </div>
   }
   return(
    <div> {element}</div>
   )
 
 
 
// ternary op  

// cond ? truelogic : falselogic  
 
   return(
    logged ?  <div> logged </div>  : <div> not logged  </div>
   )

 
    //if else
    if(logged){
        return (
            <div>
                logged
            </div>
        )
    } else{
        return(
            <div>
                not logged
            </div>
        
        )
    }
  
}
 
export default GreetingFunc
 
 

 
    
 
 
    
 
 
 
 

   
         
    
 
 
 
// conditonal in reacts
// if else  
// ternary operator
// short circuit operator
// element
 
 
