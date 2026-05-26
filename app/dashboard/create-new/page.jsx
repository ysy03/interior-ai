"use client"
import React, { useContext } from "react";
import ImageSelection from "./_components/ImageSelection";
import RoomType from "./_components/RoomType";
import DesignType from "./_components/DesignType";
import AdditionalReq from "./_components/AdditionalReq";
import { useState } from "react";
import axios from "axios";
import { getDownloadURL, ref, uploadBytes } from "firebase/storage";
import { storage } from "@/config/firebaseConfig";
import { useUser } from "@clerk/nextjs";
import CustomLoading from "./_components/CustomLoading";
import AiOutputDialog from "./_components/AiOutputDialog";
import { db } from "@/config/db";
import { Users } from "@/config/schema";
import { UserDetailContext } from "@/app/_context/UserDetailContext";

function CreateNew(){
    const [formData,setFormData] = useState([])
    const {user} = useUser();
    const [loading,setLoading] = useState(false);
    const [aiOutputImage,setAiOutputImage] = useState();
    const [openOutputDialog,setOpenOutputDialog] = useState(false);
    const [orgImage,setOrgImage] = useState();
    const {UserDetail,setUserDetail} = useContext(UserDetailContext);
    const onHandleInputChange = (value,fieldName) =>{
        setFormData(prevData=>({
            ...prevData,
            [fieldName]:value
        }))
        console.log(formData);
    }
    const generateAllImage = async()=>{
        setLoading(true);
        const rawImageUrl = await saveRawImageToFirebase();
        const result = await axios.post('/api/interior-ai',{
            imageUrl:rawImageUrl,
            roomType:formData?.roomType,
            designType:formData?.designType,
            AdditionalReq:formData?.AdditionalReq,
            userEmail:user?.primaryEmailAddress?.emailAddress
        });
        setAiOutputImage(result.data.result);
        await updateUserCredits();
        setOpenOutputDialog(true);
        setLoading(false);
        console.log("result",result.data);
    }
    const saveRawImageToFirebase = async() =>{
        const fileName = `${Date.now()}_raw.png`;
        const imageRef = ref(storage,`interior-ai/${fileName}`)

        await uploadBytes(imageRef,formData.image).then(resp=>{
            console.log('File Uploaded...')
        })

        const downloadUrl = await getDownloadURL(imageRef);
        console.log(downloadUrl);
        setOrgImage(downloadUrl)
        return downloadUrl;

    }

    const updateUserCredits = async()=>{
        const result = await db.update(Users).set({
            credits:UserDetail?.credits - 1
        }).returning({id:Users.id})

        if(result)
        {
            setUserDetail(prev=>({
                ...prev,
                credits:UserDetail?.credits - 1
            }))
            return result[0].id
        }
    }
    return(
        <div>
            <h2 style={{
                color:'purple',
                fontWeight:'bold',
                fontSize:'2.5rem',
                textAlign:'center'
            }}>
                Create AI Interior
            </h2>
            {loading ? (
                <CustomLoading />    
            ):(
              <div className="grid grid-cols-2 gap-8 p-6">
                <div>
                    <ImageSelection 
                    selectedFile={(value)=>onHandleInputChange(value,'image')}/>
                </div>
                <div>
                    <RoomType selectedRoomType={(value)=>onHandleInputChange(value,'roomType')}/>
                    <DesignType seletedDesignType={(value)=>onHandleInputChange(value,'designType')}/>
                    <AdditionalReq additionalReqInput={(value)=>onHandleInputChange(value,'additionalReqInput')} />
                    <button onClick={generateAllImage} className="btn btn-primary w-full">
                        Generate
                    </button>
                    <p className="text-gray-500">
                        Each generation costs one credit
                    </p>
                </div>
                <AiOutputDialog 
                    openDialog={openOutputDialog}
                    setOpenDialog={setOpenOutputDialog}
                    orgImage={orgImage}
                    aiImage={aiOutputImage}
                />
            </div>  
            )}
        </div>
    )
}

export default CreateNew;