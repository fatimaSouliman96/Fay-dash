import React, { useEffect, useState } from 'react'
import axios from 'axios'
import TableSortAndSelection from '../components/table/Table'
import { Skeleton } from '@mui/material'
import { baseUrl } from '../../../constant/baseUrl'

export default function Users() {
    const [usersData, setUserData] = useState([])
    const [styleLoading, setStyleLoading] = useState("")
    const [styleNotFound, setStyleNotFound] = useState("hidden")
    const [styleUsers, setStyleUsers] = useState("hidden")

    const fetchData = async() => {
        await axios.request({
            method: "get",
            url: `${baseUrl}api/users`,
            headers: {
                "Authorization": `Bearer ${localStorage.getItem("token")}`,
                "Accept": "Application/json",
                "Access-Control-Allow-Headers": "Origin, X-Requested-With, Content-Type, Accept",
                'Access-Control-Allow-Origin': '*',
                'Access-Control-Allow-Methods': 'GET, POST, OPTIONS, PUT, PATCH, DELETE',
                'Content-Type': 'imageFile.type'
            },
        }).then(function(res){
            if(res.data.length > 0){
                setUserData(res.data)
                setStyleLoading("hidden")
                setStyleUsers("flex")
            } else {
              styleUsers(res.data)
              setStyleLoading("")
              setStyleUsers("hidden")
              setStyleNotFound("")
            }
        })
    }

    useEffect( () => {
        fetchData()
    }, [])
  return (
    <div className='pt-8 w-full h-full' >
      <div className={`${styleUsers} flex-wrap`}>
        {usersData.length!==0?<TableSortAndSelection data={usersData} fetchData={fetchData} />:null}
      </div>

      <div className={`${styleLoading} flex flex-wrap`} >
        <Skeleton style={{width:"100%", height:"50px"}} />
        <Skeleton style={{width:"100%", height:"50px"}} />
        <Skeleton style={{width:"100%", height:"50px"}} />
        <Skeleton style={{width:"100%", height:"50px"}} />
      </div>

      <div className={styleNotFound} >
        <h1 className='text-2xl font-bold text-center pt-36' >There are no users ... </h1>
      </div>

    </div>
  )
}
