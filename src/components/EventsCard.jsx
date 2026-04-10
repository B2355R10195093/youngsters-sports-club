import React from 'react'

const EventsCard = ({image,title,date,description}) => {
  return (

    <div className='bg-white shadow-lg rounded-xl overflow-hidden '>

      <img
        src={image}
        alt={title}
        className='w-full h-80 object-cover'
      />

      <div className='p-4'>

        <h2 className='text-xl font-bold'>
          {title}
        </h2>

        <p className='text-gray-500 text-sm mt-1'>
          {date}
        </p>

        <p className='text-gray-600 mt-2'>
          {description}
        </p>

       

      </div>

    </div>

  )
}

export default EventsCard