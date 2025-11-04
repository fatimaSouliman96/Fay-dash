import './style/addProduct.css'
import { useEffect, useState } from 'react';
import { GrAddCircle } from 'react-icons/gr';
import { useNavigate } from "react-router-dom";
import clsx from 'clsx';
import axios from 'axios';
import toast from 'react-hot-toast';
import { CircularProgress, Skeleton } from '@mui/material';
import { IoArrowBack } from 'react-icons/io5';
import { CiImageOn } from "react-icons/ci";
import close from '../../../assets/close.svg'
import add from '../../../assets/add.svg'
import { CKEditor } from '@ckeditor/ckeditor5-react';
import ClassicEditor from '@ckeditor/ckeditor5-build-classic';
import { baseUrl } from '../../../constant/baseUrl';
import { URLValidation } from '../../../validation/validation';


export default function AddProduct() {

    const navigate = useNavigate();
    const [submit, setSubmit] = useState(false)

    const [image, setImage] = useState("")
    const [bookName, setBookName] = useState()
    const [bookNameAr, setBookNameAr] = useState()
    const [agesAr, setAgesAr] = useState()
    const [ages, setAges] = useState()
    const [category, setCategory] = useState()

    const [about, setAbout] = useState()
    const [aboutAr, setAboutAr] = useState()

    const [status, setStatus] = useState("Public")

    const [imgName, setImgName] = useState()
    const [imgStyle, setImgStyle] = useState("hidden")
    const [labelHidde, setLabelHidde] = useState("")

    const [categories, setCategories] = useState([])
    const [url, setUrl] = useState("")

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

    const handleChangeUrl = (value) => {
        setUrl(value)
        if (!URLValidation.test(value)) {
            setErrors({ ...errors, url: "This link is invalid." })
        } else {
            setErrors({ ...errors, url: "" })
        }
        if (value == "") {
            setErrors({ ...errors, url: "" })
        }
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
        setImgStyle("block")
        setLabelHidde("hidden")
    }

    const handellChangePrivate = (e) => {
        if (e.target.checked == true) {
            setStatus("Private")

        } else {
            setStatus("Public")

        }
    }

    const handellChangeUrl = (e) => {
        const value = e.target.value;
        setUrl(value);

        if (!URLValidation.test(value)) {
            setErrors({ ...errors, url: "This url is not vaild" });
        } else {
            setErrors({ ...errors, url: "" });
        }
        if (value === "") {
            setErrors({ ...errors, url: "" });
        }
    }

    const isErrorsEmpty = () => {
        return Object.values(errors).every((error) => error === "");
    };

    const requird = () => {
        const fildes = {
            name: bookName,
            image: image,
            bookNameAr: bookNameAr,
            ageAr: agesAr,
            ageEn: ages,
            category: category,
            about: about,
            aboutAr: aboutAr,
            url: url
        };

        const newErrors = { ...errors }; // Start with current errors
        let hasError = false;

        Object.keys(fildes).forEach((field) => {
            const value = fildes[field];

            // Check if the field is empty or invalid
            if (!value || (typeof value === "string" && !value.trim())) {
                newErrors[field] = "This field is required."; // Error message in Arabic
                hasError = true;
            } else {
                newErrors[field] = ""; // Clear error if field is valid
            }
        });

        setErrors(newErrors); // Update errors
        return hasError;
    };


    const handellSubmit = async (e) => {
        e.preventDefault()

        if (!isErrorsEmpty() || requird()) {
            return;
        } else {
            setSubmit(true)
            let data = new FormData()
            data.append("name_en", bookName)
            data.append("name_ar", bookNameAr)
            data.append("image", image)
            data.append("category_id", parseInt(category))
            data.append("age_en", ages)
            data.append("age_ar", agesAr)
            data.append("about_en", about)
            data.append("about_ar", aboutAr)
            data.append("status", status)
            data.append("url", url)

            await axios.request({
                method: 'post',
                url: `${baseUrl}api/dashboard/products/store`,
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
                console.log(res)
                if (res.status == 200) {

                    navigate("/main/products/", { state: { done: "add" } })

                }
            })
                .catch(function (error) {

                    toast.error("Failed to add product")
                    setSubmit(false)
                    if (error.response.status == 422) {
                        toast.error("The file must be a file of type: pdf.")

                    }


                })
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
            setStatus("Public")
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
            <form className="w-full pt-4">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <IoArrowBack
                            size={45}
                            style={{
                                cursor: "pointer",
                                backgroundColor: "white",
                                borderRadius: "0.5rem",
                                padding: "0.5rem",
                            }}
                            onClick={() => navigate("/main/products/")}
                        />
                        <p className="font-bold">Back</p>
                    </div>
                    <button
                        type="submit"
                        onClick={(e) => handellSubmit(e)}
                        style={{ backgroundColor: "#071321" }}
                        className="btn w-2/6 flex items-center justify-center gap-1 bg-blue-600 p-2 text-white rounded-lg"
                    >
                        <GrAddCircle />
                        Create
                    </button>
                </div>

                <div className="form-div">
                    {/* English Inputs */}
                    <div className="en-inputs">
                        <h1 className="pb-2 pl-3 text-xl font-medium leading-6 text-gray-900">
                            Product description in English
                        </h1>

                        {/* Book Name */}
                        <div>
                            <label htmlFor="name" className="pl-2 block text-sm font-medium leading-6 text-gray-900">
                                Book name: <span className="text-red-500">*</span>
                            </label>
                            <div className="mt-2">
                                <input
                                    onChange={(e) => handellChangeName(e)}
                                    id="name"
                                    name="name"
                                    type="text"
                                    autoComplete="name"
                                    placeholder="Book name"
                                    required
                                    value={bookName}
                                    className="pl-3 block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
                                />
                                {errors.name && <p className="text-sm font-medium text-red-500">{errors.name}</p>}
                            </div>
                        </div>

                        {/* Ages */}
                        <div>
                            <label htmlFor="age" className="pl-2 block text-sm font-medium leading-6 text-gray-900">
                                Age <span className="text-red-500">*</span>
                            </label>
                            <div className="mt-2">
                                <input
                                    id="age"
                                    name="age"
                                    type="text"
                                    autoComplete="age"
                                    required
                                    placeholder="Appropriate age to read the book"
                                    value={ages}
                                    onChange={(e) => handellChangeAges(e)}
                                    className="pl-3 block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
                                />
                                {errors.ageEn && <p className="text-sm font-medium text-red-500">{errors.ageEn}</p>}
                            </div>
                        </div>

                        {/* About */}
                        <div className="col-span-full">
                            <label htmlFor="about" className="pl-2 block text-sm font-medium leading-6 text-gray-900">
                                About <span className="text-red-500">*</span>
                            </label>
                            <div className="mt-2">
                                <CKEditor
                                    editor={ClassicEditor}
                                    data="<p>Write a description about the book ...</p>"
                                    onChange={(e, editor) => {
                                        handellChangeAbout(e, editor);
                                    }}
                                />
                                {errors.about && <p className="text-sm font-medium text-red-500">{errors.about}</p>}
                            </div>
                        </div>
                    </div>

                    {/* Arabic Inputs */}
                    <div className="ar-inputs">
                        <h1 className="pb-2 pl-3 text-xl font-medium leading-6 text-gray-900">
                            Product description in Arabic
                        </h1>

                        {/* Name in Arabic */}
                        <div>
                            <label htmlFor="nameAr" className="pl-2 block text-sm font-medium leading-6 text-gray-900">
                                Book name: <span className="text-red-500">*</span>
                            </label>
                            <div className="mt-2">
                                <input
                                    onChange={(e) => handellChangeNameAr(e)}
                                    id="nameAr"
                                    name="nameAr"
                                    type="text"
                                    placeholder="Book name"
                                    required
                                    value={bookNameAr}
                                    className="pl-3 block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
                                />
                                {errors.bookNameAr && (
                                    <p className="text-sm font-medium text-red-500">{errors.bookNameAr}</p>
                                )}
                            </div>
                        </div>

                        {/* Ages in Arabic */}
                        <div>
                            <label htmlFor="ageAr" className="pl-2 block text-sm font-medium leading-6 text-gray-900">
                                Age <span className="text-red-500">*</span>
                            </label>
                            <div className="mt-2">
                                <input
                                    id="ageAr"
                                    name="ageAr"
                                    type="text"
                                    autoComplete="age"
                                    required
                                    placeholder="Appropriate age in Arabic"
                                    value={agesAr}
                                    onChange={(e) => handellChangeAgesAr(e)}
                                    className="pl-3 block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
                                />
                                {errors.ageAr && <p className="text-sm font-medium text-red-500">{errors.ageAr}</p>}
                            </div>
                        </div>

                        {/* About in Arabic */}
                        <div className="col-span-full">
                            <label htmlFor="aboutAr" className="pl-2 block text-sm font-medium leading-6 text-gray-900">
                                About <span className="text-red-500">*</span>
                            </label>
                            <div className="mt-2">
                                <CKEditor
                                    editor={ClassicEditor}
                                    data="<p>اكتب وصف عن هذا الكتاب...</p>"
                                    onChange={(e, editor) => {
                                        handellChangeAboutAr(e, editor);
                                    }}
                                />
                                {errors.aboutAr && (
                                    <p className="text-sm font-medium text-red-500">{errors.aboutAr}</p>
                                )}
                            </div>
                        </div>

                    </div>

                    {/* Image Upload */}
                    <div className="img-input">
                        <h1 className="pb-2 pl-3 text-xl font-medium leading-6 text-gray-900">
                            Product Image <span className="text-red-500">*</span>
                        </h1>
                        <div className="relative contanir flex flex-col gap-2 justify-center items-center">
                            <img
                                className={`${imgStyle} rounded-2xl w-full p-2 absolute top-0 left-0 h-full`}
                                src={imgName}
                            />
                            <CiImageOn size={40} style={{ color: "gray" }} />
                            <label htmlFor="img-file" className={`${labelHidde} cursor-pointer text-sm font-medium`}>
                                Click to Upload
                            </label>
                            <input onChange={(e) => hundellChangeImg(e)} type="file" id="img-file" accept="image/*" />

                        </div>
                        {image !== ""  && <label htmlFor="img-file" className={`cursor-pointer text-sm font-medium`}>
                                Click to change
                            </label>}
                        {errors.image && <p className="text-sm font-medium text-red-500">{errors.image}</p>}
                    </div>

                    {/* Category */}
                    <div className="catrgory-box">
                        <h1 className="pb-2 pl-3 text-xl font-medium leading-6 text-gray-900">
                            Category <span className="text-red-500">*</span>
                        </h1>
                        <label htmlFor="category" className="pl-3 block text-sm font-medium leading-6 text-gray-900">
                            Choose Category:
                        </label>
                        <div className="mt-2 w-full">
                            <select
                                onChange={(e) => handellChangeCategory(e)}
                                id="category"
                                name="category"
                                required
                                className="cursor-pointer w-full block rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
                            >
                                <option></option>
                                {categories
                                    ? categories.map((category) => <option value={category.id}>{category.name_en}</option>)
                                    : <Skeleton animation="wave" width={200} height={20} />}
                            </select>
                            {errors.category && <p className="text-sm font-medium text-red-500">{errors.category}</p>}
                        </div>
                    </div>

                    {/* Status Box */}
                    <div className="status-box">
                        <h1 className="pb-2 pl-3 text-xl font-medium leading-6 text-gray-900">Status</h1>
                        <div
                            style={{
                                flexDirection: "row",
                                gap: "1rem",
                                alignItems: "center",
                                justifyContent: "start",
                                paddingLeft: "0.7rem",
                            }}
                        >
                            <input
                                onChange={(e) => handellChangePrivate(e)}
                                className="rounded-md cursor-pointer"
                                id="check"
                                type="checkbox"
                            />
                            <label className="text-sm font-medium" htmlFor="check">
                                Private
                            </label>
                        </div>
                    </div>

                    {/* URL */}
                    <div className="url-box">
                        <h1 className="pb-2 pl-3 text-xl font-medium leading-6 text-gray-900">
                            URL: <span className="text-red-500">*</span>
                        </h1>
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
