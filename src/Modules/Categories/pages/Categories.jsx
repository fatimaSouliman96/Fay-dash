import { useEffect, useState } from 'react'
import CardCategory from '../components/CardCategory'
import './style/categories.css'
import AddCategory from '../components/AddCategory'
import { GrAddCircle } from 'react-icons/gr'
import axios from 'axios'
import Skeleton from '@mui/material/Skeleton';
import SurePopUp from '../../../components/surePopUp/SurePopUp'
import toast from 'react-hot-toast'
import { baseUrl } from '../../../constant/baseUrl'



export default function Categories() {
  let token = localStorage.getItem("token")

  const [categories, setCategories] = useState([])

  const [styleLoading, setStyleLoading] = useState("")
  const [styleShowCategory, setStyleShowCategory] = useState("hidden")
  const [styleNotFound, setStyleNotFound] = useState("hidden")


  const [idName, setIdName] = useState("")
  const [openPob, setOpenPob] = useState(false)

  const [styleAdd, setStyleAdd] = useState("")
  const [styleDelete, setStyleDelete] = useState("")
  const [deletedName, setDeletedName] = useState("")




  const showAdd = () => {
    setStyleAdd("show-books")

  }
  const closeAdd = () => {
    setStyleAdd("")
  }

  const onClickTrash = (id, name) => {
    // setCategories([])
    setIdName(id)
    setDeletedName(name)
    setOpenPob(true)
  }

  const closeTrash = () => {
    setOpenPob(false)
    setDeletedName("")
  }


  //  get Categeries
  const fetchData = async () => {
    await axios.request({
      method: "get",
      url: `${baseUrl}api/dashboard/category/products`,
      headers: {
        "Authorization": `Bearer ${localStorage.getItem("token")}`,
        "Accept": "Application/json",
        "Access-Control-Allow-Headers": "Origin, X-Requested-With, Content-Type, Accept",
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'GET, POST, OPTIONS, PUT, PATCH, DELETE',

      }
    }).then(function (res) {
      if (res.data.categories.length > 0) {
        setCategories(res.data.categories)
        setStyleShowCategory("flex")
        setStyleLoading("hidden")
      }
      if (res.data.categories.length === 0) {
        setStyleNotFound("flex")
        setStyleLoading("hidden")
      }
    })
  }
  useEffect(() => {
    if (localStorage.getItem("myapp-email")) {
      axios.request({
        method: 'post',
        url: `${baseUrl}api/auth/login?email=${localStorage.getItem("myapp-email")}&password=${localStorage.getItem("myapp-password")}`,
        headers: {
          "Accept": "Application/json",
          "Access-Control-Allow-Headers": "Origin, X-Requested-With, Content-Type, Accept",
          'Access-Control-Allow-Origin': '*/',
        },
      })
        .then(function (res) {

          localStorage.setItem("token", res.data.access_token);
          localStorage.setItem("email", res.data.user.email);
          localStorage.setItem("name", res.data.user.name);
          localStorage.setItem("userId", res.data.user.id);


        })
    }
    fetchData()
  }, [])

  //  delete category
  const deleteCategory = () => {

    axios.delete(`${baseUrl}api/dashboard/categories/destroy/${idName}`,
      {
        headers: {
          "Authorization": `Bearer ${token}`,
          "Accept": "Application/json",
        },
      }
    ).then(function (res) {
      setDeletedName("")
      setOpenPob(false)
      toast.success("The category has been deleted successfully")
      fetchData()

    })
      .catch(function (error) {
        if (error.response.status) {
          toast.error("Failed to delete category")
          setStyleDelete("")
        }
      })

  }

  // create category
  const handellSubmitAddCategory = (name, nameAr, color, descriptionEn, descriptionAr) => {

    var data = new FormData();
    data.append("name_en", name);
    data.append("name_ar", nameAr);
    data.append("desc_en", descriptionEn);
    data.append("desc_ar", descriptionAr);
    data.append("color", color);

    axios.request({
      method: 'post',
      url: `${baseUrl}api/dashboard/categories/store`,
      data: data,
      headers: {
        "Authorization": `Bearer ${token}`,
        "Accept": "Application/json",
      },
    }).then(function (res) {

      if (res.status == 201) {
        setStyleAdd("")
        toast.success("The category has been added successfully")
        fetchData()
    
        setStyleShowCategory("flex")
        setStyleNotFound("hidden")

      }
    })
      .catch(function (error) {
        toast.error(error.message)
        setStyleAdd("")
      })

  }



  return (
    <div className='flex flex-col gap-16 items-end justify-start pt-4 relative min-h-screen' >
      <button style={{ backgroundColor: "#071321" }} onClick={() => showAdd()} type='submit' className='btn mr-1 float-end mt-5 w-2/6 btn-add-pro btn flex items-center justify-center gap-1 p-2 text-white rounded-lg' >
        <GrAddCircle />
        Create Category </button>
      <div className={`${styleLoading} flex w-full flex-wrap gap-12 pl-2 items-center`} >
        <Skeleton animation="wave" width={"20%"} height={160} />
        <Skeleton animation="wave" width={"20%"} height={160} />
        <Skeleton animation="wave" width={"20%"} height={160} />
        <Skeleton animation="wave" width={"20%"} height={160} />
        <Skeleton animation="pulse" width={"20%"} height={160} />
        <Skeleton animation="pulse" width={"20%"} height={160} />
      </div>


      <div className={`${styleShowCategory} w-full flex-wrap gap-3 pl-2 items-center`}>
        {
          categories.map((categorie, index) => [
            <>
              <CardCategory fetchData={fetchData} key={index} surePopUp={onClickTrash} data={categorie} />
            </>
          ])
        }
      </div>

      <h1 className={`${styleNotFound} text-3xl font-bold text-center pr-36 pt-32`} >No categories to show you can create one ... </h1>



      <div className={`${styleAdd} un-show`} >
        <AddCategory close={closeAdd} submit={handellSubmitAddCategory} />
      </div>

      
      <SurePopUp deleteFun={deleteCategory} hndelClosePob={closeTrash} openPob={openPob} item={`(${deletedName}) category`} />


    </div>

  )
}

