import axios from 'axios';
import '../style/cardBook.css'
import { useState } from 'react';
import { BiEdit, BiFile, BiTrash } from 'react-icons/bi';
import { useNavigate } from "react-router-dom";
import toast from 'react-hot-toast';
import { FaStar } from 'react-icons/fa6';
import { HiMenuAlt2 } from "react-icons/hi";
import clsx from 'clsx';
import PobUpAbout from '../pobUpAbout/PobUpAbout';
import { IoIosCheckmarkCircle } from "react-icons/io";
import { baseUrl } from '../../../../constant/baseUrl';
import { IoEarth } from 'react-icons/io5';
import { Menu, MenuItem } from '@mui/material';


export default function CardBook({ showPdf, data, surePopUp, reloadData }) {

  const navigate = useNavigate();

  console.log(data)
  const [ar, setAr] = useState(false)

  const [bestProduct, setBestProduct] = useState("Set Best Selling")
  const [unBestProduct, setUnBestProduct] = useState("Unbest Selling")

  const [isBest, setIsBest] = useState(data.is_best_selling)
  const [isPublish, setIsPublish] = useState(data.is_published)

  const [showList, setShowList] = useState("")

  const [aboutStyle, setAboutStyle] = useState("")

  const [anchorEl, setAnchorEl] = useState(null);
  const open = Boolean(anchorEl);

  const [anchorElSup, setAnchorElSup] = useState(null);
  const openSup = Boolean(anchorElSup);

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleClickSup = (event) => {
    setAnchorElSup(event.currentTarget);
  };
  const handleCloseSup = () => {
    setAnchorElSup(null);
  };

  const onClickMore = () => {
    setAboutStyle("show-about")
  }
  const onClickLess = () => {
    setAboutStyle("")
  }

  const funShowList = () => {
    if (showList === "") {
      setShowList("show-list")
    } else {
      setShowList("")
    }
  }

  const check = (e) => {

    if (isPublish == 0) {
      setIsPublish(1)
      setPuplish(1, "Proudct posted")
      setShowList("")
    }

    if (isPublish == 1) {
      if (isBest == 1) {
        toast.error("Cancel the best selling first")
      } else {
        setIsPublish(0)
        setPuplish(0, "Unposted the product")
        setShowList("")
      }

    }

  }

  const best = (e) => {
    e.preventDefault()
    if (isBest == 0) {
      setBestProduct("Unset Best selling")
      setUnBestProduct("Unset Best Selling")
      setIsBest(1)
      isBestFun(1, "Posted to best selling successfully")

    } else {
      setBestProduct("Set Best Selling")
      setUnBestProduct("Set Best Selling")
      setIsBest(0)
      isBestFun(0, "Unposted to best selling successfully")

    }
    setShowList("")
  }

  const isBestFun = (value, text) => {
    let data = new FormData()
    data.append("_method", "put")
    data.append("is_best_selling", value)

    if (isPublish == 1) {
      axios.request({
        method: 'post',
        url: `${baseUrl}api/dashboard/products/update_is_best_selling/${data.id}`,
        data: data,
        headers: {
          "Authorization": `Bearer ${localStorage.getItem("token")}`,
          "Accept": "Application/json",
          "Access-Control-Allow-Headers": "Origin, X-Requested-With, Content-Type, Accept",
          'Access-Control-Allow-Origin': '*',
          'Access-Control-Allow-Methods': 'GET, POST, OPTIONS, PUT, PATCH, DELETE',

        },
      }).then(function (res) {
        toast.success(text)
        reloadData()
      })
        .catch(function (error) {
          toast.error("Failed to post product")
          setBestProduct("Set Best Selling")
          setIsBest(0)
        })
    } else {
      toast.error("please post product first")
      setBestProduct("Set Best Selling")
      setIsBest(0)
    }

  }

  const setPuplish = (value, text) => {
    let dataPost = new FormData()
    dataPost.append("_method", "put")
    dataPost.append("is_published", value)

    axios.request({
      method: 'post',
      url: `${baseUrl}api/dashboard/products/update_is_published/${data.id}`,
      data: dataPost,
      headers: {
        "Authorization": `Bearer ${localStorage.getItem("token")}`,
        "Accept": "Application/json",
        "Access-Control-Allow-Headers": "Origin, X-Requested-With, Content-Type, Accept",
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'GET, POST, OPTIONS, PUT, PATCH, DELETE',

      },
    }).then(function (res) {
      reloadData()
      toast.success(text)

    })
      .catch(function (error) {
        toast.error("Failed to post product")

      })
  }

  const deletePro = (id) => {
    surePopUp(id)
    funShowList()
  }

  return (
    <div className='relative' >
      <div className='card-book flex flex-col border  rounded-lg' >

        <div className={
          clsx(
            'flex p-1',
            {
              'flex-row-reverse'
                : ar == true
            }
          )
        } >

          <div className='w-1/3 h-52 pb-2' >
            <img src={data.image_path ? data.image_path : null} className='h-full w-full rounded-lg p-1' />
          </div>

          <div className={
            clsx(
              'w-2/3 flex justify-between h-full',
              {
                'flex-wrap-reverse '
                  : ar == true
              }
            )
          } >
            <div className={
              clsx(
                'flex w-full flex-col text-left pl-1',
                {
                  'flex w-full flex-col text-right pr-4'
                    : ar == true
                }
              )
            }>
              <h1 className=' font-medium text-lg pl-2 h-1/4' >{data.name_en && ar == false ? data.name_en : data.name_ar}</h1>

              <h2 className='pl-[7px] text-gray-600 text-bold text-sm' >{data.category.name_en && ar == false ? data.category.name_en : data.category.name_ar}</h2>

              {data.about_en && data.about_en.length > 80 || data.about_ar.length > 80 ? <div className='h-2/4 flex flex-col gap-2 items-start ' >
               <div className={` h-1/2 pl-2 text-sm pt-2 `}
                dangerouslySetInnerHTML={{ __html: ar == false ? data.about_en.slice(0, 80) : data.about_ar.slice(0, 80) }} /><span onClick={() => onClickMore()} className={
                  clsx (
                    ` text-sm pl-2 text-gray-500 cursor-pointer hover:text-blue-600`,
                    {
                      "text-right"
                      : ar == true
                    }
                  )
                } > {ar == false ? "...more" : "... المزيد"}</span> </div>
                :
                <div className='h-1/2 pl-2 text-sm pt-2' dangerouslySetInnerHTML={{ __html: ar == false ? data.about_en : data.about_ar }} />
              }


              <div className={
                clsx(
                  'flex justify-between gap-24 w-full items-center mb-2',
                  {
                    'flex-row-reverse'
                      : ar == true
                  }
                )
              } >
                <h1 className='font-bold w-1/2 text-sm pb-2 pl-1' >{ar == false ? "Reviews" : "المراجعات"} {data.reviews_count}</h1>
                <ul className='flex gap-2 w-1/2 pb-2 pl-1' >
                  <li><FaStar className={
                    clsx(
                      'text-gray-300',
                      {
                        'text-yellow-400'
                          : data.rate > 1
                      }
                    )
                  } /></li>
                  <li><FaStar className={
                    clsx(
                      'text-gray-300',
                      {
                        'text-yellow-400'
                          : data.rate > 2
                      }
                    )
                  } /></li>
                  <li><FaStar className={
                    clsx(
                      'text-gray-300',
                      {
                        'text-yellow-400'
                          : data.rate > 3
                      }
                    )
                  } /></li>
                  <li><FaStar className={
                    clsx(
                      'text-gray-300',
                      {
                        'text-yellow-400'
                          : data.rate > 4
                      }
                    )
                  } /></li>
                  <li><FaStar className={
                    clsx(
                      'text-gray-300',
                      {
                        'text-yellow-400'
                          : data.rate >= 5
                      }
                    )
                  } /></li>

                </ul>
              </div>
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
                  <p className='edit-btn flex items-center gap-6' onClick={() => navigate("edit-product", { state: { data: data } })} ><BiEdit size={27} /> Update</p>
                </MenuItem>

                <MenuItem onClick={handleClose}>
                  <p className='del-btn flex items-center gap-6' onClick={() => deletePro(data.id, data.name_en)} ><BiTrash  size={27} /> Delete</p>
                </MenuItem>
                <MenuItem onClick={handleClose}>

                  <div className='pub-btn flex items-center gap-6' onClick={e => check(e)}   >
                    {
                      isPublish == 0 || data.is_published == 0 ?
                        <IoIosCheckmarkCircle className='cursor-pointer' size={27} />
                        :
                        <IoIosCheckmarkCircle className='cursor-pointer text-[#175471]' size={27}  />
                    }
                    {
                      isPublish !== 1 || data.is_published !== 1 ? <p className='bob-post' >Publish</p> : <p className='bob-post' >UnPublish</p>
                    }

                  </div>

                </MenuItem>

                <MenuItem onClick={handleClose}>
                  <p className='best-btn flex items-center gap-6' onClick={e => best(e)} >
                    <FaStar size={25} id='1'
                      className={
                        clsx(
                          ``,
                          {
                            'best'
                              : data.is_best_selling == 1
                          }
                        )
                      }
                      style={{ cursor: "pointer" }} />
                    <p className='bob-best'>{data.is_best_selling == 0 ? bestProduct : unBestProduct}</p>
                  </p>
                </MenuItem>

                <MenuItem>

                  <li className='cursor-pointer flex items-center gap-6'
                    id="demo-positioned-button"
                    aria-controls={openSup ? 'demo-positioned-menu' : undefined}
                    aria-haspopup="true"
                    aria-expanded={openSup ? 'true' : undefined}
                    onClick={handleClickSup}><BiFile size={25} />Files</li>
                  <Menu
                    id="demo-positioned-menu"
                    aria-labelledby="demo-positioned-button"
                    anchorEl={anchorElSup}
                    open={openSup}
                    onClose={handleCloseSup}
                    anchorOrigin={{
                      vertical: 'top',
                      horizontal: 'left',
                    }}
                    transformOrigin={{
                      vertical: 'top',
                      horizontal: 'left',
                    }}
                  >
                    {data?.url ? 
                      <MenuItem onClick={function () {
                        handleClose()
                        handleCloseSup()                    
                      }}>
                        <a target='_blank' href={data?.url} >File Path</a>
                      </MenuItem>
                      : <li>No Files</li>
                    }
                  </Menu>

                </MenuItem>

                <MenuItem onClick={handleClose}>
                  <div className='flex gap-2 items-center'>
                    <IoEarth size={25} />
                    <div className='flex items-center'>
                      <p
                        onClick={() => setAr(true)}
                        className={
                          clsx(
                            'pl-4 pr-2 cursor-pointer',
                            {
                              'text-gray-400'
                                : ar == false
                            }

                          )
                        }>AR</p>
                      /
                      <p
                        onClick={() => setAr(false)}
                        className={
                          clsx(
                            'pl-2 cursor-pointer',
                            {
                              'text-gray-400 '
                                : ar == true
                            }
                          )
                        }>EN</p>
                    </div>

                  </div>
                </MenuItem>
              </Menu>
            </div>
        

          </div>

        </div>

      </div>


      <div className={`${aboutStyle} w-full unabout`} >

        <PobUpAbout ar={ar} name={ar == false ? data.name_en : data.name_ar} about={ar == false ? data.about_en : data.about_ar} close={onClickLess} />

      </div>

    </div>

  )
}
