import './style/comment.css'
import { BiUser } from 'react-icons/bi'
import { useNavigate } from "react-router-dom";
import SurePopUp from '../../../components/surePopUp/SurePopUp';
import { useState } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';
import { baseUrl } from '../../../constant/baseUrl';

 
export default function ContactMsg({goTo, back, data, trash=false, fetchData}) {
  const navigate = useNavigate();
  const [styleDelete, setStyleDelete] = useState("")
  const [force, setForce] = useState(0)
  const [openPob, setOpenPob] = useState(false)

  const onClickTrash = (value) => {
    setForce(value)
    setOpenPob(true)
  }

  const closeTrash = () => {
    setOpenPob(false)
  }
  const handellDelete = () => {
    console.log(data.id)
    force==0?
    axios.request({
      method: "delete",
      url: `${baseUrl}api/dashboard/contacts/soft-delete/${data.id}`,
      headers: {
        "Authorization": `Bearer ${localStorage.getItem("token")}`,
        "Accept": "Application/json",
        "Access-Control-Allow-Headers": "Origin, X-Requested-With, Content-Type, Accept",
        'Access-Control-Allow-Origin': '*',
      }
    }).then(function (res) {
      toast.success("The massege deleted successfully")
      setOpenPob(false)
      fetchData()
    }).catch(function (res) {
      toast.error("Failed to delete massege")
    }) : axios.request({
      method: "delete",
      url: `${baseUrl}api/dashboard/contacts/force-delete/${data.id}`,
      headers: {
        "Authorization": `Bearer ${localStorage.getItem("token")}`,
        "Accept": "application/vnd.api+json",
        "Access-Control-Allow-Headers": "Origin, X-Requested-With, Content-Type, Accept",
        'Access-Control-Allow-Origin': '*',
      }
    }).then(function (res) {
      toast.success("The massege deleted successfully")
      console.log(res)
      setStyleDelete("")
      fetchData()
    }).catch(function (res) {
      toast.error("Failed to delete massege")
    })
  }
  
  const handellRestor = () => {
    console.log(data.id)
    axios.request({
      method: "patch",
      url: `${baseUrl}api/dashboard/contacts/restore/${data.id}`,
      headers: {
        "Authorization": `Bearer ${localStorage.getItem("token")}`,
        "Accept": "Application/json",
        "Access-Control-Allow-Headers": "Origin, X-Requested-With, Content-Type, Accept",
        'Access-Control-Allow-Origin': '*',
      }
    }).then(function (res) {
      toast.success("The massege restored successfully")
      console.log(res)
      setStyleDelete("")
      fetchData()
    }).catch(function (res) {
      toast.error("Failed to restor massege")
    }) 
  }

  return (
    <div className='w-full contact-msg gap-2 cursor-pointer ' >
      <header className='flex gap-3 items-center pb-2' >
        <BiUser size={40} style={{backgroundColor:"white" , padding:"0.2rem" , borderRadius:"50%"}} />
        <div className='flex justify-between' >
            <h1 className='font-bold text-sm' >{data.name}</h1>
            <span className='text-sm text-gray-600 pl-6' >{data.email}</span>
        </div>
        
      </header>
      <main>
          <p className='text-sm text-gray-600' ><span className='text-sm font-bold text-black' >The requsted book :</span>{data.product_name_en!==null? data.product_name_en : " No Requsted Book"}</p>
          <p className='text-sm font-bold text-black pt-2 inline' >The message :</p>
          {data.message.length>100?<p className='text-sm text-black inline pl-2' >
              {data.message.slice(0, 100)} 
              <span onClick={() => navigate(goTo, {state: {back: back, data: data, trash: trash}})}   className='text-sm text-gray-500 hover:text-blue-600 cursor-pointer' >
                  ....more
              </span>
          </p> : <p className='text-sm text-black inline pl-2' >
          {data.message} 
          
       
      </p>}
      </main>
      <footer className='flex gap-4 pt-2 justify-end' >
      {trash==false?<button onClick={() => onClickTrash(0)} className='w-28 text-red-700 rounded-lg p-2 font-bold cursor-pointer ' >Delete</button>:
      <button onClick={() => onClickTrash(1)} className='w-28  text-red-700 rounded-lg p-2 font-bold cursor-pointer ' >Force Delete</button>
      }
      {trash==true?<button onClick={() => handellRestor()} className='w-28 bg-blue-700 text-white font-bold rounded-lg p-2 cursor-pointer ' >Restor</button>:null}
      </footer>
      

        <SurePopUp openPob={openPob}  deleteFun={() => handellDelete()} hndelClosePob={closeTrash} item={"message"} />

    </div>
  )
}
