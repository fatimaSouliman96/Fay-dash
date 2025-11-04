import { useState } from "react"


export default function YouTubeForm({close}) {

    const [ link, setLink] = useState()

    const handellChangeLink = (e) => {
        setLink(e.target.value)
    }
    return (
        <div className='bg-white rounded-lg h-fit p-2' >
            <form>
                <div>
                    <label htmlFor="email" className="pl-2 block text-sm font-medium leading-6 text-gray-900">
                        YouTube Link:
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
                <div className='flex gap-10 pt-4 justify-center w-full' >
                    <button onClick={e => handellSubmit(e)} type='submit' className='w-1/2 h-12 font-bold' style={{ backgroundColor: "green", color:"white", padding:"0.5rem", borderRadius: "0.5rem" }} >Add</button>
                    <button className='w-1/2 h-12 font-bold' onClick={() => close()} type='reset' style={{ backgroundColor: "#071321", color:"white", padding:"0.5rem", borderRadius: "0.5rem"  }}  >Cancel</button>
                </div>
            </form>
        </div>
    )
}
