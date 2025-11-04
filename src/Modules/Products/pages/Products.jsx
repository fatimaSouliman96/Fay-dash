import { GrAddCircle } from 'react-icons/gr'
import { useLocation, useNavigate } from "react-router-dom";
import { useEffect, useState } from 'react';
import axios from 'axios';
import { Skeleton } from '@mui/material';
import { CgClose } from 'react-icons/cg';
import toast from 'react-hot-toast';
import SurePopUp from '../../../components/surePopUp/SurePopUp';
import Slider from '../components/slider/Slider';
import { BiFilter, BiSearch } from 'react-icons/bi';
import './style/products.css'
import clsx from 'clsx';
import { baseUrl } from '../../../constant/baseUrl';


function Products() {

  let token = localStorage.getItem("token")
  const navigate = useNavigate();

  const [styleLoading, setStyleLoading] = useState("")
  const [styleShowProducts, setStyleShowProducts] = useState("hidden")
  const [styleNotFound, setStyleNotFound] = useState("hidden")
  const [styleNotFoundSearch, setStyleNotFoundSearch] = useState("hidden")

  const [stylePdf, setStylePdf] = useState("")
  const [pdfFile, setPdfFile] = useState()
  const [styleDelete, setStyleDelete] = useState("")
  const [idName, setIdName] = useState()

  const [products, setProducts] = useState([])
  const [productsP, setProductsP] = useState([])
  const [productsUnP, setProductsUnP] = useState([])
  const [productsBest, setProductsBest] = useState([])
  const [productsUnBest, setProductsUnBest] = useState([])

  const [openPob, setOpenPob] = useState(false)


  const [data, setData] = useState([])

  const [chossen, setChossen] = useState(0)

  const [styleSearch, setStyleSearch] = useState("notallowed")

  useEffect(() => {
    axios.request({
      method: "get",
      url: `${baseUrl}api/dashboard/products`,
      headers: {
        "Authorization": `Bearer ${localStorage.getItem("token")}`,
        "Accept": "Application/json",
        "Access-Control-Allow-Headers": "Origin, X-Requested-With, Content-Type, Accept",
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'GET, POST, OPTIONS, PUT, PATCH, DELETE',

      }
    }).then(function (res) {

      if (res.data.products.length > 0) {
        setProducts(res.data.products)
        setData(res.data.products)
        let pendingData = res.data.products.filter((pro) => pro.is_published !== 1)
        setProductsUnP(pendingData)

        let publishedData = res.data.products.filter((pro) => pro.is_published == 1)
        setProductsP(publishedData)

        let bestData = res.data.products.filter((pro) => pro.is_best_selling == 1)
        setProductsBest(bestData)

        let notbestData = res.data.products.filter((pro) => pro.is_best_selling == 0)
        setProductsUnBest(notbestData)

        setStyleShowProducts("block")
        setStyleLoading("hidden")
      }
      if (res.data.products.length == 0) {
        setStyleNotFound("flex")
        setStyleLoading("hidden")
      }

    })
  }, [])

  const showPdf = (pdf) => {
    console.log(pdf)
    setStylePdf("show-pdf")
    setPdfFile(pdf)

  }
  const closePdf = () => {
    setStylePdf("")
  }

  const onClickTrash = (id) => {
    setIdName(id)
    setOpenPob(true)
  }

  const closeTrash = () => {
    setOpenPob(false)
  }

  const deleteProduct = () => {
    axios.delete(`${baseUrl}api/dashboard/products/destroy/${idName}`,
      {
        headers: {
          "Authorization": `Bearer ${token}`,
          "Accept": "Application/json",
        },
      }
    ).then(function (res) {
      console.log(res)
      if (res.status == 200) {
        setOpenPob(false)
        toast.success("The product has been deleted successfully")
        reloadData()
      }
    })
    .catch(function(){
      toast.error("Faild to delete product")
    
    })
  }

  const filterProducts = (type) => {

    switch (type) {
      case "all":
        setChossen(0)
        break;
      case "pending":
        setChossen(1)
        break;
      case "published":
        setChossen(2)
        break;
      case "best":
        setChossen(3)
        break;
      case "notbest":
        setChossen(4)
        break;

      default:
        break;
    }

  }

  const [search, setSearch] = useState()


  const handellChangeSearch = (e) => {
    console.log(e.target.value)
    if (e.target.value !== "") {
      setSearch(e.target.value)
      setStyleNotFoundSearch("hidden")
      setStyleShowProducts("block")
      setStyleSearch("allowed")
    } else {
      setStyleShowProducts("block")
      setStyleSearch("notallowed")
      setProducts(data)
    }

  }
  const clickSearch = () => {

    let result = products.filter((pro) => 
      pro.name_en.toUpperCase().includes(search.toUpperCase()) == true || pro.category.name_en.toUpperCase().includes(search.toUpperCase()) == true || pro.category.name_ar.includes(search.toUpperCase()) == true)
    setProducts(result)
    console.log(result)

    if (result.length !== 0) {
      setStyleNotFoundSearch("hidden")
      setStyleShowProducts("block")
    }
    if (result.length === 0) {
      setStyleNotFoundSearch("block")
      setStyleShowProducts("hidden")
    }


  }

  const reloadData = () => {
    setChossen(0)
    axios.request({
      method: "get",
      url: `${baseUrl}api/dashboard/products`,
      headers: {
        "Authorization": `Bearer ${localStorage.getItem("token")}`,
        "Accept": "Application/json",
        "Access-Control-Allow-Headers": "Origin, X-Requested-With, Content-Type, Accept",
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'GET, POST, OPTIONS, PUT, PATCH, DELETE',

      }
    }).then(function (res) {
      if (res.data.products.length > 0) {
        setProducts(res.data.products)
        setData(res.data.products)

        let pendingData = res.data.products.filter((pro) => pro.is_published !== 1)
        setProductsUnP(pendingData)

        let publishedData = res.data.products.filter((pro) => pro.is_published == 1)
        setProductsP(publishedData)

        let bestData = res.data.products.filter((pro) => pro.is_best_selling == 1)
        setProductsBest(bestData)

        let notbestData = res.data.products.filter((pro) => pro.is_best_selling == 0)
        setProductsUnBest(notbestData)

        setStyleShowProducts("block")
        setStyleLoading("hidden")
      }
      if (res.data.products.length == 0) {
        setStyleNotFound("flex")
        setStyleLoading("hidden")
      }

    })
  }

  return (
    
    <div className='pt-4' >
      <button style={{ backgroundColor: "#071321", float: "right" }} onClick={() => navigate("add-product")} className='btn w-1/3 flex items-center justify-center gap-1 bg-blue-600 p-2 text-white rounded-lg' >
        <GrAddCircle />
        Create Product</button>
      <div className='flex justify-between mt-12 items-center' >

        <ul className='flex font-bold items-center gap-3 p-2 w-fit bg-white rounded-xl ' >
          <li><BiFilter size={30} /></li>
          <li onClick={e => filterProducts("all", e)} className='filter-item border-r-2 pr-2 cursor-pointer' >
            All<span
              className={
                clsx(
                  "w-0 block h-1 bg-black",
                  {
                    "w-full block h-1 bg-black"
                      : chossen == 0
                  }
                )
              }
            ></span>
          </li>

          <li className='filter-item border-r-2 pr-2 cursor-pointer'
            onClick={e => filterProducts("pending")} >
            Pending
            <span className={
              clsx(
                "w-0 block h-1 bg-black",
                {
                  "w-full block h-1 bg-black"
                    : chossen == 1
                }
              )
            } ></span></li>

          <li className='filter-item border-r-2 pr-2 cursor-pointer' onClick={e => filterProducts("published")} >
            Published
            <span className={
              clsx(
                "w-0 block h-1 bg-black",
                {
                  "w-full block h-1 bg-black"
                    : chossen == 2
                }
              )
            } ></span>
          </li>

          <li className='filter-item border-r-2 pr-2 cursor-pointer' onClick={e => filterProducts("best")} >
            Best Selling<span className={
              clsx(
                "w-0 block h-1 bg-black",
                {
                  "w-full block h-1 bg-black"
                    : chossen == 3
                }
              )
            } ></span></li>

          <li className=' filter-item pr-2 cursor-pointer'
            onClick={e => filterProducts("notbest")}
          >
            Not Best Selling<span className={
              clsx(
                "w-0 block h-1 bg-black",
                {
                  "w-full block h-1 bg-black"
                    : chossen == 4
                }
              )
            }></span></li>
        </ul>

        <div className='relative w-1/3 ' >
          <input onChange={e => handellChangeSearch(e)} type='search' placeholder='Search with name and category' className='pl-5 bg-transparent w-full border-2 h-10 rounded-lg' />
          <BiSearch onClick={() => clickSearch()} className={`${styleSearch} top-0 w-8 p-1 rounded-tr-lg rounded-br-lg text-white right-0 absolute h-full bottom-0 outline-none focus:border-0 cursor-pointer`} style={{ backgroundColor: "#071321" }} />
        </div>

      </div>

      {chossen == 0 ? <div className={`${styleShowProducts} w-full h-fit`} >
        {products.length !== 0 ? <Slider reloadData={reloadData} onClickTrash={onClickTrash} showPdf={showPdf} cardsData={products} /> : null}
      </div> :
        chossen == 1 ? <div className={`${styleShowProducts} w-full h-fit`} >
          {productsUnP.length !== 0 ? <Slider reloadData={reloadData} onClickTrash={onClickTrash} showPdf={showPdf} cardsData={productsUnP} /> : null}
        </div>
          : chossen == 2 ? <div className={`${styleShowProducts} w-full h-fit`} >
            {productsP.length !== 0 ? <Slider reloadData={reloadData} onClickTrash={onClickTrash} showPdf={showPdf} cardsData={productsP} /> : null}
          </div>
            : chossen == 3 ? <div className={`${styleShowProducts} w-full h-fit`} >
              {productsBest.length !== 0 ? <Slider reloadData={reloadData} onClickTrash={onClickTrash} showPdf={showPdf} cardsData={productsBest} /> : null}
            </div> :
              chossen == 4 ? <div className={`${styleShowProducts} w-full h-fit`} >
                {productsUnBest.length !== 0 ? <Slider reloadData={reloadData} onClickTrash={onClickTrash} showPdf={showPdf} cardsData={productsUnBest} /> : null}
              </div> : null
      }

      <div className={`${styleLoading} w-full`}  >
        <div className='flex flex-col items-center border w-1/2 rounded-lg m-5 h-60' >
          <div className='flex pb-5 pl-2' >
            <Skeleton animation="wave" width={200} height={200} />
            <div className='flex pl-2 flex-col pt-12 '>
              <Skeleton animation="wave" width={100} />
              <Skeleton animation="wave" width={300} />
              <Skeleton animation="wave" width={300} />
            </div>
          </div>
        </div>
      </div>

      <h1 className={`${styleNotFound} text-3xl font-bold text-center pt-32 pl-52`} >No products to show you can create one ... </h1>
      <h1 className={`${styleNotFoundSearch} text-3xl font-bold text-center pt-32 pl-42`} >Your search -{search}- did not return any results. ... </h1>

      <div className={`${stylePdf} un-show`} >
        <iframe src={pdfFile} width="70%" height="70%" style={{ padding: "1.5rem" }} />
        <CgClose size={70} style={{ paddingLeft: "1rem", paddingBottom: "3rem", cursor: "pointer" }} onClick={() => closePdf()} />
      </div>

        <SurePopUp openPob={openPob} deleteFun={deleteProduct} hndelClosePob={closeTrash} item={"book"} />
     

    </div>

  )
}

export default Products
