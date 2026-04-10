import React from 'react'
import EventsCard from '../components/EventsCard'
import image from '../assets/images/events.jpeg'

const Events = () => {
 

  const eventDetail = [

    {
      image:image,
      title:"Snooker tournament 2k25 Grand Finale",
      dates:"21 Oct 2025",
      description: "Winter Olympics 2K25 Grand Finale Results (21 Oct). Snooker Professional Champion: Mr. Rajesh Maghlani, Runner-up: Mr. Neeraj Soni. Chess Championship Champion: Mr. Rudra Shukla, Runner-up: Mr. Arnav Jha. Congratulations to all champions and participants for making the tournament a great success."
      
    }

    

  ]


  return (
    <div>

      {/* Heading */}
      <div className='w-full  text-black bg-gray-100 h-30 flex items-center justify-center'>
        <h1 style={{fontFamily:"Time new roman, sans-serif"}} className='text-4xl font-bold'>Upcoming Events</h1>
      </div>

      {/* Marquee */}
      <div className='bg-purple-100 overflow-hidden'>
        <p className='inline-block animate-marquee text-2xl whitespace-nowrap'>
          Join exciting sports event at Youngster's Sports Club
        </p>
      </div>

      {/* Event Cards */}

      <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-12 p-8 '>

        {eventDetail.map((event,index)=>(
          <EventsCard
            key={index}
            image={event.image}
            title={event.title}
            date={event.dates}
            description={event.description}
          />
        ))}

      </div>

    </div>
  )
}

export default Events