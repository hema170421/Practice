import React from "react";

const List = () => {
  let array = ["apple", "banana", "pineapple"];
  console.log(array);  



  let brands=[ 
    { 
       mobile:"samsung",
       col:"black", 
       price:12345
    } , 
    {
        mobile:"vivo", 
        col:"blue", 
        price:20000 
    } , 
     { 
       mobile:"iphone" , 
       col:"black", 
       price:980000
    } , 
     { 
       mobile:"Realme" , 
       col:"black", 
       price:56000
    } , 
     { 
       mobile:"MI" , 
       col:"grey", 
       price:45000
    } , 
  ]


  let Result=brands.map((e)=>{
    
    console.log(e)
    return(
        <>
        <div>{e.mobile}</div>
        <div>{e.col}</div>
        <div>{e.price}</div>
        </>
    )
  })
  return(
    <div>
        {Result}
    </div>
  )
  

  // let mapArray = array.map((p) => {
  //     console.log(p);     

//   let mapArray=array.map((i)=> {return(
//     <div> {i}</div>
//   )})
//   return (
//     <div>
//       {mapArray}
//     </div>
//   );

  // })
  // return (
  //     <div>
  //         {/* {e.array}   */}
  //         {mapArray}

  //     </div>
  // );
};

export default List;
