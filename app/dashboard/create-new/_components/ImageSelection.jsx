"use client"

import React, { useState } from "react"

function ImageSelection({selectedFile}){

    const [seletedImage,setSelectedImage] = useState(null);

    const onFIleSelected = (event) =>{
        const file = event.target.files[0];
        if(file){
            const ImageUrl = URL.createObjectURL(file);
            setSelectedImage(ImageUrl);
            selectedFile(file);
        }
    }

    return(
        <div>
            <label>Select Image of your room</label>
            <div>
                <input type="file"
                 accept="image/*"
                 className="file-input file-input-brodered w-full max-w-xs" 
                 onChange={onFIleSelected}
                 />
            </div>
            {seletedImage&&(
                <div style={{
                    marginTop:'20px',
                    maxWidth:'500px',
                    width:'100%'
                }}>
                    <img
                        src={seletedImage}
                        alt="selected room"
                        style={{
                            width:'100%',
                            height:'auto',
                            borderRadius:'8px',
                            boxShadow:'0.2px 8px rgba(0,0,0,0.1)'
                        }} 
                    />
                </div>    
            )}
        </div>
    )
}

export default ImageSelection;