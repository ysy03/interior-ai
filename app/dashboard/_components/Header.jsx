"use client";
import React,{useContext} from "react";
import { UserButton } from "@clerk/nextjs";
import { UserDetailContext } from "../../_context/UserDetailContext";
import Link from "next/link";

function Header({children}){
    const {UserDetail,setUserDetail} = useContext(UserDetailContext)


    return(
        <div>
            <div className="navbar bg-base-100">
                <div className="flex-1">
                    <Link href='/' className="btn btn-ghost text-xl">Interior AI</Link>
                </div>
                <div className="flex-none">
                    <Link href='/dashboard/buy-credits' className="btn btn-ghost">
                        Buy More Credits
                    </Link>
                    <button className="btn">
                        <div className="badge badge-secondary">{UserDetail?.credits}</div>Credits left
                    </button>
                </div>
                <div className="flex-none">
                    <UserButton></UserButton>
                </div>
            </div>
        </div>
    )
}

export default Header;