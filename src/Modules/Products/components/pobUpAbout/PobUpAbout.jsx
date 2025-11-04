import { BiCloset } from 'react-icons/bi'
import '../style/cardBook.css'
import { CgClose } from 'react-icons/cg'
import clsx from 'clsx'

export default function PobUpAbout({ name, about, close, ar }) {
    return (
        <div className='card-book h-full border rounded-lg more-about' >
              <CgClose onClick={() => close()} style={{ color: "#071321", marginLeft: "90%", marginTop: "1rem", position:"absolute", cursor: "pointer" }} />
            <div className='w-full flex flex-col h-full p-2 overflow-y-scroll' >
                <h1 className={
                    clsx(
                        'text-left font-bold text-sm',
                        {
                            'text-right pr-10 pt-4'
                            : ar == true
                        }
                    )
                } >{name}</h1>
                <p className={
                    clsx(
                        `h-24 w-full text-sm p-2 text-left `,
                        {
                            "text-right pr-10"
                            : ar == true
                        }
                        
                    )
                } dangerouslySetInnerHTML={{ __html: about}}  />
            </div>

        </div>
    )
}
