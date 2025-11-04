import React, { useEffect, useState } from 'react'
import CardCount from '../../components/cardCount/CardCount'
import { CircularProgress } from '@mui/material'
import axios from 'axios'
import { baseUrl } from '../../constant/baseUrl'

export default function Dashboard() {
  const [usersData, setUserData] = useState(null)
  const [comments, setComments] = useState(null)
  const [books, setBooks] = useState(null)

 const fetchComments = async() => {
  await axios.request({
    method: "get",
    url: `${baseUrl}api/dashboard/comments`,
    headers: {
      "Authorization": `Bearer ${localStorage.getItem("token")}`,
      "Accept": "Application/json",
      "Access-Control-Allow-Headers": "Origin, X-Requested-With, Content-Type, Accept",
      'Access-Control-Allow-Origin': '*',
    }
  }).then(function (res) {
 
      setComments(res.data.comments.length)
  })
 }
  const fetchUsers = async() => {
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
              setUserData(res.data.length)
      })
  }

  const fetchBooks = async() => {
    await axios.request({
        method: "get",
        url: `${baseUrl}api/dashboard/product_request`,
        headers: {
            "Authorization": `Bearer ${localStorage.getItem("token")}`,
            "Accept": "Application/json",
            "Access-Control-Allow-Headers": "Origin, X-Requested-With, Content-Type, Accept",
            'Access-Control-Allow-Origin': '*',
            'Access-Control-Allow-Methods': 'GET, POST, OPTIONS, PUT, PATCH, DELETE',
        },
    }).then(function(res){
            setBooks(res.data[0].Requests)

    })
}
  useEffect( () => {
    fetchUsers()
    fetchComments()
    fetchBooks()
  }, [])
    const data = [
        {
            title: "Total users",
            count: usersData,
            name_count: "Users"
        },
        {
            title: "Total comments",
            count: comments,
            name_count: "Comments"
        },
        {
            title: "Total books requests",
            count: books,
            name_count: "Requests"
        }
    ]
  return (
    <div className='w-full h-full pt-8' >

      <div className='flex gap-6' >
        {
            comments !== null && usersData !== null && books !== null? 
            data.map((item, index) => [
                <CardCount data={item} key={index} />
            ])
            :
            <CircularProgress />
        }
      </div>
      {/* <Rating /> */}
    </div>
  )
}
