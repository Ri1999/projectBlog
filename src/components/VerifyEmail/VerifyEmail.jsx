// import React from 'react'
import { useState, useEffect } from "react"
import { useSearchParams } from "react-router-dom"
import { useNavigate } from "react-router-dom"
import { toast } from "react-toastify"
import blogauthservice from "../../appwrite/auth"
import { FcExpired } from "react-icons/fc";
import { FcClock } from "react-icons/fc";
const VerifyEmail = () => {

    const navigate = useNavigate()
    const [searchParams] = useSearchParams()
    const userId = searchParams.get("userId") 
    const secret = searchParams.get("secret")
    const [loading, setLoading] = useState(false)

    const verifyStyle={
        display:"flex",
            justifyContent:"center",
            flexDirection:"column",
            gap:"10px",
            width:"100%",
            minWidth:"520px",
            height:"400px",
            alignItems:"center",
            fontSize:"1rem",
            fontFamily: "Sansation, sans-serif",
            // color:"#e5b2a3",
    }

    useEffect(()=>{

        const VerifyEmail = async()=>{

            setLoading(true)
            try{
                const response = await blogauthservice.signupConfirmVerification({userId, secret})
                if(response){
                    toast.success("Email verified successfully! Please login.")
                    navigate("/login")
                }
            }catch(err){
                toast.error(err.message || "Verification failed or link expired!")
                navigate("/login")
            }finally{
                setLoading(false)
            }

        }

        // TODO: 1
        VerifyEmail()




    },[userId, secret, navigate])


  return (
    < >
        {loading? 
        <div style={verifyStyle} ><h2 style={{color:"#e5b2a3"}} ><i>Verifying your email, please wait. . .</i></h2><FcClock /></div>
        : 
        <div
        style={verifyStyle}
        ><h2>Link expired</h2><FcExpired /></div>  }
    </>
  )
}

export default VerifyEmail