
import React from 'react'

export default function CardCount({data}) {
  console.log(data.count)
  return (
    <div className='bg-white rounded-lg p-2 w-1/3 h-32 pl-4' >
      <h1 className='text-gray-700' >{data.title}</h1>
      <div className='pt-4' >
        <h1 className='text-5xl font-bold' >
         { data.count}
          </h1>
          
        <sup className='pl-14 pb-12 text-base text-gray-700'>{data.name_count}</sup>
      </div>
    </div>
  )
}
