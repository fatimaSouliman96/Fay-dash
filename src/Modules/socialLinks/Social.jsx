import { useEffect, useState } from "react";
import FaceBookForm from "../../components/faceBookForm/FaceBookForm";
import axios from "axios";
import InstagramForm from '../../components/instgramForm/InstgramForm'
import { baseUrl } from "../../constant/baseUrl";

export default function Social() {
    const [styleFaceBook, setStyleFaceBook] = useState()
    const [styleEdit, setStyleEdit] = useState()
    const [data, setData] = useState("")
    
    const handellFaceBook = () => {
        setStyleFaceBook("show-pdf")
      }
    
      const close = () => {
        setStyleFaceBook("")
      }
    const handellEdit = () => {
      setStyleEdit("show-pdf")
      }
    
      const closeEdit = () => {
        setStyleEdit("")
      }
      const fetchData = () => {
        axios.request({
          method: "get",
          url: `${baseUrl}api/dashboard/social`,
          headers: {
            "Authorization": `Bearer ${localStorage.getItem("token")}`,
            "Accept": "Application/json",
            "Access-Control-Allow-Headers": "Origin, X-Requested-With, Content-Type, Accept",
            'Access-Control-Allow-Origin': '*',
            'Access-Control-Allow-Methods': 'GET, POST, OPTIONS, PUT, PATCH, DELETE',
    
          }
        }).then(function (res) {

            setData(res.data)
          })
      }
      useEffect( () => {
        fetchData()
      }, [])

      // const handelDel = () => {
       
      //   axios.request({
      //     method: "delete",
      //     url: "${baseUrl}api/dashboard/social/delete/4",
      //     headers: {
      //       "Authorization": `Bearer ${localStorage.getItem("token")}`,
      //       "Accept": "Application/json",
      //       "Access-Control-Allow-Headers": "Origin, X-Requested-With, Content-Type, Accept",
      //       'Access-Control-Allow-Origin': '*',
      //       'Access-Control-Allow-Methods': 'GET, POST, OPTIONS, PUT, PATCH, DELETE',
    
      //     }
      //   }).then(function (res) {
      //     console.log(res.data)
      //     fetchData()
          
      //     })
      // }
  return (
    <>
    
    {data == ""?<button className='mt-4 btn w-1/3 flex  items-center justify-center gap-1 p-2 text-white rounded-lg' style={{ backgroundColor: "#071321", float: "right" }}  onClick={ () => handellFaceBook()} >Add Social Links</button>:<button className='mt-4 btn w-1/3 flex  items-center justify-center gap-1 p-2 text-white rounded-lg' style={{ backgroundColor: "#071321"}}  onClick={ () => handellEdit()} >Edit Social Links</button>}
    <div className="pt-4 " >
        
        {data.length > 0?
        <div className="pt-10 flex flex-col gap-14" >
        <div className="flex gap-4 pt-2" >
            <h1 className="flex-shrink-0 pl-2 block text-lg font-bold leading-6 text-gray-900">FaceBook Link:</h1>
            <p className="pl-2 block text-lg font-medium leading-6 text-blue-900">{data[0]!==undefined?data[0].facebook:null}</p>
        </div>
        <div className="flex gap-4 pt-2">
            <h1 className="flex-shrink-0 pl-2 block text-lg font-bold leading-6 text-gray-900" >Instagram Link:</h1>
            <p className="pl-2 block text-lg font-medium leading-6 text-blue-900" >{data[0]!==undefined?data[0].instagram:null}</p>
        </div>
        <div className="flex gap-4 pt-2">
            <h1 className="flex-shrink-0 pl-2 block text-lg font-bold leading-6 text-gray-900">YouTube Link:</h1>
            <p className="pl-2 block text-lg font-medium leading-6 text-blue-900" >{data[0]!==undefined?data[0].youtube:null}</p>
        </div>
      </div>:<h1 className="pt-14  pl-60 block text-lg font-bold leading-6 text-gray-900" >No Links Create Links ...</h1>}
      <div className={`${styleFaceBook} un-show`} >
        <FaceBookForm close={close} fetchData={fetchData} />
      </div>
      {data.length>0?<div className={`${styleEdit} un-show`} >
        <InstagramForm fetchData={fetchData} data={data} close={closeEdit} />
      </div>:null}
    </div>
    {/* <button onClick={() => handelDel()} >del</button> */}
    </>
 
  )
}
