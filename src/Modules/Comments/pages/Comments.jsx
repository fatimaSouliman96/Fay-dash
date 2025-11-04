import axios from "axios";
import Comment from "../components/Comment";
import './style/comments.css'
import { Skeleton } from "@mui/material";
import { useEffect, useState } from "react";
import { BiUser } from "react-icons/bi";
import { baseUrl } from "../../../constant/baseUrl";

export default function Comments() {

  const [comments, setComments] = useState([])
  const [styleComments, setStyleComments] = useState("hidden")
  const [styleLoading, setStyleLoading] = useState("flex")
  const [styleNotFound, setStyleNotFound] = useState("hidden")

 const fetchData = () => {
  axios.request({
    method: "get",
    url: `${baseUrl}api/dashboard/comments`,
    headers: {
      "Authorization": `Bearer ${localStorage.getItem("token")}`,
      "Accept": "Application/json",
      "Access-Control-Allow-Headers": "Origin, X-Requested-With, Content-Type, Accept",
      'Access-Control-Allow-Origin': '*',
    }
  }).then(function (res) {
    if (res.data.comments.length > 0) {
      setStyleLoading("hidden")
      setStyleComments("flex")
      setComments(res.data.comments)
    } else {
      setStyleLoading("hidden")
      setStyleComments("hidden")
      setStyleNotFound("flex")
      setComments(res.data.comments)
    }
  })
 }

 useEffect( () => {
  fetchData()
 }, [])



  return (
    <div className="pt-8 w-full" >
      <div className={`${styleComments} continer w-full flex-col gap-4 pr-2`}>
        {comments.length !== 0 ? comments.map((comment, index) => [
          <Comment fetchData={fetchData}  data={comment} key={index} />
        ]):null}
      </div>

      <div className={`${styleLoading} continer w-full flex-col gap-4 pr-2`} >
        <div className='coment w-full flex flex-col gap-4 cursor-not-allowed' onClick={() => navigate("single-comment")} >
          <header className='flex items-center gap-3 ' >
            <BiUser size={50} style={{ backgroundColor: "white", padding: "0.2rem", borderRadius: "50%" }} />
            <Skeleton style={{ width: "100px" }} />
          </header>
          <main>
            <Skeleton style={{ width: "100%" }} />
          </main>
        </div>
        <div className='coment w-full flex flex-col gap-4 cursor-not-allowed' onClick={() => navigate("single-comment")} >
          <Skeleton style={{ width: "100%", height: "150px" }} />
        </div>
        <div className='coment w-full flex flex-col gap-4 cursor-not-allowed' onClick={() => navigate("single-comment")} >
          <Skeleton style={{ width: "100%", height: "150px" }} />
        </div>
      </div>

      <div  className={`${styleNotFound} continer w-full flex-col gap-4 pr-2`} >
        <h1 className="text-3xl font-bold text-center pt-32" >There are no comments yet ...</h1>
      </div>
      
    </div>
  )
}
