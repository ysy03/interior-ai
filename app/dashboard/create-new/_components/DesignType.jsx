import React, { useState } from 'react'

function DesignType({seletedDesignType}){
    const designs = [
        {name:'Americana',image:'/americana.jpg'},
        {name:'Farmhouse',image:'/farmhouse.jpg'},
        {name:'Bohemian',image:'/bohemian.jpg'},
        {name:'Traditional','image':'/traditional.jpg'},
        {name:'Neo-industrial',image:'/neo-industrial.jpg'},
        {name:'Minimalist',image:'/minimalist.jpg'}
    ]

    const [selectedOption,setSelectedOption] = useState();

    return(
        <div>
            <label>Select Interior Design</label>
            <div className='grid grid-cols-4 gap-4'>
                {designs.map((design,index)=>(
                    <div key={index} onClick={()=>
                        {setSelectedOption(design.name)
                         seletedDesignType(design.name)
                        }} 
                    className='cursor-point hover:opacity-80 transition-opacity'>
                        <div className={`aspect-square w-full relative
                        overflow-hidden rounded-lg
                        ${selectedOption === design.name ?
                            'ring-4 ring-blus-500':""
                        }`}>   
                            <img src={design.image}/>
                        </div>
                        <h2 className='text-center mt-2 font-medium'>
                            {design.name}
                        </h2>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default  DesignType;