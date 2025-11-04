import clsx from 'clsx';
import './style/comment.css'
import { BiTrash, BiUser } from 'react-icons/bi'
import { BsCheck, BsCheckCircle, BsPostcard } from 'react-icons/bs'
import { useNavigate } from "react-router-dom";
import axios from 'axios';
import toast from 'react-hot-toast';
import { useState } from 'react';
import SurePopUp from '../../../components/surePopUp/SurePopUp';
import { IoArrowRedo, IoArrowRedoCircle } from 'react-icons/io5';
import { baseUrl } from '../../../constant/baseUrl';


export default function Comment({ data, fetchData }) {

  const navigate = useNavigate();
  console.log()
  const [isApproved, setIsApproved] = useState(data.is_approved)
  const [isHome, setIsHome] = useState(data.is_home)
  const [styleDelete, setStyleDelete] = useState("")
  const [openPob, setOpenPob] = useState(false)

  const handellAccept = () => {
    if(isApproved==0){
      setIsApproved(1)
    axios.request({
      method: "put",
      url: ` ${baseUrl}api/dashboard/comments/post/${data.id}?is_approved=${1}`,
      headers: {
        "Authorization": `Bearer ${localStorage.getItem("token")}`,
        "Accept": "Application/json",
        "Access-Control-Allow-Headers": "Origin, X-Requested-With, Content-Type, Accept",
        'Access-Control-Allow-Origin': '*',
      }
    }).then(function (res) {
      toast.success("The comment accepted successfully")
    }).catch(function (res) {
      toast.error("Failed to accept comment")
    })
    }
    if(isApproved==1){
      setIsApproved(0)
    axios.request({
      method: "put",
      url: `${baseUrl}api/dashboard/comments/post/${data.id}?is_approved=${0}`,
      headers: {
        "Authorization": `Bearer ${localStorage.getItem("token")}`,
        "Accept": "Application/json",
        "Access-Control-Allow-Headers": "Origin, X-Requested-With, Content-Type, Accept",
        'Access-Control-Allow-Origin': '*',
      }
    }).then(function (res) {
      toast.success("The comment un accepted successfully")
    }).catch(function (res) {
      toast.error("Failed to un accept comment")
    })
    }
    
  }

  const handellDelete = () => {
    console.log(data.id)
    axios.request({
      method: "delete",
      url: `${baseUrl}api/dashboard/comments/destroy/${data.id}`,
      headers: {
        "Authorization": `Bearer ${localStorage.getItem("token")}`,
        "Accept": "Application/json",
        "Access-Control-Allow-Headers": "Origin, X-Requested-With, Content-Type, Accept",
        'Access-Control-Allow-Origin': '*',
      }
    }).then(function (res) {
      toast.success("The comment deleted successfully")
      console.log(res)
      setOpenPob(false)
      fetchData()
    }).catch(function (res) {
      toast.error("Failed to delete comment")
    })
  }
  
  const handellPost = () => {
    if(isHome==0){
      setIsHome(1)
      axios.request({
        method: "put",
        url: `${baseUrl}api/dashboard/comments/post/${data.id}?is_home=1`,
        headers: {
          "Authorization": `Bearer ${localStorage.getItem("token")}`,
          "Accept": "Application/json",
          "Access-Control-Allow-Headers": "Origin, X-Requested-With, Content-Type, Accept",
          'Access-Control-Allow-Origin': '*',
        }
      }).then(function (res) {
        toast.success("The comment posted successfully")
      }).catch(function (res) {
        toast.error("Failed to post comment")
      })
    }
    if(isHome==1){
      setIsHome(0)
      axios.request({
        method: "put",
        url: `${baseUrl}api/dashboard/comments/post/${data.id}?is_home=0`,
        headers: {
          "Authorization": `Bearer ${localStorage.getItem("token")}`,
          "Accept": "Application/json",
          "Access-Control-Allow-Headers": "Origin, X-Requested-With, Content-Type, Accept",
          'Access-Control-Allow-Origin': '*',
        }
      }).then(function (res) {
        toast.success("The comment unposted successfully")
      }).catch(function (res) {
        toast.error("Failed to unpost comment")
      })
    }
  }
  
  const onClickTrash = () => {
    setOpenPob(true)
  }

  const closeTrash = () => {
    setOpenPob(false)
  }
  return (
    <div className='coment w-full flex flex-col gap-4 cursor-pointer'  >
      <header className='flex items-center gap-3 ' >
        <BiUser size={50} style={{ backgroundColor: "white", padding: "0.2rem", borderRadius: "50%" }} />
        <h1 className='font-bold' >{data.user_name}</h1>
      </header>
      <main>
        <p className='text-sm text-gray-600' ><span className='text-sm font-bold text-black' >The book commented on :</span> {data.product_name_en}</p>
        {data.text.length>100?<p className='text-lg text-black' >{data.text.slice(0, 100)}
          <span onClick={() => navigate("single-comment", {state:{data:data}})} className='text-lg text-gray-500 hover:text-blue-600 cursor-pointer' >
            ....more
          </span>
        </p>:
        <p className='text-lg text-black' >{data.text}
      </p>
        }
      </main>
      <footer className='flex justify-between pt-2' >
        <div className='flex gap-3 justify-start' >
        <button onClick={() => handellAccept()} 
        className={
          clsx(
            'btn flex items-center bg-green-600 justify-center gap-1  p-2 text-white rounded-lg w-28',
            {
              'unapp'
              : isApproved == 1
            }
          )
        }>
          <BsCheckCircle />
         {isApproved==1?"Un Accept":"Accept"}
        </button>
        <button onClick={() => handellPost()} 
        className={
          clsx(
            'btn flex items-center bg-blue-600 justify-center gap-1  p-2 text-white rounded-lg w-28',
            {
              "unapp"
              : isHome == 1
            }
          )
        }>
          <BsPostcard />
          {data.is_home == 1? "Un Post" : "Post"}
        </button>
        <button onClick={() => onClickTrash()} className='btn flex items-center justify-center gap-1 bg-red-600 p-2 text-white rounded-lg  w-28' >
          <BiTrash />
          Delete
        </button>
        </div>
        <IoArrowRedo size={40} style={{ cursor: "pointer", coloe:"#071321"}}  onClick={() => navigate("single-comment", {state:{data:data}})} />
       
      </footer>

        <SurePopUp openPob={openPob} deleteFun={() => handellDelete()} hndelClosePob={closeTrash} item={"comment"} />

    </div>
  )
}
