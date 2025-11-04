import { Fragment, useEffect, useState } from 'react'
import { Disclosure, Menu, Transition } from '@headlessui/react'
import { Bars3Icon, BellAlertIcon, BellIcon, XMarkIcon } from '@heroicons/react/24/outline'
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import '../style/sideBar.css'
import clsx from "clsx";
import { FaBookOpen } from "react-icons/fa6";
import logo from '/Fay logo.svg'
import { BiBookContent, BiSolidCategory, BiUser } from "react-icons/bi";
import { FaComments } from "react-icons/fa";
import { MdContactMail } from "react-icons/md";
import { HiBellAlert } from 'react-icons/hi2';
import axios from 'axios';
import { baseUrl } from '../../constant/baseUrl';

const user = {
    name: 'Tom Cook',
    email: 'tom@example.com',
    imageUrl:
        'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
}
const navigation = [
    { name: 'Dashboard', href: '#', current: true },
    { name: 'Team', href: '#', current: false },
    { name: 'Projects', href: '#', current: false },
    { name: 'Calendar', href: '#', current: false },
    { name: 'Reports', href: '#', current: false },
]
const userNavigation = [
    { name: 'Your Profile', href: '#' },
    { name: 'Settings', href: '#' },
    { name: 'Sign out', href: '#' },
]

function classNames(...classes) {
    return classes.filter(Boolean).join(' ')
}

export default function NavBar() {
    const location = useLocation()
    const navigate = useNavigate()

    const handellLogOut = () => {
        axios.request({
            url: `${baseUrl}api/auth/logout`,
            method: "post",
            headers: {
                "Authorization": `Bearer ${localStorage.getItem("token")}`,
                "Accept": "Application/json",
            },
        }).then(function (res) {
            if (res.status === 200) {
                localStorage.removeItem("myapp-email");
                localStorage.removeItem("myapp-password");
                localStorage.removeItem("token");
                navigate('/')
            }
        })
    }

    const goTo = () => {
        if (location.pathname.includes("product")) {
            navigate("products")
        } 
        if (location.pathname.includes("comments")) {
            navigate("comments")
        }
        if (location.pathname.includes("contact")) {
            navigate("contact")
        }
        if (location.pathname.includes("users")) {
            navigate("users")
        }
        if (location.pathname.includes("social")) {
            navigate("Social")
        }
    }
    return (
        <>
            <div>
                <Disclosure as="nav" className="bg-white rounded-2xl ">
                    {({ open }) => (
                        <>
                            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                                <div className="flex h-16 items-center justify-between">
                                    <div className="flex items-center">
                                        <div className="flex-shrink-0 flex gap-2 items-center">
                                            <img
                                                className="w-1/3 h-3/4 lg:hidden md:hidden"
                                                src={logo}
                                                alt="Fay Logo"
                                            />
                                            <h1 onClick={ () => goTo() } className="text-xl font-bold text-black cursor-pointer" >
                                                {/* {location.pathname} */}
                                                {location.pathname.includes("/main/%20")? "Dashboard main" : location.pathname.includes("/main/categories")? "Categories" : 
                                                location.pathname.includes("/main/products")? "Products" : location.pathname.includes("/main/comments") ? "Comments" : location.pathname.includes("/main/contact") ? "Contact" :location.pathname.includes("users") ? "Users" : location.pathname.includes("social") ? "Social" : null
                                                }
                                                <span>
                                                    {location.pathname.includes("add-product")? " / Create Product" : location.pathname.includes("edit-product")? " / Update Product" : location.pathname.includes("single-comment")? " / Comment" : location.pathname.includes("massege-contact")? " / Massege" : location.pathname.includes("deleted-massege")? " / Deleted Masseges" : location.pathname.includes("edit-user")? " / Edit User" : null }
                                                </span>
                                            </h1>
                                        </div>

                                    </div>
                                    <div className="hidden md:block">
                                        <div className="ml-4 flex items-center md:ml-6">
                                            {/* <button
                                                type="button"
                                                className="relative "
                                            >
                                                <span className="absolute -inset-1.5" />
                                                <span className="sr-only">View notifications</span>

                                                <HiBellAlert size={30} style={{ backgroundColor: "#D7E6EA", padding: "0.2rem", borderRadius: "50%" }} />
                                            </button> */}

                                            {/* Profile dropdown */}
                                            <Menu as="div" className="relative ml-3">
                                                <div>
                                                    <Menu.Button className="relative flex max-w-xs items-center rounded-full bg-gray-800 text-sm focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-gray-800">
                                                        <span className="absolute -inset-1.5" />
                                                        <span className="sr-only">Open user menu</span>

                                                        <BiUser size={30} className='rounded-full' style={{ backgroundColor: "#D7E6EA", padding: "0.2rem", borderRadius: "50%" }} />
                                                    </Menu.Button>
                                                </div>
                                                <Transition
                                                    as={Fragment}
                                                    enter="transition ease-out duration-100"
                                                    enterFrom="transform opacity-0 scale-95"
                                                    enterTo="transform opacity-100 scale-100"
                                                    leave="transition ease-in duration-75"
                                                    leaveFrom="transform opacity-100 scale-100"
                                                    leaveTo="transform opacity-0 scale-95"
                                                >
                                                    <Menu.Items className="absolute right-0 z-10 mt-2 w-48 origin-top-right rounded-md bg-white py-1 shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none">

                                                        <Menu.Item >

                                                            <a onClick={e => handellLogOut()} className='cursor-pointer hover:bg-gray-100 block px-4 py-2 text-sm text-gray-700'>
                                                                Log Out
                                                            </a>

                                                        </Menu.Item>

                                                    </Menu.Items>
                                                </Transition>
                                            </Menu>
                                        </div>
                                    </div>
                                    <div className="-mr-2 flex md:hidden">
                                        {/* Mobile menu button */}
                                        <Disclosure.Button className="relative inline-flex items-center justify-center rounded-md bg-gray-800 p-2 text-gray-400 hover:bg-gray-700 hover:text-white focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-gray-800">
                                            <span className="absolute -inset-0.5" />
                                            <span className="sr-only">Open main menu</span>
                                            {open ? (
                                                <XMarkIcon className="block h-6 w-6" aria-hidden="true" />
                                            ) : (
                                                <Bars3Icon className="block h-6 w-6" aria-hidden="true" />
                                            )}
                                        </Disclosure.Button>
                                    </div>
                                </div>
                            </div>

                            <Disclosure.Panel className="md:hidden">
                                <div className="space-y-1 px-2 pb-3 pt-2 sm:px-3">
                                    <ul className="flex flex-col gap-6 list-none pt-9" >

                                        <li className="w-full " >
                                            <NavLink className="w-full flex items-center gap-2 text-black font-bold text-lg p-2 rounded-2xl transition"
                                                    to="/main/ " ><BiSolidCategory style={{ color: "#071321", backgroundColor: "#D7E6EA", padding: "0.5rem", borderRadius: "0.5rem" }} size={35} />
                                                <h1>Categories</h1>
                                            </NavLink>
                                        </li>

                                        <li className="w-full" >
                                            <NavLink className="w-full flex items-center gap-2 text-black font-bold text-lg  p-2 rounded-2xl transition"
                                                   to="products" ><FaBookOpen style={{ color: "#071321", backgroundColor: "#D7E6EA", padding: "0.5rem", borderRadius: "0.5rem" }} size={35} />
                                                <h1>Products</h1>
                                            </NavLink>
                                        </li>

                                        <li className="w-full " >
                                            <NavLink className="w-full flex items-center gap-2 text-black font-bold text-lg p-2 rounded-2xl transition" to="comments" ><FaComments style={{ color: "#071321", backgroundColor: "#D7E6EA", padding: "0.5rem", borderRadius: "0.5rem" }} size={35} />
                                                <h1>Comments</h1>
                                            </NavLink>
                                        </li>

                                        <li className="w-full" >
                                            <NavLink className="w-full flex items-center gap-2 text-black font-bold text-lg p-2 rounded-2xl transition"
                                                to="contact" >
                                                <MdContactMail style={{ color: "#071321", backgroundColor: "#D7E6EA", padding: "0.5rem", borderRadius: "0.5rem" }} size={35} />
                                                <h1>Contact
                                                </h1>
                                            </NavLink>
                                        </li>
                                    </ul>
                                </div>
                                <div className="border-t border-gray-700 pb-3 pt-4">
                                    <div className="flex items-center px-5">
                                        <div className="flex-shrink-0">
                                            <img className="h-10 w-10 rounded-full" src={user.imageUrl} alt="" />
                                        </div>
                                        {/* <div className="ml-3">
                                            <div className="text-base font-medium leading-none text-white">{user.name}</div>
                                            <div className="text-sm font-medium leading-none text-gray-400">{user.email}</div>
                                        </div> */}
                                        <button
                                            type="button"
                                            className="relative ml-auto flex-shrink-0 rounded-full bg-gray-800 p-1 text-gray-400 hover:text-white focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-gray-800"
                                        >
                                            <span className="absolute -inset-1.5" />
                                            <span className="sr-only">View notifications</span>
                                            <BellIcon className="h-6 w-6" aria-hidden="true" />
                                        </button>
                                    </div>
                                    <div className="mt-3 space-y-1 px-2">
                                    <a onClick={e => handellLogOut()} className='cursor-pointer hover:bg-gray-100 block px-4 py-2 text-sm text-gray-700'>
                                                                Log Out
                                                            </a>
                                    </div>
                                </div>
                            </Disclosure.Panel>
                        </>
                    )}
                </Disclosure>


            </div>
        </>
    )
}

