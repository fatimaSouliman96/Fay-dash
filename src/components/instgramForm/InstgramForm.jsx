import axios from "axios"
import { useState } from "react"
import toast from "react-hot-toast"
import { baseUrl } from "../../constant/baseUrl"


export default function instgramForm({close, data, fetchData}) {

    const [ link, setLink] = useState(data[0]!==undefined?data[0].facebook:null)
    const [ linkInstgram, setLinkInstgram] = useState(data[0]!==undefined?data[0].instagram:null)
    const [ linkYouTube, setLinkYouTube] = useState(data[0]!==undefined?data[0].youtube:null)

    const handellChangeLink = (e) => {
        setLink(e.target.value)
    }
    const handellChangeLinkInstgram = (e) => {
        setLinkInstgram(e.target.value)
    }
    const handellChangeLinkYouTube = (e) => {
        setLinkYouTube(e.target.value)
    }

    const handellSubmit = (e) => {
        e.preventDefault()
        let dataForm = new FormData()
        
        {link !== data[0].facebook?dataForm.append("facebook", link):null}
        {linkInstgram !== data[0].instagram?dataForm.append("instagram", linkInstgram):null}
        {linkYouTube !== data[0].youtube?dataForm.append("youtube", linkYouTube):null}
        dataForm.append("_method", "put")
        console.log(dataForm.get("facebook"))
        axios.request({
            url:`${baseUrl}api/dashboard/social/edit/${data[0].id}`,
            method:"post",
            data: dataForm,
            headers: {
                "Authorization": `Bearer ${localStorage.getItem("token")}`,
                "Accept": "Application/json",
                "Access-Control-Allow-Headers": "Origin, X-Requested-With, Content-Type, Accept",
                'Access-Control-Allow-Origin': '*',
                'Access-Control-Allow-Methods': 'GET, POST, OPTIONS, PUT, PATCH, DELETE',
        
              }
        }).then(function(res){
            toast.success("The social links edited successfully")
            fetchData()
            close()
        }).catch(function(error){
            toast.error("Faild to edit social links")
        })
    }
    return (
        <div className='bg-white w-1/2 mt-16 rounded-lg h-fit p-2' >
            <h1 className="pl-1 block text-lg font-bold leading-6 text-gray-900" >Social Links</h1>
            <form className="pt-2" >
                <div>
                    <label htmlFor="email" className="pl-1 block text-sm font-medium leading-6 text-gray-900">
                        FaceBook Link:
                    </label>
                    <div className="mt-2">
                        <input
                            onChange={e => handellChangeLink(e)}
                            id="link"
                            name="link"
                            type="url"
                            autoComplete="link"
                            placeholder='http/link.com'
                            required
                            value={link}
                            className="pl-3 block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
                        />
                    </div>
                </div>
                <div>
                    <label htmlFor="email" className="pt-2 pl-1 block text-sm font-medium leading-6 text-gray-900">
                    Instagram Link:
                    </label>
                    <div className="mt-2">
                        <input
                            onChange={e => handellChangeLinkInstgram(e)}
                            id="link"
                            name="link"
                            type="url"
                            autoComplete="link"
                            placeholder='http/link.com'
                            required
                            value={linkInstgram}
                            className="pl-3 block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
                        />
                    </div>
                </div>
                <div>
                    <label htmlFor="email" className="pt-2 pl-1 block text-sm font-medium leading-6 text-gray-900">
                        YouTube Link:
                    </label>
                    <div className="mt-2">
                        <input
                            onChange={e => handellChangeLinkYouTube(e)}
                            id="link"
                            name="link"
                            type="url"
                            autoComplete="link"
                            placeholder='http/link.com'
                            required
                            value={linkYouTube}
                            className="pl-3 block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
                        />
                    </div>
                </div>
                <div className='flex gap-10 pt-4 justify-center w-full' >
                    <button onClick={e => handellSubmit(e)} type='submit' className='w-1/2 h-12 font-bold' style={{ backgroundColor: "green", color:"white", padding:"0.5rem", borderRadius: "0.5rem" }} >Edit</button>
                    <button className='w-1/2 h-12 font-bold' onClick={() => close()} type='reset' style={{ backgroundColor: "#071321", color:"white", padding:"0.5rem", borderRadius: "0.5rem"  }}  >Cancel</button>
                </div>
            </form>
        </div>
    )
}
