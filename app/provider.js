"use client"
import { useUser } from "@clerk/nextjs"
import react, { useEffect, useState } from "react"
import axios from "axios"
import { UserDetailContext } from "./_context/UserDetailContext";
import { PayPalScriptProvider } from "@paypal/react-paypal-js";

function Provider({children}){

    const {user} = useUser();
    const [UserDetail,setUserDetail] = useState([]);

    useEffect(()=>{
        user&&VerifyUser();
    },[user])

    const VerifyUser = async() =>{
        const DataResult = await axios.post('/api/verify-user',{
            user:user
        })

        setUserDetail(DataResult.data.result);
    }

    

    return(
        <UserDetailContext.Provider value={{UserDetail,setUserDetail}}>
            <PayPalScriptProvider options={{clientId:process.env.NEXT_PUBLIC_PAYPAL_CLIENT_ID}}>
                <div>{children}</div>
            </PayPalScriptProvider>
        </UserDetailContext.Provider>

    )
}

export default Provider