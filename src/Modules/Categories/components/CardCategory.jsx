import { BiEdit, BiTrash } from 'react-icons/bi'
import './style/cardCategory.css'
import toast from 'react-hot-toast'
import { useState } from 'react'
import EditCategory from './EditCategory'
import axios from 'axios'
import BookCategory from './BookCategory'
import { CgClose } from 'react-icons/cg'
import clsx from 'clsx'
import { Button, Menu, MenuItem } from '@mui/material'
import { HiMenuAlt2 } from "react-icons/hi";
import { baseUrl } from '../../../constant/baseUrl'

export default function CardCategory({ data, surePopUp, fetchData }) {


  const [newName, setNewName] = useState(data.name_en)
  const [nameAr, setNameAr] = useState(data.name_ar)
  const [descEn, setDescEn] = useState(data.desc_en)
  const [descAr, setDescAr] = useState(data.desc_ar)
  
  const [ar, setAr] = useState(false)
  const [openEdit, setOpenEdit] = useState(false)

  const [colorBg, setColorBg] = useState(data.color)
  const [styleBooks, setStyleBooks] = useState("")

  const handelOpenEdit = (id) => {
    setOpenEdit(true)
  }
  const handelCloseEdit = () => {
    setOpenEdit(false)
  }
  // menu 
  const [anchorEl, setAnchorEl] = useState(null);
  const open = Boolean(anchorEl);

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };

  const showBooks = () => {
    setStyleBooks("show-books")
  }

  const closeBooks = () => {
    setStyleBooks("")
  }


  //  // update category
  const handellEdit = (id, name, arName, color, newDescEn, newDescAr) => {
    let data = new FormData()

    { name !== newName && data.append("name_en", name) }
    { arName !== nameAr && data.append("name_ar", arName) }
    { newDescEn !== descEn && data.append("desc_en", newDescEn); }
    { newDescAr !== descAr && data.append("desc_ar", newDescAr); }
    { color !== colorBg && data.append("color", color) }
    data.append("_method", "put")


    axios.request({
      method: 'post',
      url: `${baseUrl}api/dashboard/categories/update/${id}`,
      data: data,
      headers: {
        "Authorization": `Bearer ${localStorage.getItem("token")}`,
        "Accept": "Application/json",
        "Access-Control-Allow-Headers": "Origin, X-Requested-With, Content-Type, Accept",
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'GET, POST, OPTIONS, PUT, PATCH, DELETE'

      },
    }).then(function (res) {
      console.log(res)
      if (res.status == 200) {
        setNewName(name)
        setNameAr(arName)
        setDescEn(newDescEn)
        setDescAr(newDescAr)
        setColorBg(color)
        setOpenEdit(false)
        toast.success("The category has been edited successfully")
        fetchData()
      }

    })
      .catch(function (error) {
        console.log(error)
        toast.error(error.response.data.message)
        setStyleAdd("")
      })

  }


  return (
    <>

      <div id={data.id} style={{ backgroundColor: colorBg }} className={` relative card-category gap-6 p-3 flex flex-col  h-[344px] text-center rounded-lg`} >
        <div className='flex flex-col'>
          <div className='flex items-center justify-between' >
            <div className='flex gap-1 items-center'>
              <p onClick={() => setAr(true)} className={
                clsx(
                  "text-gray-500 text-xs cursor-pointer",
                  {
                    "text-gray-800 font-medium"
                      : ar == true
                  }
                )
              }>
                AR
              </p>
              /
              <p onClick={() => setAr(false)} className={
                clsx(
                  "text-gray-400  text-xs cursor-pointer",
                  {
                    "text-gray-800 font-medium"
                      : ar == false
                  }
                )
              }>EN</p>
            </div>

            <div>
              <HiMenuAlt2
                size={20}
                className='cursor-pointer'
                id="demo-positioned-button"
                aria-controls={open ? 'demo-positioned-menu' : undefined}
                aria-haspopup="true"
                aria-expanded={open ? 'true' : undefined}
                onClick={handleClick} />

              <Menu
                id="demo-positioned-menu"
                aria-labelledby="demo-positioned-button"
                anchorEl={anchorEl}
                open={open}
                onClose={handleClose}
                anchorOrigin={{
                  vertical: 'top',
                  horizontal: 'left',
                }}
                transformOrigin={{
                  vertical: 'top',
                  horizontal: 'left',
                }}
              >
                <MenuItem onClick={handleClose}>
                  <button onClick={() => handelOpenEdit(data.id, newName)} className='btn flex items-center justify-center gap-1  p-2 text-gray-700 rounded-lg '>
                    <BiEdit size={25} color='green' /> Edit
                  </button>
                </MenuItem>

                <MenuItem onClick={handleClose}>
                  <button onClick={() => surePopUp(data.id, data.name_en)} className='btn flex items-center justify-center gap-1  p-2 text-gray-700 rounded-lg ' >
                    <BiTrash size={25} color='red' /> Delete
                  </button>

                </MenuItem>


              </Menu>
            </div>

          </div>

        </div>
        <div className='desc-text bg-white rounded-md p-2'>
          <div className='pb-2'>
            {ar == false && <h1 className='text-xl text-left pb-1 h-12 font-bold' >{newName}</h1>}
            {ar == true && <h1 className='text-lg h-12 text-right font-bold pb-2' >{nameAr}</h1>}
          </div>
          <div className='desc pt-4'>
            {ar === false ? descEn.length <= 189 ?
              <p className='text-left h-44 text-base font-normal text-gray-700' >{descEn}</p>
              : <p className='text-left h-44 overflow-y-scroll text-base font-normal text-gray-700 ' >{descEn}</p>
              : null
            }
            {ar == true ? descEn.length <= 189 ?
              <p className='text-right h-44 text-base font-normal text-gray-700' >{descAr}</p>
              : <p className='text-right h-44 overflow-y-scroll text-base font-normal text-gray-700 ' >{descAr}</p>
            : null}
            
          </div>
          <div className='flex gap-1 justify-between mt-auto pb-4 ' >
          <div>
            <span onClick={() => showBooks()} title='View books' className='book-counter text-lg text-gray-600 hover:text-blue-500 font-bold'  >{data.products_count} Book</span>
          </div>
        </div>
        </div>

       
      </div>

      <EditCategory openEdit={openEdit} hndelCloseEdit={handelCloseEdit} oldColor={data.color} submit={handellEdit} fetchData={fetchData} oldName={newName} arName={data.name_ar} id={data.id} descAr={descAr} descEn={descEn} />


      <div className={`${styleBooks} un-show`} >
        <BookCategory id={data.id} fetchData={fetchData} data={data.products} />
        <CgClose size={70} style={{ paddingLeft: "1rem", paddingBottom: "3rem", cursor: "pointer" }} onClick={() => closeBooks()} />
      </div>



    </>

  )
}
