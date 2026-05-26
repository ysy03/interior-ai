import React from 'react'

function AdditionalReq({additionalReqInput}){
    return(
        <div>
            <div className='label'>
                <span className='label-text'>
                    Enter Additional Requirements(Optional)
                </span>
            </div>
            <textarea className="textarea textarea-boaered"
            onChange={(e)=>additionalReqInput(e.target.value)}>
            </textarea>
        </div>
    )
}

export default AdditionalReq;