import TextField from '@mui/material/TextField';
import clsx from 'clsx';
import { useState } from 'react';
import toast from 'react-hot-toast';
import { GrAddCircle } from 'react-icons/gr';
import { MdCancel } from 'react-icons/md';

export default function AddCategory({ submit, close }) {
  const [name, setName] = useState()
  const [nameAr, setNameAr] = useState()
  const [descriptionAr, setDescriptionAr] = useState()
  const [descriptionEn, setDescriptionEn] = useState()
  const [color, setColor] = useState()
  const [chossen, setChossen] = useState()

  const handellChangeName = (e) => {
    setName(e.target.value)
  }

  const handellChangeNameAr = (e) => {
    setNameAr(e.target.value)
  }

  const handellChangeDescriptionAr = (e) => {
    setDescriptionAr(e.target.value)
  }

  const handellChangeDescriptionEn = (e) => {
    setDescriptionEn(e.target.value)
  }

  const handellChangeColor = (num, value) => {
    setChossen(num)
    setColor(value)

  }

  const handellSubmit = () => {
    if (color == undefined, name == "", nameAr == "", descriptionAr == "", descriptionEn == "") {
      toast.error("Please fill in all fields")
    } else {
      submit(name, nameAr, color, descriptionEn, descriptionAr)
      setName("")
      setNameAr("")
      setDescriptionAr("")
      setDescriptionEn("")
      setColor("")
      setChossen()
    }
  }

  return (
    <div className='w-2/3 p-3 bg-white h-fit rounded-lg' >
      <div className='flex w-full flex-wrap gap-x-10 gap-4 justify-center' >
        {/* name */}
        <div className='w-2/5' >
          <label htmlFor="email" className="block text-sm font-medium leading-6 text-gray-900">
            English Name
          </label>
          <div className="mt-2">
            <input
              id="name"
              name="name"
              type="text"
              autoComplete="name"
              required
              value={name}
              onChange={e => handellChangeName(e)}
              className="pl-1 block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
            />
          </div>
        </div>
        <div className='w-2/5'>
          <label htmlFor="email" className="block text-sm font-medium leading-6 text-gray-900">
            Arabic Name
          </label>
          <div className="mt-2">
            <input
              id="name"
              name="name"
              type="text"
              autoComplete="name"
              required
              value={nameAr}
              onChange={e => handellChangeNameAr(e)}
              className="text-right pl-1 block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
            />
          </div>
        </div>
        {/* description */}
        <div className='w-2/5'>
          <label htmlFor="description-en" className="block text-sm font-medium leading-6 text-gray-900">
            English Description
          </label>
          <div className="mt-2">
            <textarea
              id="description-en"
              name="description-en"
              autoComplete="description-en"
              required
              placeholder='Write a description about the Category ...'
              value={descriptionEn}
              onChange={e => handellChangeDescriptionEn(e)}
              className="pl-1 block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
            ></textarea>
          </div>
        </div>
        <div className='w-2/5'>
          <label htmlFor="description-en" className="block text-sm font-medium leading-6 text-gray-900">
            Arabic Description
          </label>
          <div className="mt-2">
            <textarea
              id="description-en"
              name="description-en"
              autoComplete="description-en"
              required
              value={descriptionAr}
              placeholder='... اكتب وصف عن هذه الفئة'
              onChange={e => handellChangeDescriptionAr(e)}
              className="pl-1 block w-full text-right rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
            ></textarea>
          </div>
        </div>
      </div>

      {/* background color */}
      <div className='pl-12 pt-4'>
        <label htmlFor="email" className="block text-sm font-medium leading-6 text-gray-900">
          Background Color
        </label>
        <div className="w-full">
          <div className='flex gap-4' >
            <div onClick={() => handellChangeColor(0, "#EEA4A4")} style={{ backgroundColor: "#EEA4A4" }}
              className={
                clsx(
                  `w-4 h-4 rounded-md cursor-pointer`,
                  {
                    "border bottom-3 border-blue-800"
                      : chossen == 0
                  }
                )
              } >
            </div>
            <div onClick={() => handellChangeColor(1, "#EEC7A4")} style={{ backgroundColor: "#EEC7A4" }}
              className={
                clsx(
                  `w-4 h-4 rounded-md cursor-pointer`,
                  {
                    "border bottom-3 border-blue-800"
                      : chossen == 1
                  }
                )
              } >
            </div>
            <div onClick={() => handellChangeColor(2, "#F2F0B5")} style={{ backgroundColor: "#F2F0B5" }}
              className={
                clsx(
                  `w-4 h-4 rounded-md cursor-pointer`,
                  {
                    "border bottom-3 border-blue-800"
                      : chossen == 2
                  }
                )
              } >
            </div>
            <div onClick={() => handellChangeColor(3, "#C4EEA4")} style={{ backgroundColor: "#C4EEA4" }}
              className={
                clsx(
                  `w-4 h-4 rounded-md cursor-pointer`,
                  {
                    "border bottom-3 border-blue-800"
                      : chossen == 3
                  }
                )
              } >
            </div>
            <div onClick={() => handellChangeColor(4, "#D7EAE9")} style={{ backgroundColor: "#D7EAE9" }}
              className={
                clsx(
                  `w-4 h-4 rounded-md cursor-pointer`,
                  {
                    "border bottom-3 border-blue-800"
                      : chossen == 4
                  }
                )
              } >
            </div>
            <div onClick={() => handellChangeColor(5, "#9DA5E9")} style={{ backgroundColor: "#9DA5E9" }}
              className={
                clsx(
                  `w-4 h-4 rounded-md cursor-pointer`,
                  {
                    "border bottom-3 border-blue-800"
                      : chossen == 5
                  }
                )
              } >
            </div>
            <div onClick={() => handellChangeColor(6, "#C9A4EE")} style={{ backgroundColor: "#C9A4EE" }}
              className={
                clsx(
                  `w-4 h-4 rounded-md cursor-pointer`,
                  {
                    "border bottom-3 border-blue-800"
                      : chossen == 6
                  }
                )
              } >
            </div>
            <div onClick={() => handellChangeColor(7, "#EEA4D9")} style={{ backgroundColor: "#EEA4D9" }}
              className={
                clsx(
                  `w-4 h-4 rounded-md cursor-pointer`,
                  {
                    "border bottom-3 border-blue-800"
                      : chossen == 7
                  }
                )
              } >
            </div>
            <div onClick={() => handellChangeColor(8, "#A4D3EE")} style={{ backgroundColor: "#A4D3EE" }}
              className={
                clsx(
                  `w-4 h-4 rounded-md cursor-pointer`,
                  {
                    "border bottom-3 border-blue-800"
                      : chossen == 8
                  }
                )
              } >
            </div>
          </div>
        </div>
      </div>

      <div className='flex gap-2 justify-end pr-12 pt-2' >

        <button onClick={() => handellSubmit()} type='submit' className='btn-add-pro btn flex items-center justify-center gap-1 bg-blue-600 p-2 text-white rounded-lg w-28' >
          <GrAddCircle />
          Add</button>
        <button type='reset' style={{ backgroundColor: "#071321" }} onClick={() => close()} className='btn flex items-center justify-center gap-1  p-2 text-white rounded-lg w-28'>
          <MdCancel style={{ color: "white" }} />
          cancel</button>
      </div>

    </div>
  )
}
