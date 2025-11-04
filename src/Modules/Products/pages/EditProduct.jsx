import './style/addProduct.css'
import { useEffect, useState } from 'react';
import { BiEdit, BiFile, BiUpload } from 'react-icons/bi';
import { useLocation, useNavigate } from "react-router-dom";
import clsx from 'clsx';
import axios from 'axios';
import toast from 'react-hot-toast';
import { CircularProgress, Skeleton } from '@mui/material';
import { IoArrowBack } from 'react-icons/io5';
import { CiImageOn } from "react-icons/ci";
import close from '../../../assets/close.svg'
import add from '../../../assets/add.svg'
import { GrClose } from 'react-icons/gr';
import { CKEditor } from '@ckeditor/ckeditor5-react';
import ClassicEditor from '@ckeditor/ckeditor5-build-classic';
import { baseUrl } from '../../../constant/baseUrl';
import { URLValidation } from '../../../validation/validation';

export default function EditProduct() {

    const navigate = useNavigate();
    const location = useLocation();

    const [image, setImage] = useState()
    const [bookNameAr, setBookNameAr] = useState(location.state.data.name_ar)
    const [bookName, setBookName] = useState(location.state.data.name_en)
    const [agesAr, setAgesAr] = useState(location.state.data.age_ar)
    const [aboutAr, setAboutAr] = useState(location.state.data.about_ar)
    const [ages, setAges] = useState(location.state.data.age_en)
    const [category, setCategory] = useState(location.state.data.category.id)
    const [about, setAbout] = useState(location.state.data.about_en)
    const [status, setStatus] = useState(location.state.data.status)
    const [url, setUrl] = useState(location.state.data.url || "")
    const [imgName, setImgName] = useState(location.state.data.image_path)


    const [categories, setCategories] = useState([])

    const [submit, setSubmit] = useState(false)
    const [imgStyle, setImgStyle] = useState("block")
    const [labelStyle, setLabelStyle] = useState("label")
    const [labelHidde, setLabelHidde] = useState("hidden")

    const [errors, setErrors] = useState({
        name: "",
        image: "",
        bookNameAr: "",
        ageAr: "",
        ageEn: "",
        category: "",
        about: "",
        aboutAr: "",
        status: "",
        url: ""
    })

    useEffect(() => {

        axios.request({
            method: 'get',
            url: `${baseUrl}api/dashboard/categories`,
            headers: {
                "Authorization": `Bearer ${localStorage.getItem("token")}`,
                "Accept": "Application/json",
                "Access-Control-Allow-Headers": "Origin, X-Requested-With, Content-Type, Accept",
                'Access-Control-Allow-Origin': '*',
                'Access-Control-Allow-Methods': 'GET, POST, OPTIONS, PUT, PATCH, DELETE'

            },
        }).then(res => setCategories(res.data.categories))
    }, [])

    const handellChangeName = (e) => {
        setBookName(e.target.value)
    }
    const handellChangeNameAr = (e) => {
        setBookNameAr(e.target.value)
    }

    const handellChangeAges = (e) => {
        setAges(e.target.value)
    }
    const handellChangeAgesAr = (e) => {
        setAgesAr(e.target.value)
    }

    const handellChangeAbout = (e, editor) => {
        setAbout(editor.getData())
    }
    const handellChangeAboutAr = (e, editor) => {
        setAboutAr(editor.getData())
    }

    const handellChangeCategory = (e) => {
        setCategory(e.target.value)
    }

    const hundellChangeImg = (value) => {
        setImage(value.target.files[0])
        setImgName(URL.createObjectURL(value.target.files[0]))

    }

    const handellChangeUrl = (e) => {
        const value = e.target.value;
        if( value == ""){
            setUrl("")
        } else {
            setUrl(value); 
        }
        if (!URLValidation.test(value)) {
            setErrors({ ...errors, url: "This url is not vaild" });
        } else {
            setErrors({ ...errors, url: "" });
        }
        if (value === "") {
            setErrors({ ...errors, url: "" });
        }
    }

    const handellChangePrivate = (e) => {
        if (e.target.checked == true) {
            setStatus("Private")

        } else {
            setStatus("Public")

        }
    }



    const cancel = () => {
        setImgStyle("hidden")
        setLabelHidde("block")
        setBookName("")
        setBookNameAr("")
        setAbout("")
        setAboutAr("")
        setAges("")
        setAgesAr("")
        setCategory(0)
        setImage()
        setImgName()
        if (status == "Public") {
            setStatus("Private")
        } else {
            console.log("Public")
            setStatus("Public")
        }

    }

    const isErrorsEmpty = () => {
        return Object.values(errors).every((error) => error === "");
    };

    const handellSubmit = async (e) => {
        e.preventDefault()

        if (!isErrorsEmpty()) {
            return;

        } else {

            let data = new FormData()
            let hasChanges = false; // Initialize as false
            data.append("_method",  "put")
            // Add modified fields to FormData and update hasChanges flag
            if (image !== undefined) {
                data.append("image", image);
                hasChanges = true; // Mark changes detected
            }
            if (status !== location.state.data.status) {
                data.append("status", status);
                hasChanges = true;
            }
            if (bookName !== location.state.data.name_en) {
                data.append("name_en", bookName);
                hasChanges = true;
            }
            if (bookNameAr !== location.state.data.name_ar) {
                data.append("name_ar", bookNameAr);
                hasChanges = true;
            }
            if (category !== location.state.data.category.id) {
                data.append("category_id", category);
                hasChanges = true;
            }
            if (ages !== location.state.data.age_en) {
                data.append("age_en", ages);
                hasChanges = true;
            }
            if (agesAr !== location.state.data.age_ar) {
                data.append("age_ar", agesAr);
                hasChanges = true;
            }
            if (about !== location.state.data.about_en) {
                data.append("about_en", about);
                hasChanges = true;
            }
            if (aboutAr !== location.state.data.about_ar) {
                data.append("about_ar", aboutAr);
                hasChanges = true;
            }
            if (url !== location.state.data.url && url !== "") {
                data.append("url", url);
                hasChanges = true;
            } else if (url === "" && location.state.data.url !== "") {
                data.append("url", "");
                hasChanges = true;
            }
            if (!hasChanges) {
                toast(
                    'No changes detected. No request sent.',
                    {
                      duration: 6000,
                    }
                  );
                  
                
                  
                return; // Exit early if nothing has changed
            } else {
                setSubmit(true)

                await axios.request({
                    method: 'post',
                    url: `${baseUrl}api/dashboard/products/update/${location.state.data.id}`,
                    data: data,
                    headers: {
                        "Authorization": `Bearer ${localStorage.getItem("token")}`,
                        "Accept": "Application/json",
                        "Access-Control-Allow-Headers": "Origin, X-Requested-With, Content-Type, Accept",
                        'Access-Control-Allow-Origin': '*',
                        'Access-Control-Allow-Methods': 'GET, POST, OPTIONS, PUT, PATCH, DELETE',
                        'Content-Type': 'imageFile.type'
    
                    },
                }).then(function (res) {
    
                    if (res.status == 200) {
    
                        navigate("/main/products/")
                    }
                })
                    .catch(function (error) {
                        toast.error("Faild to update book")
                        setSubmit(false)
                    })
            }
            }
           
    }

    return (

        <div className='flex flex-col gap-2 items-end pt-2 h-fit' >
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
            <form className='w-full pt-4' >
                <div className='flex items-center justify-between' >
                    <div className='flex items-center gap-2' >
                        <IoArrowBack size={45} style={{ cursor: "pointer", backgroundColor: "white", borderRadius: "0.5rem", padding: "0.5rem" }} onClick={() => navigate("/main/products/")} />
                        <p className='font-bold' >Back</p>
                    </div>
                    <button type='submit' onClick={e => handellSubmit(e)} style={{ backgroundColor: "#071321" }} className='btn  w-2/6 flex items-center justify-center gap-1 bg-blue-600 p-2 text-white rounded-lg' >
                        <BiEdit />
                        Update</button>
                </div>
                <div className='form-div ' >

                    <div className="en-inputs">
                        <h1 className="pb-2 pl-3 text-xl font-medium leading-6 text-gray-900" >Product description in English</h1>
                        {/* name of book */}
                        <div>
                            <label htmlFor="email" className="pl-2 block text-sm font-medium leading-6 text-gray-900">
                                Book name:
                            </label>
                            <div className="mt-2">
                                <input
                                    onChange={e => handellChangeName(e)}
                                    id="name"
                                    name="name"
                                    type="text"
                                    autoComplete="name"
                                    placeholder='Book name'
                                    required
                                    value={bookName}
                                    className="pl-3 block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
                                />
                            </div>
                        </div>
                        {/* ages */}
                        <div>
                            <label htmlFor="email" className="pl-2 block text-sm font-medium leading-6 text-gray-900">
                                Age
                            </label>
                            <div className="mt-2">
                                <input
                                    id="age"
                                    name="age"
                                    type="text"
                                    autoComplete="age"
                                    required
                                    placeholder='Appropriate age to read the book'
                                    value={ages}
                                    onChange={e => handellChangeAges(e)}
                                    className="pl-3 block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
                                />
                            </div>
                        </div>
                        {/* about */}
                        <div className="col-span-full">
                            <label htmlFor="about" className="pl-2 block text-sm font-medium leading-6 text-gray-900">
                                About
                            </label>
                            <div className="mt-2">
                                <CKEditor id="editorAr"
                                    editor={ClassicEditor}
                                    data={about}
                                    onChange={(e, editor) => {
                                        handellChangeAbout(e, editor);
                                    }}

                                />
                            </div>

                        </div>
                    </div>
                    <div className="ar-inputs">
                        <h1 className="pb-2 pl-3 text-xl font-medium leading-6 text-gray-900" >Product description in Arabic</h1>
                        {/* name of book */}
                        <div>
                            <label htmlFor="email" className="pl-2 block text-sm font-medium leading-6 text-gray-900">
                                Book name:
                            </label>
                            <div className="mt-2">
                                <input
                                    onChange={e => handellChangeNameAr(e)}
                                    id="name"
                                    name="name"
                                    type="text"
                                    autoComplete="name"
                                    placeholder='Book name'
                                    required
                                    value={bookNameAr}
                                    className="pl-3 block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
                                />
                            </div>
                        </div>
                        {/* ages */}
                        <div>
                            <label htmlFor="email" className="pl-2 block text-sm font-medium leading-6 text-gray-900">
                                Age
                            </label>
                            <div className="mt-2">
                                <input
                                    id="age"
                                    name="age"
                                    type="text"
                                    autoComplete="age"
                                    required
                                    placeholder='Appropriate age to read the book'
                                    value={agesAr}
                                    onChange={e => handellChangeAgesAr(e)}
                                    className="pl-3 block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
                                />
                            </div>
                        </div>
                        {/* about */}
                        <div className="col-span-full">
                            <label htmlFor="about" className="pl-2 block text-sm font-medium leading-6 text-gray-900">
                                About
                            </label>
                            <div className="mt-2">
                                <CKEditor
                                    editor={ClassicEditor}
                                    data={aboutAr}
                                    onChange={(e, editor) => {
                                        handellChangeAboutAr(e, editor);
                                    }}

                                />
                            </div>

                        </div>
                    </div>
                    <div className="img-input ">
                        <h1 className="pb-2 pl-3 text-xl font-medium leading-6 text-gray-900" >Product image</h1>
                        <div className='relative contanir flex flex-col gap-2 justify-center items-center' >
                            <img className={`${imgStyle} rounded-2xl w-full p-2 absolute top-0 left-0 h-full`} src={imgName} />
                            <CiImageOn size={40} style={{ color: "gray" }} />
                            <label htmlFor='img-file' className={`${labelHidde} cursor-pointer text-sm font-medium`} >Click to Upload</label>
                            <input onChange={e => hundellChangeImg(e)} type='file' id='img-file' accept='image/*' />
                            <label htmlFor='img-file' className={`${labelStyle} hidden cursor-pointer text-sm font-medium`} >Click to Change</label>
                        </div>
                    </div>
                    <div className='status-box ' >
                        <h1 className="pb-2 pl-3 text-xl font-medium leading-6 text-gray-900" >Status</h1>
                        <div style={{ flexDirection: "row", gap: "1rem", alignItems: "center", justifyContent: "start", paddingLeft: "0.7rem" }} >
                            {status == "Private" ?
                                <input defaultChecked onChange={e => handellChangePrivate(e)} className='rounded-md cursor-pointer' id='check' type='checkbox' /> :
                                <input onChange={e => handellChangePrivate(e)} className='rounded-md cursor-pointer' id='check' type='checkbox' />
                            }
                            <label className='text-sm font-medium leading-6 text-gray-500' htmlFor='check' >Private Book</label>
                        </div>

                    </div>
                    <div className="catrgory-box">
                        <div className="sm:col-span-3 w-full">
                            <h1 className="pb-2 pl-3 text-xl font-medium leading-6 text-gray-900" >Category</h1>
                            <label htmlFor="country" className="pl-3 block text-sm font-medium leading-6 text-gray-900">
                                Choose Category:
                            </label>
                            <div className="mt-2 w-full">

                                <select

                                    onChange={e => handellChangeCategory(e)}
                                    id="country"
                                    name="country"
                                    autoComplete="country-name"
                                    value={category}
                                    required
                                    className="cursor-pointer block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-indigo-600  sm:text-sm sm:leading-6"
                                >
                                    <option></option>
                                    {
                                        categories ? categories.map(category => [
                                            <option value={category.id} >{category.name_en}</option>
                                        ]) :
                                            <Skeleton animation="wave" width={200} height={20} />
                                    }

                                </select>
                            </div>
                        </div>

                    </div>


                    {/* URL */}
                    <div className="url-box">
                        <lable className="pb-2 pl-3 text-xl font-medium leading-6 text-gray-900">
                            URL: 
                        </lable>
                        <div className="mt-2">
                            <input
                                onChange={(e) => handellChangeUrl(e)}
                                id="url"
                                name="url"
                                type="url"
                                placeholder="Product URL"
                                required
                                value={url}
                                className="pl-3 block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
                            />
                            {errors.url && <p className="text-sm font-medium text-red-500">{errors.url}</p>}
                        </div>
                    </div>
                </div>
                <button onClick={() => cancel()} className='border-0 mb-8 text-red-700 font-bold ' type='reset' > Cancel</button>
            </form>
        </div>


    )
}
