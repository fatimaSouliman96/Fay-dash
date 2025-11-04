import { useState } from 'react';
import '../components/style/comment.css'
import { BiUser } from 'react-icons/bi'
import { IoArrowBack } from 'react-icons/io5';
import { useLocation, useNavigate } from "react-router-dom";
import axios from 'axios';
import toast from 'react-hot-toast';
import SurePopUp from '../../../components/surePopUp/SurePopUp';
import { baseUrl } from '../../../constant/baseUrl';

export default function SingleContact() {

  const navigate = useNavigate();
  const location = useLocation();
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
    force==0?
    axios.request({
      method: "delete",
      url: `${baseUrl}api/dashboard/contacts/soft-delete/${location.state.data.id}`,
      headers: {
        "Authorization": `Bearer ${localStorage.getItem("token")}`,
        "Accept": "Application/json",
        "Access-Control-Allow-Headers": "Origin, X-Requested-With, Content-Type, Accept",
        'Access-Control-Allow-Origin': '*',
      }
    }).then(function (res) {
      toast.success("The massege deleted successfully")
      navigate(location.state.back)
      setOpenPob(false)
    }).catch(function (res) {
      toast.error("Failed to delete massege")
    }) : axios.request({
      method: "delete",
      url: `${baseUrl}api/dashboard/contacts/force-delete/${location.state.data.id}`,
      headers: {
        "Authorization": `Bearer ${localStorage.getItem("token")}`,
        "Accept": "application/vnd.api+json",
        "Access-Control-Allow-Headers": "Origin, X-Requested-With, Content-Type, Accept",
        'Access-Control-Allow-Origin': '*',
      }
    }).then(function (res) {
      toast.success("The massege deleted successfully")
      navigate(location.state.back)
      setStyleDelete("")
    }).catch(function (res) {
      toast.error("Failed to delete massege")
    })
  }
  
  const handellRestor = () => {
   
    axios.request({
      method: "patch",
      url: `${baseUrl}api/dashboard/contacts/restore/${location.state.data.id}`,
      headers: {
        "Authorization": `Bearer ${localStorage.getItem("token")}`,
        "Accept": "Application/json",
        "Access-Control-Allow-Headers": "Origin, X-Requested-With, Content-Type, Accept",
        'Access-Control-Allow-Origin': '*',
      }
    }).then(function (res) {
      toast.success("The massege restored successfully")
      setStyleDelete("")
      navigate(location.state.back)
    
    }).catch(function (res) {
      toast.error("Failed to restor massege")
    }) 
  }
  return (
    <>
      <div className='flex items-center gap-2 mt-2 ' >
        <IoArrowBack size={45} style={{ cursor: "pointer", backgroundColor: "white", borderRadius: "0.5rem", padding: "0.5rem" }} onClick={() => navigate(location.state.back)} />
        <p className='font-bold' >Back</p>
      </div>
      <div className='w-full contact-msg flex flex-col m-auto mt-2 gap-4' style={{height:"fit-content"}} >
        <header className='flex gap-3 ' >
          <BiUser size={50} style={{ backgroundColor: "white", padding: "0.2rem", borderRadius: "50%" }} />
          <div className='' >
            <h1 className='font-bold text-lg' >{location.state.data.name}</h1>
            <span className='text-sm text-gray-600' >{location.state.data.email}</span>
          </div>
        </header>
        <main>
          <p className='text-sm text-gray-600' ><span className='text-lg font-bold text-black' >The requsted book :</span>{location.state.data.product_name_en}</p>
          <p className='text-lg font-bold text-black pt-2 inline' >The message :</p>
          <p className='text-sm text-black inline pl-2' >
          {location.state.data.message}
          </p>
        </main>
        <footer className='flex gap-4 pt-2' >
      {location.state.trash==false?<button onClick={() => onClickTrash(0)} className='w-28 bg-red-700 text-white rounded-lg p-2 font-bold cursor-pointer ' >Delete</button>:
      <button onClick={() => onClickTrash(1)} className='w-28 bg-red-700 text-white rounded-lg p-2 font-bold cursor-pointer ' >Force Delete</button>
      }
      {location.state.trash==true?<button onClick={() => handellRestor()} className='w-28 bg-blue-700 text-white font-bold rounded-lg p-2 cursor-pointer ' >Restor</button>:null}
      </footer>
      
  
        <SurePopUp openPob={openPob} deleteFun={() => handellDelete()} hndelClosePob={closeTrash} item={"message"} />
  

      </div>
     
    </>

  )
}