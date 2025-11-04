import { NavLink } from 'react-router-dom'
import logo from '../../../../public/Fay logo.svg'
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from 'react';
import axios from 'axios';
import { CgEye } from 'react-icons/cg';
import clsx from 'clsx';
import toast, { Toaster } from 'react-hot-toast';
import { CircularProgress } from '@mui/material';
import { baseUrl } from '../../../constant/baseUrl';
  

export default function LogIn() {
    const navigate = useNavigate();

    const [email, setEmail] = useState(localStorage.getItem("myapp-email") || "");
    const [password, setPassword] = useState(localStorage.getItem("myapp-password") || "");
    const [typePassword, setTypePassword] = useState("password");
    const [submit, setSubmit] = useState(false);


    function remember(e){
      console.log(e)
      if(e.target.checked === true){
        localStorage.setItem("myapp-email", email);
        localStorage.setItem("myapp-password", password)
      }
      else{
        localStorage.removeItem("myapp-email");
        localStorage.removeItem("myapp-password")
      }
    }
    useEffect( () => {
      if(localStorage.getItem("myapp-email")){
        navigate("/main/%20/");

      } 
    }, [])
    
    const handellEmailUserChange = (e) => {
        setEmail(e.target.value)
 
    }

    const handellPassword = (e) => {
      setPassword(e.target.value)

    }

    const handellSubmit = async(e) => {
      setSubmit(true)
      e.preventDefault()
      await axios.request({
        method: 'post',
        url: `${baseUrl}api/auth/login?email=${email}&password=${password}`,
        headers: {
          "Accept": "Application/json",
          'Access-Control-Allow-Origin': '*',
      },
    })
      .then(function (res) {
              localStorage.setItem("token" , res.data.access_token);
              localStorage.setItem("email" , res.data.email);
              localStorage.setItem("name" , res.data.name);
              localStorage.setItem("userId" , res.data.id);
              navigate("/main/%20/");

            })
      .catch(function(){
        setSubmit(false)
        toast.error("Faild to log in")
        toast.error("Turn off the VPN or try again")
      })  

    } 

    const showPassword = () => {
      if (typePassword=="password") {
        setTypePassword("text")
      } else {
        setTypePassword("password")
      }
    }
    return (
      <>
        <Toaster/>
        <div className={
                clsx(
                    "unshow",
                    {
                        "show"
                            :
                            submit == true
                    }
                )
            } >
                <CircularProgress />
            </div>
        <div className="flex min-h-full flex-1 flex-col justify-center px-6 py-12 lg:px-8">
          <div className="sm:mx-auto sm:w-full sm:max-w-sm">
            <img
              className="mx-auto h-10 w-auto"
              src={logo}
              alt="Fay Dashboard"
            />
            <h2 className="mt-10 text-center text-2xl font-bold leading-9 tracking-tight text-gray-900">
              Log in to your account
            </h2>
          </div>
          
          <div className="mt-10 sm:mx-auto sm:w-full sm:max-w-sm">
            <form className="space-y-6" action="#" method="POST">
              {/* email */}
              <div>
                <label htmlFor="email" className="block text-sm font-medium leading-6 text-gray-900">
                  Email address
                </label>
                <div className="mt-2">
                  <input
                    id="email"
                    name="email"
                    type="email&text"
                    autoComplete="email"
                    required
                    value={email}
                    onChange={ e => handellEmailUserChange(e)}
                    className="pl-1 block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
                  />
                </div>
              </div>
              {/* password */}
              <div>
                <div className="flex items-center justify-between">
                  <label htmlFor="password" className="block text-sm font-medium leading-6 text-gray-900">
                    Password
                  </label>

                  {/* <div className="text-sm">
                    <a href="#" className="font-semibold text-indigo-600 hover:text-indigo-500">
                      Forgot password?
                    </a>
                  </div> */}

                </div>
                
                <div className="mt-2 relative">
                  <input
                    id="password"
                    name="password"
                    type={typePassword}
                    aria-hidden
                    autoComplete="current-password"
                    required
                    onChange={ e => handellPassword(e)}
                    value={password}
                    className="pl-1 block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
                  />
                  <CgEye onClick={ () => showPassword()} className={clsx (
                    "absolute top-2 right-2 cursor-pointer text-gray-400",
                    {
                      "text-indigo-600"
                          : typePassword == "text"
                    }
                  )} />
                </div>

              </div>
               {/* remmeber me */}
            <div className="relative flex gap-x-3">
                  <div className="flex h-6 items-center">
                    <input
                      id="remember"
                      name="remember"
                      type="checkbox"
                      onChange={e => remember(e)}
                      className="cursor-pointer h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-600"
                    />
                  </div>
                  <div className="text-sm leading-6">
                    <label htmlFor="remember" className="font-medium text-indigo-600">
                      Remember me
                    </label>
                  </div>
                </div>
              <div>
                <button
                onClick={e => handellSubmit(e)}
                  type="submit"
                  className="flex w-full justify-center rounded-md bg-indigo-600 px-3 py-1.5 text-sm font-semibold leading-6 text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
                >
                  Log in
                </button>

              </div>
            </form>

          </div>
        </div>
        
      </>
    )
  }