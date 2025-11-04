import { FaStar } from 'react-icons/fa6'
import img from '../../../../assets/book.png'
import clsx from 'clsx'
import { useState } from 'react'
import { FaRegStar } from "react-icons/fa6";
import { FaStarHalfAlt } from "react-icons/fa";

export default function CardRating() {
  const [rate, setRate] = useState(2.2)

  return (
    <div className='w-full h-full flex flex-col items-start p-3 rounded-lg bg-white' >
      <h1 className='text-lg font-medium' >Simplified Instructions 1</h1>
      <div className='flex w-full justify-between pt-2 gap-3' >
        <img src={img} className='w-2/5' />
        <div className='w-2/3'>
            <p className='text-left text-base font-medium' >Customer ratings</p>
            <div style={{backgroundColor:"#D7E6EA"}} className='mt-4 total-rating p-2 w-full flex justify-between items-center rounded-lg' >
              <div className='flex flex-col ' >
              <p className='text-sm' >4.7 out of 5</p>
              <span className='text-xs text-gray-800 text-left' >Total rating</span>
              </div>
              <div className='flex flex-col gap-1 justify-end'>
                <ul className='flex gap-3 w-1/2' >
                  <li>
                    {
                      rate == 1 || rate > 1 ? <FaStar style={{color:"#071321"}} /> :
                      rate < 1 && rate > 0 ?<FaStarHalfAlt style={{color:"#071321"}} />:
                      <FaRegStar   />
                    }
                    </li>
                  <li>
                    {
                      rate == 2 || rate > 2 ? <FaStar style={{color:"#071321"}} /> :
                      rate < 2 && rate > 1 ?<FaStarHalfAlt style={{color:"#071321"}} />:
                      <FaRegStar  />
                    }
                    </li>
                  <li>
                    {
                      rate == 3 || rate > 3 ? <FaStar style={{color:"#071321"}} /> :
                      rate < 3 && rate > 2 ?<FaStarHalfAlt style={{color:"#071321"}} />:
                      <FaRegStar />
                    }
                    </li>
                  <li>
                    {
                      rate == 4 || rate > 4 ? <FaStar style={{color:"#071321"}} /> :
                      rate < 4 && rate > 3 ?<FaStarHalfAlt style={{color:"#071321"}} />:
                      <FaRegStar />
                    }
                    </li>
                  <li>
                    {
                      rate == 5 ? <FaStar style={{color:"#071321"}} /> :
                      rate < 5 && rate > 4 ?<FaStarHalfAlt style={{color:"#071321"}} />:
                      <FaRegStar />
                    }
                    </li>
                </ul>
                <span className='text-gray-800 text-xs text-right' >40 readers rated</span>
              </div>
            
            </div>
            <div className='pt-2 flex flex-col px-2 gap-2' >
              {/* 5 stars */}
                <div className='flex justify-between items-center' >
                  <p className='text-sm' >5 Stars</p>
                  <ul className='flex gap-3' >
                  <li><FaStar style={{color:"#D7E6EA"}} /></li>
                  <li><FaStar style={{color:"#D7E6EA"}} /></li>
                  <li><FaStar style={{color:"#D7E6EA"}} /></li>
                  <li><FaStar style={{color:"#D7E6EA"}} /></li>
                  <li><FaStar style={{color:"#D7E6EA"}} /></li>
                  </ul>
                  <p className='text-lg' >10 rates</p>
                </div>
                {/* 4 stars */}
                <div className='flex justify-between items-center' >
                  <p className='text-sm' >4 Stars</p>
                  <ul className='flex gap-3' >
                  <li><FaStar style={{color:"#D7E6EA"}} /></li>
                  <li><FaStar style={{color:"#D7E6EA"}} /></li>
                  <li><FaStar style={{color:"#D7E6EA"}} /></li>
                  <li><FaStar style={{color:"#D7E6EA"}} /></li>
                  <li><FaRegStar style={{color:"#a5a4a4"}} /></li>
                  </ul>
                  <p className='text-lg' >10 rates</p>
                </div>
                {/* 3 stars */}
                <div className='flex justify-between items-center' >
                  <p className='text-sm' >4 Stars</p>
                  <ul className='flex gap-3' >
                  <li><FaStar style={{color:"#D7E6EA"}} /></li>
                  <li><FaStar style={{color:"#D7E6EA"}} /></li>
                  <li><FaStar style={{color:"#D7E6EA"}} /></li>
                  <li><FaRegStar style={{color:"#a5a4a4"}} /></li>
                  <li><FaRegStar style={{color:"#a5a4a4"}} /></li>
                  </ul>
                  <p className='text-lg' >10 rates</p>
                </div>
                {/* 2 stars */}
                <div className='flex justify-between items-center' >
                  <p className='text-sm' >4 Stars</p>
                  <ul className='flex gap-3' >
                  <li><FaStar style={{color:"#D7E6EA"}} /></li>
                  <li><FaStar style={{color:"#D7E6EA"}} /></li>
                  <li><FaRegStar style={{color:"#a5a4a4"}} /></li>
                  <li><FaRegStar style={{color:"#a5a4a4"}} /></li>
                  <li><FaRegStar style={{color:"#a5a4a4"}} /></li>
                  </ul>
                  <p className='text-lg' >10 rates</p>
                </div>
                {/* 1 stars */}
                <div className='flex justify-between items-center' >
                  <p className='text-sm' >4 Stars</p>
                  <ul className='flex gap-3' >
                  <li><FaStar style={{color:"#D7E6EA"}} /></li>
                  <li><FaRegStar style={{color:"#a5a4a4"}} /></li>
                  <li><FaRegStar style={{color:"#a5a4a4"}} /></li>
                  <li><FaRegStar style={{color:"#a5a4a4"}} /></li>
                  <li><FaRegStar style={{color:"#a5a4a4"}} /></li>
                  </ul>
                  <p className='text-lg' >10 rates</p>
                </div>
            </div>
        </div>
      </div>
    </div>
  )
}
