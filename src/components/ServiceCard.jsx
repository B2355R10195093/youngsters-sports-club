import React from 'react'

const ServiceCard = (props) => {

  const handleBooking = () => {
    alert("Booking successful for " + props.heading)
  }

  return (
    
    <div className="bg-white rounded-2xl shadow-gray-500 hover:shadow-lg transition duration-300 overflow-hidden flex flex-col">

      {/* Image */}
      <img 
        src={props.image} 
        alt="service" 
        className="w-full h-50 object-cover"
      />

      {/* Content */}
      <div className="p-4 flex flex-col flex-grow">

        <h1 
          style={{fontFamily: "Book antiqua, sans-serif"}} 
          className="text-xl font-semibold border-b pb-2"
        >
          {props.heading}
        </h1>

        {props.discription && (
          <p 
            style={{fontFamily: "Arial, sans-serif"}} 
            className="text-gray-700 text-sm mt-2 flex-grow"
          >
            {props.discription}
          </p>
        )}

        <p className="text-green-600 font-bold mt-3">
          ₹ {props.price}
        </p>

        <button 
          onClick={handleBooking}
          className="bg-gray-700 hover:bg-blue-500 text-white px-4 py-2 mt-3 rounded-md transition"
        >
          Book Now
        </button>

      </div>

    </div>

  )
}

export default ServiceCard