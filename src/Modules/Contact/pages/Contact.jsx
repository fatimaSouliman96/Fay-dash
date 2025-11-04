import axios from "axios";
import ContactMsg from "../components/ContactMsg";
import './style/comments.css'
import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { Skeleton } from "@mui/material";
import { baseUrl } from "../../../constant/baseUrl";

export default function Contact() {
  const [contact, setContact] = useState([])
  const [styleContacts, setStyleContacts] = useState("hidden")
  const [styleLoading, setStyleLoading] = useState("flex")
  const [styleNotFound, setStyleNotFound] = useState("hidden")

  const navigate = useNavigate()

  
  const fetchData = async() => {
    await axios.request({
      method: "get",
      url: `${baseUrl}api/dashboard/contacts`,
      headers: {
        "Authorization": `Bearer ${localStorage.getItem("token")}`,
        "Accept": "Application/json",
        "Access-Control-Allow-Headers": "Origin, X-Requested-With, Content-Type, Accept",
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'GET, POST, OPTIONS, PUT, PATCH, DELETE',

      }
    }).then(function (res) {
       console.log(res.data.data)
       if(res.data.data.length > 0){
        setContact(res.data.data)
        setStyleLoading("hidden")
        setStyleContacts("flex")
       } else {
        setContact(res.data.data)
        setStyleLoading("hidden")
        setStyleContacts("hidden")
        setStyleNotFound("flex")
       }
       
      })
  }

  useEffect( () => {
    fetchData()
  }, [])


  return (
    <div className="pt-8" >
      <h1 onClick={ () => navigate("deleted-massege")} className="cursor-pointer text-red-700 font-bold pb-2 text-right pr-2" >Deleted massges </h1>
    <div className={`${styleContacts} contact flex-col gap-4 pr-2`} >
        {
          contact? contact.map((msg, index) => [
           <ContactMsg fetchData={fetchData} data={msg} key={index}  back={"/main/contact/"} goTo={"massege-contact"} /> 
          ])
          : null
        }
    </div>
    <div className={`${styleLoading} flex-col pr-2`} >
        <Skeleton width={"100%"} height={150} />
        <Skeleton width={"100%"} height={120} />
        <Skeleton width={"100%"} height={100} />
    </div>
    <div className={`${styleNotFound} flex-col pr-2`} >
        <h1 className="text-3xl font-bold text-center pt-32"  >There are no messages yet ...</h1>
    </div>

    </div>
  )
}




