// import React from 'react'
import { useState } from "react"
import { useForm } from "react-hook-form"
// import { useNavigate } from "react-router-dom"
import { Navigate } from "react-router-dom"
import { useSelector } from "react-redux"
import Input from "../Input"
import blogauthservice from "../../appwrite/auth"
import {toast} from "react-toastify"
import "./forgetpassword.css"


const ForgotPassword = () => {

    // check state
    const isAuthenticated = useSelector((state)=> state.auth.status)

    // const navigate = useNavigate()

    const { register, handleSubmit,formState: { errors } } = useForm()

    const [loading, setLoading] = useState(false)
    // const [error, setError] = useState("")
    // think of using toast container

    if(isAuthenticated){
        return <Navigate to="/" replace />
    }

    const handleForgetPassword = async(data)=>{
        setLoading(true)
        try{
            const redirectedURL = `${window.location.origin}/reset-password`;
            await blogauthservice.passwordRecovery({
                email: data.email,
                url: redirectedURL,
            });
            // 
            toast.info("If an account exists with this email, a reset link has been sent.");
        }catch(err){
            
            toast.error(err.message || "Failed to send reset link.")
        }finally{
            setLoading(false)
        }
    }


  return (

    <div className="forgetpass-container" >
        <h2>Forgot your way back?</h2>
        <form onSubmit={handleSubmit(handleForgetPassword)} className="forgetpass-content" >
            <Input
            type="email"
            placeholder="Drop your registered email here"
            className="error-text"
            error= {errors.email?.message}
            {...register("email", {required: "Email is required"})}
            
            
            />
            <button type="submit" disabled={loading} >
                {loading? "Sending":"Send Recovery Link"}
            </button>

        </form>
    </div>
    
  )
}

export default ForgotPassword