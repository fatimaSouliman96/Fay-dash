import '../components/style/comment.css'
import { BsCheckCircle, BsPostcard } from 'react-icons/bs'
import { useLocation, useNavigate } from "react-router-dom";
import { useEffect, useState } from 'react';
import { BiEdit, BiSend, BiTrash, BiUser } from 'react-icons/bi'
import { IoArrowBack } from 'react-icons/io5';
import axios from 'axios';
import SurePopUp from '../../../components/surePopUp/SurePopUp';
import clsx from 'clsx';
import toast from 'react-hot-toast';
import { baseUrl } from '../../../constant/baseUrl';


export default function SingleComment() {

  const navigate = useNavigate();
  const location = useLocation()
  console.log(location)

  const [styleReplay, setStyleReplay] = useState("none")
  const [msg, setMsg] = useState([])
  const [msgShow, setMsgShow] = useState()
  const [styleSend, setStyleSend] = useState({ color: "#c0bdbd", cursor: "no-drop" })
  const [styleEdit, setStyleEdit] = useState({ color: "#c0bdbd", cursor: "no-drop" })

  const [isApproved, setIsApproved] = useState(location.state.data.is_approved)
  const [isHome, setIsHome] = useState(location.state.data.is_home)
  const [styleDelete, setStyleDelete] = useState("")

  const [comment, setComment] = useState()
  const [openPob, setOpenPob] = useState(false)

  const fetchData = () => {
    axios.request({
      method: "GET",
      url: `${baseUrl}api/dashboard/comments/show/${location.state.data.id}`,
      headers: {
        "Authorization": `Bearer ${localStorage.getItem("token")}`,
        "Accept": "Application/json",
        "Access-Control-Allow-Headers": "Origin, X-Requested-With, Content-Type, Accept",
        'Access-Control-Allow-Origin': '*',
      }
    }).then(function (res) {
      res.data.comment.map(data => {
        if(data.id==location.state.data.id){
          setMsg(data.replies)
        }
      })
    })
   }
  
   useEffect( () => {
    fetchData()
   }, [])
  const handellAccept = () => {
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
      setOpenPob(false)
      fetchData()
    }).catch(function (res) {
      toast.error("Failed to delete comment")
    })
  }
  const handellPost = () => {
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
  
  const onClickTrash = () => {
    setOpenPob(true)
  }

  const closeTrash = () => {
    setOpenPob(false)
  }
  const handellChangeMsg = (e) => {
    setMsgShow(e.target.value)


    if (e.target.value !== "") {
      setStyleSend({ color: "blue", cursor: "pointer" })
      setStyleEdit({ color: "green", cursor: "pointer" })
    } else {
      setStyleSend({ color: "#c0bdbd", cursor: "no-drop" })
      setStyleEdit({ color: "#c0bdbd", cursor: "no-drop" })
    }

  }
  const [id, setId] = useState()
  const [idComment, setIdComment] = useState()
  
  const handellClickSend = () => {
    let data = new FormData()
    data.append("comment_id", location.state.data.id)
    data.append("text", msgShow)

    axios.request({
      url: `${baseUrl}api/dashboard/AdminReply`,
      method:"post",
      data: data,
      headers: {
        "Authorization": `Bearer ${localStorage.getItem("token")}`,
        "Accept": "Application/json",
        "Access-Control-Allow-Headers": "Origin, X-Requested-With, Content-Type, Accept",
        'Access-Control-Allow-Origin': '*',
      },

    }).then(function(res){
      console.log(res)
      fetchData()
      setMsgShow("")
    })
  }

  const handellClickEdit = () => {
    let data = new FormData()
    data.append("comment_id", location.state.data.id)
    data.append("text", msgShow)
    data.append("_method", "put")

    axios.request({
      url: `${baseUrl}api/dashboard/AdminReply/edit/${idComment}`,
      method:"post",
      data: data,
      headers: {
        "Authorization": `Bearer ${localStorage.getItem("token")}`,
        "Accept": "Application/json",
        "Access-Control-Allow-Headers": "Origin, X-Requested-With, Content-Type, Accept",
        'Access-Control-Allow-Origin': '*',
      },

    }).then(function(res){
      console.log(res)
      fetchData()
      setMsgShow("")
    })
    
    
  }

  const handellEdit = (message, id) => {
    setIdComment(id)
    setMsgShow(message)
  }
  const handellDeleteComment = (id) => {
    axios.request({
      url: `${baseUrl}api/dashboard/AdminReply/delete/${id}`,
      method:"delete",
      headers: {
        "Authorization": `Bearer ${localStorage.getItem("token")}`,
        "Accept": "Application/json",
        "Access-Control-Allow-Headers": "Origin, X-Requested-With, Content-Type, Accept",
        'Access-Control-Allow-Origin': '*',
      },

    }).then(function(res){
      console.log(res)
      toast.success("The comment deleted successfully")
      fetchData()
      setMsgShow("")
    })
    .catch(function(res){
      toast.success("faild to delete comment")
    })

  }
  return (
    <>
      <div className='flex items-center gap-2 mt-2' >
        <IoArrowBack size={45} style={{ cursor: "pointer", backgroundColor: "white", borderRadius: "0.5rem", padding: "0.5rem" }} onClick={() => navigate("/main/comments/")} />
        <p className='font-bold' >Back</p>
      </div>
      <div className='w-full coment flex flex-col m-auto mt-8 gap-4' >
        <header className='flex gap-3 ' >
          <BiUser size={50} style={{ backgroundColor: "white", padding: "0.2rem", borderRadius: "50%" }} />
          <div className='' >
            <h1 className='font-bold' >{location.state.data.user_name}</h1>
          </div>
        </header>
        <main>
          <p className='text-sm text-gray-600' ><span className='text-sm font-bold text-black' >The book commented on :</span>{location.state.data.product_name_en}</p>
          <p className='text-lg text-black p-2' >
          {location.state.data.text}
          </p>
        </main>
        <footer className='flex gap-3 justify-start pt-2' >

        <button onClick={() => handellAccept()} 
        className={
          clsx(
            'btn flex items-center bg-green-600 justify-center gap-1  p-2 text-white rounded-lg w-28 ',
            {
              'unapp'
              : isApproved == 1
            }
          )
        }>
          <BsCheckCircle />
          {isApproved == 1? "Un Accept" : "Accept"}
        </button>
        <button onClick={() => handellPost()} 
        className={
          clsx(
            'btn flex items-center bg-blue-600 justify-center gap-1  p-2 text-white rounded-lg w-28 ',
            {
              'unapp'
              : isHome == 1
            }
          )
        }>
          <BsPostcard />
          Post
        </button>
        <button onClick={() => onClickTrash()} className='btn flex items-center justify-center gap-1 bg-red-600 p-2 text-white rounded-lg  w-28' >
          <BiTrash />
          Delete
        </button>
        
        </footer>
      </div>

      {/* replay */}
      <div className={`flex flex-col replay mt-4`}>
        <p className='pl-2 font-bold' >Your replay :</p>
        {msg.length>0 ?msg.map((data, index) => [
          <>
          <div className='w-full p-2' >
            {data.text}
          </div>
          <div className='flex gap-2 pl-2' >
            <button className='text-green-700 cursor-pointer' onClick={() => handellEdit(data.text, data.id)} >Edit</button>
            <button onClick={() => handellDeleteComment(data.id)} className='text-red-700 cursor-pointer' >Delete</button>
          </div>
        </> 
        ])
        : null
          }
      </div>
      <div className='replay mt-4 mb-3' >
        <div className='w-full flex items-center justify-between gap-2' >
          <textarea value={msgShow} onChange={e => handellChangeMsg(e)} placeholder='Type a comment' className='w-full rounded-md border-gray-400 p-3'></textarea>
          <BiSend onClick={() => handellClickSend()} size={30} style={styleSend} />
          <BiEdit onClick={() => handellClickEdit()} size={30} style={styleEdit} />
        </div>

      </div>

        <SurePopUp openPob={openPob} deleteFun={() => handellDelete()} hndelClosePob={closeTrash} item={"comment"} />
  
    </>

  )
}