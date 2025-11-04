import axios from 'axios'
import clsx from 'clsx'
import React, { useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import { CgEye } from 'react-icons/cg'
import { IoArrowBack } from 'react-icons/io5'
import { useLocation, useNavigate } from 'react-router'
import { baseUrl } from '../../../constant/baseUrl'

export default function EditUser() {
    const location = useLocation()
    const navigate = useNavigate()

    const [name, setName] = useState()
    const [email, setEmail] = useState()
    const [password, setPassword] = useState()
    const [typePassword, setTypePassword] = useState("password");

    const showPassword = () => {
        if (typePassword == "password") {
            setTypePassword("text")
        } else {
            setTypePassword("password")
        }
    }

    useEffect( () => {
        axios.request({
            method: "get",
            url: `${baseUrl}api/users/${location.state.id}`,
            headers: {
                "Authorization": `Bearer ${localStorage.getItem("token")}`,
                "Accept": "Application/json",
                "Access-Control-Allow-Headers": "Origin, X-Requested-With, Content-Type, Accept",
                'Access-Control-Allow-Origin': '*',
                'Access-Control-Allow-Methods': 'GET, POST, OPTIONS, PUT, PATCH, DELETE',
                'Content-Type': 'imageFile.type'
            }

        }).then(function (res) {
            setName(res.data.name)
            setEmail(res.data.email)
        })
    }, [])
    const handellChangePassword = (e) => {
        setPassword(e.target.value)
    }
    const handellChangeName = (e) => {
        setName(e.target.value)
    }

    const handellChangeEmail = (e) => {
        setEmail(e.target.value)
    }


    const handellSubmit = (e) => {
        e.preventDefault()
        const data = new FormData()
        data.append("_method", "put")
        data.append("name", name)
        data.append("email", email)
        {password!==""?data.append("password", password):null}

        axios.request({
            method: "post",
            url: `${baseUrl}api/users/${location.state.id}`,
            data: data,
            headers: {
                "Authorization": `Bearer ${localStorage.getItem("token")}`,
                "Accept": "Application/json",
                "Access-Control-Allow-Headers": "Origin, X-Requested-With, Content-Type, Accept",
                'Access-Control-Allow-Origin': '*',
                'Access-Control-Allow-Methods': 'GET, POST, OPTIONS, PUT, PATCH, DELETE',
                'Content-Type': 'imageFile.type'
            }

        }).then(function (res) {
            toast.success("User edited successfully")
            navigate("/main/users/")

        }).catch(function (error) {
            toast.error("Failed to edit user")
            navigate("/main/users/")
        })
    }
    const cancel = () => {
        setName("")
        setEmail("")
        setPassword("")
    }
    return (
        <div>
            <div className='flex items-center justify-between pt-2' >
                <div className='flex items-center gap-2' >
                    <IoArrowBack size={45} style={{ cursor: "pointer", backgroundColor: "white", borderRadius: "0.5rem", padding: "0.5rem" }} onClick={() => navigate("/main/users/")} />
                    <p className='font-bold' >Back</p>
                </div>
            </div>
            <form>
                <div className='bg-white rounded-lg h-fit p-4 w-11/12 mt-2' >

                    {/* name */}
                    <div className='w-11/12 m-auto' >
                        <label htmlFor="email" className=" font-bold block text-sm leading-6 text-gray-900">
                            Name:
                        </label>
                        <div className="mt-2">
                            <input
                                onChange={e => handellChangeName(e)}
                                id="name"
                                name="name"
                                type="text"
                                autoComplete="name"
                                placeholder='name'
                                required
                                value={name}
                                className="pl-3 block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
                            />
                        </div>
                    </div>

                    {/* email */}
                    <div className='w-11/12 m-auto'  >
                        <label htmlFor="email" className="pt-2 font-bold block text-sm leading-6 text-gray-900">
                            Email:
                        </label>
                        <div className="mt-2">
                            <input
                                onChange={e => handellChangeEmail(e)}
                                id="email"
                                name="email"
                                type="email"
                                autoComplete="email"
                                placeholder='email'
                                required
                                value={email}
                                className="pl-3 block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
                            />
                        </div>
                    </div>

                    {/* Password */}
                    <div className='w-11/12 m-auto'  >
                        <label htmlFor="email" className="pt-2 font-bold block text-sm leading-6 text-gray-900">
                            Password:
                        </label>
                        <div className="mt-2 relative">
                            <input
                                onChange={e => handellChangePassword(e)}
                                id="password"
                                name="password"
                                type={typePassword}
                                autoComplete="password"
                                placeholder='password'
                                required
                                value={password}
                                className="pl-3 block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
                            />
                            <CgEye onClick={() => showPassword()} className={clsx(
                                "absolute top-2 right-2 cursor-pointer text-gray-400",
                                {
                                    "text-indigo-600"
                                        : typePassword == "text"
                                }
                            )} />
                        </div>
                    </div>




                </div>
                <div className='w-11/12 flex gap-10 pt-4 justify-center ' >
                    <button type="submit" onClick={e => handellSubmit(e)} className='w-1/2 h-12 font-bold' style={{ backgroundColor: "green", color: "white", padding: "0.5rem", borderRadius: "0.5rem" }} >Edit</button>
                    <button type="reset" className='w-1/2 h-12 font-bold' onClick={() => cancel()} style={{ backgroundColor: "#071321", color: "white", padding: "0.5rem", borderRadius: "0.5rem" }}  >Cancel</button>
                </div>
            </form>
        </div>

    )
}