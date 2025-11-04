import React, { useEffect, useState } from 'react'
import ContactMsg from '../components/ContactMsg'
import { IoArrowBack } from 'react-icons/io5'
import { useNavigate } from 'react-router'
import { Skeleton } from '@mui/material'
import axios from 'axios'
import { baseUrl } from '../../../constant/baseUrl'

export default function DeletedMassgess() {
    const [contact, setContact] = useState([])
  const [styleContacts, setStyleContacts] = useState("hidden")
  const [styleLoading, setStyleLoading] = useState("flex")
  const [styleNotFound, setStyleNotFound] = useState("hidden")

  const navigate = useNavigate()

  const fetchData = async() => {
    await axios.request({
      method: "get",
      url: `${baseUrl}api/dashboard/contacts/archive`,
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
    <div className="pt-4" >
        <div className='flex items-center gap-2 mt-2' >
        <IoArrowBack size={45} style={{ cursor: "pointer", backgroundColor: "white", borderRadius: "0.5rem", padding: "0.5rem" }} onClick={() => navigate("/main/contact/")} />
        <p className='font-bold' >Back</p>
      </div>
    <div className={`${styleContacts} pt-2 contact flex flex-col gap-4 pr-2`} >
        {
          contact? contact.map((msg, index) => [
           <ContactMsg trash={true} fetchData={fetchData} data={msg} key={index}  back={"/main/contact/deleted-massege/"} goTo={"/main/contact/massege-contact/"} /> 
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
        <h1 className="text-3xl font-bold text-center pt-32"  >There are no deleted messages yet ...</h1>
    </div>

    </div>
  )
}
