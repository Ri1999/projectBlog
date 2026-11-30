// import React from 'react'
import services from "../../appwrite/major_config"
// import parse from "html-react-parser" // TinyCME render 
import {toast} from "react-toastify"
import { useState, useEffect } from "react"
import { useSelector } from "react-redux"
import { Query } from "appwrite"
import PostCard from "../PostCard"
import "./allposts.css"
// import { FcSynchronize } from "react-icons/fc";
import { useNavigate } from "react-router-dom"
import { FiLoader } from "react-icons/fi";
import { FaPen } from "react-icons/fa6";
const AllPosts = () => {

    const [posts, setPosts] = useState([])
    const [loading, setLoading] = useState(false)
    // const [readindPost, setReadindPost] = useState(null)

    const LoggeduserId = useSelector((state)=> state.auth.userData?.$id)
    // const createdAt = useSelector((state)=> state.auth.userData.$createdAt)
    // console.log("test: ", LoggeduserId)
    // console.log("alldata: ", createdAt )
    // const userData = useSelector((state)=> state.auth.userData)
    // console.log("user info: ", userData)

    // time of creation

    function timeOfCreation(apidatatime){

        const storydate = new Date(apidatatime)

        // console.log("what: ", storydate)

        const currentdate = new Date()

        // find difference
        const diffInMiliseconds = currentdate - storydate;
        // change into in seconds
        const diffInSeconds = Math.floor(diffInMiliseconds / 1000);

        // easy condition
        if(diffInSeconds < 60){
            return "Just now"
        }
        const diffInMinutes = Math.floor(diffInSeconds / 60);
        if(diffInMinutes < 60){
            return `${diffInMinutes}m ago`
        }
        const diffInHours = Math.floor(diffInMinutes / 60);
        if(diffInHours < 24){
            return `${diffInHours}h ago`
        }
        const diffInDays = Math.floor(diffInHours / 24);
        if(diffInDays === 1){
            return "Yesterday"
        }else{
            return storydate.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
        }


    }
    
    const userData = useSelector((state) => state.auth.userData);
    const navigate = useNavigate()
    if(!userData){
        navigate("/login")
    }




    useEffect(()=>{
        const myAllPosts = async ()=>{
            setLoading(true)
            try{
                const response = await services.allPost([Query.equal("userId", LoggeduserId),
                    Query.orderDesc("$createdAt")
                ])
                // toast.success("Inkflow synced")
                if(response){
                    // console.log("apidata@allpost: ", response.documents)
                    setPosts(response.documents) // not [0] we need all 
                }
                
            }catch(err){
                toast.error(err.message || "Failed to fetch")
            }finally{
                setLoading(false)
            }
        }
        myAllPosts()

    },[LoggeduserId])

// console.log("is correct: ", posts)
    
    if(loading){
        return (
            <div

            className="allpost-loading"
            
            // style={{
            //     display:"flex",
            //     alignItems:"center",
            //     justifyContent:"center",
            //     height:"60vh",
            //     flexDirection:"column",
            // }} 
            
            
            ><h1 style={{color:"#e5b2a3", fontFamily:"Fondamento, cursive",}} ><i>fetching your creations. . .</i></h1><span className="animate-spin-custom" ><FaPen color="#344e41" className="allpost-loader" /></span></div>
        )
    }





  return (
    <div className="story-outer-container" >
        <h1>creations</h1>
        {/* grid container */}
        {posts?.length === 0 ? 
        <div 

        className="fresh-all-post"
        
        
        // style={{display:"flex", flexDirection:"column", gap:"30px", color: "#344e41"}}
        
        >
            {/* <span>✒️</span> */}
            <h1 
            
            // style={{textAlign:"center",fontFamily: "Fondamento, cursive",}}
            
            
            >Your Ink Creation is Empty.</h1>
            <h2>This is where all your written stories and drafts will appear.</h2>
            <p style={{color:"black"}} >✨ Write Your First Story at <span style={{color:"#b85b3c"}} >Spill Ink</span></p>

        </div>
        :<div className="grid-container" >
            {posts?.map((post)=>(
                <div key={post.$id} className="story-card-wrapper" >
                    <PostCard {...post} />
                    <p className="creation-time" >created: {timeOfCreation(post.$createdAt)}</p>
                </div>
            ))}
        </div> }

        {/* <div className="grid-container" >
            {posts?.map((post)=>(
                <div key={post.$id} className="story-card-wrapper" >
                    <PostCard {...post} />
                    <p>created: {timeOfCreation(post.$createdAt)}</p>
                </div>
            ))}
        </div> */}

    </div>
  )
}

export default AllPosts