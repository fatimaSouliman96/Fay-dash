import { IoSearch } from 'react-icons/io5'
import SliderRating from './components/slider/SliderRating'

export default function Rating() {
  return (
    <div>
      <header className='flex justify-between items-center py-2 px-4 bg-white rounded-lg mt-4' >
        <h1 className='font-bold text-lg' > Ratings </h1>
        <div className='flex relative w-1/3' >
          <IoSearch className='absolute left-2 top-3 text-gray-300' />
          <input placeholder='Book name' className='pl-8 rounded-md border-gray-300 w-full placeholder:text-gray-300' />
        </div>
      </header>
      <SliderRating />
    </div>
  )
}
