import React, { useState } from 'react'
import { useNavigate } from "react-router-dom";
import SurePopUp from '../../../components/surePopUp/SurePopUp';
import toast from 'react-hot-toast';
import { baseUrl } from '../../../constant/baseUrl';

    
export default function BookCategory({data, fetchData, id}) {
    const navigate = useNavigate();
    const [styleDelete, setStyleDelete] = useState("")
    const [idName, setIdName] = useState("")

    const onClickTrash = (id, name) => {
        setIdName(id)
        setStyleDelete("show-books")
      }
      const closeTrash = () => {
        setStyleDelete("")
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
          if (res.status == 200) {
            setStyleDelete("")
            toast.success("The product has been deleted successfully")
            fetchData()
          }
        })
        .catch(function(){
            toast.error("Faild to delete product")
          
          })
      }

  return (
    <>
    <ol className='div-books border flex flex-col gap-5 bg-white rounded-lg p-4 w-1/2 h-1/2' >
        {
            data.length > 0?data.map((item, index) => [
                <li key={index} className='one-book flex font-bold text-sm items-center justify-between' >
                {item.name_en}

            </li>

            ]) : <h1 className='text-center font-bold text-xl pt-24' >No Books</h1>
        }
           
      </ol>
        <div className={`${styleDelete} un-show`} >
        <SurePopUp deleteFun={deleteProduct} close={closeTrash} item={"category"} />
      </div>
    </>
      

  )
}
