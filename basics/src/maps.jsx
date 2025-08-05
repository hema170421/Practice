import React from 'react';

const maps = () => {
    let movies=[
        {
        hero:"AA",
        heroine:"tammanah",
        movie:"Badrinath"

    },
    {
        hero:"prabhas",
        heroine:"kajal",
        movie:"Darling"

    },
    {
        hero:"nithin",
        heroine:"samantha",
        movie:"A AA"

    },
    {
        hero:"pawan kalyan",
        heroine:"Ileyana",
        movie:"Jalsa"

    },
    {
        hero:"NTR",
        heroine:"nayanthara",
        movie:"Adhurs"

    },
    ]
    let tollywood= movies.map((i)=>{
        return(
            <div key={i.hero}>
                {i.hero}
                {i.heroine}
                {i.movie}
            </div>
        )
    })
  return (
    <div>
      {tollywood}
    </div>
  );
}

export default maps;


