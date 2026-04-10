import React, { useState } from 'react'
import Map from '../components/Map'

const Contact = () => {

const [formData, setFormData] = useState({
  name: "",
  age: "",
  gender: "",
  mobile: "",
  email: "",
  address: "",
  sports: ""
})

const handleChange = (e) => {
  setFormData({
    ...formData,
    [e.target.name]: e.target.value
  })
}

const handleSubmit = (e) => {
  e.preventDefault()

  console.log(formData)

  alert("Message Submitted Successfully ✅")

  setFormData({
    name: "",
    age: "",
    gender: "",
    mobile: "",
    email: "",
    address: "",
    sports: ""
  })
}

  return (
    <div className='bg-gray-100 py-10'>

      {/* Title */}
      <h1 
        style={{fontFamily: "Americana BT, serif"}} 
        className='text-center text-5xl py-3 text-gray-600 font-bold'
      >
        Contact Us
      </h1>


      <div className='max-w-7xl mx-auto grid md:grid-cols-2 gap-10 px-10'>

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className='bg-white p-6 rounded-xl shadow-lg grid grid-cols-2 gap-4'
        >

          {/* Name */}
          <div>
            <label className="text-sm font-medium block mb-1">Name</label>
            <input
              type="text"
              name="name"
              placeholder="enter your name"
              value={formData.name}
              onChange={handleChange}
              className='border border-gray-300 rounded-md p-2 text-sm w-full'
            />
          </div>

          {/* Age */}
          <div>
            <label className="text-sm font-medium block mb-1">Age</label>
            <input
              type="text"
              name="age"
              placeholder="enter your age"
              value={formData.age}
              onChange={handleChange}
              className='border border-gray-300 rounded-md p-2 text-sm w-full'
            />
          </div>

          {/* Gender */}
          <div>
            <label className="text-sm font-medium block mb-1">Gender</label>
            <select
              name="gender"
              value={formData.gender}
              onChange={handleChange}
              className="border border-gray-300 rounded-md p-2 text-sm w-full"
            >
              <option value="">Select Gender</option>
              <option>Male</option>
              <option>Female</option>
            </select>
          </div>

          {/* Mobile */}
          <div>
            <label className="text-sm font-medium block mb-1">Mobile Number</label>
            <input
              type="text"
              name="mobile"
              placeholder="enter your mobile number"
              value={formData.mobile}
              onChange={handleChange}
              className='border border-gray-300 rounded-md p-2 text-sm w-full'
            />
          </div>

          {/* Email */}
          <div>
            <label className="text-sm font-medium block mb-1">Email</label>
            <input
              type="email"
              name="email"
              placeholder="enter your email"
              value={formData.email}
              onChange={handleChange}
              className='border border-gray-300 rounded-md p-2 text-sm w-full'
            />
          </div>

          {/* Address */}
          <div>
            <label className="text-sm font-medium block mb-1">Address</label>
            <input
              type="text"
              name="address"
              placeholder="enter your address"
              value={formData.address}
              onChange={handleChange}
              className='border border-gray-300 rounded-md p-2 text-sm w-full'
            />
          </div>

          {/* Sports */}
          <div className="col-span-2">
            <label className="text-sm font-medium block mb-1">Select Sports</label>
            <select
              name="sports"
              value={formData.sports}
              onChange={handleChange}
              className="border border-gray-300 rounded-md p-2 text-sm w-full"
            >
              <option value="">Select Sports</option>
              <option>Pool</option>
              <option>Table Tennis</option>
              <option>Snooker</option>
              <option>Carrom</option>
              <option>Ludo</option>
            </select>
          </div>

          <button
            type="submit"
            className='col-span-2 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-md'
          >
            Submit
          </button>

        </form>


        {/* Right side content */}
        <div className='bg-white p-6 rounded-xl shadow-lg'>

          <h2 
            style={{fontFamily: "Time new roman, sans-serif"}} 
            className="text-3xl font-bold mb-4"
          >
            Youngster's Sports Club
          </h2>

          <p  
            style={{fontFamily: "Arial, sans-serif"}} 
            className="text-gray-600 mb-6 leading-relaxed"
          >
            Youngster's Sports Club is dedicated to promoting fitness, teamwork, and sportsmanship among young athletes.
            Our club provides a supportive environment where players can develop their skills and improve their fitness.
          </p>

          <h3 className="text-xl font-semibold mb-3">
            Contact Information
          </h3>

          <p className="mb-2">📍 Location: Satna, Madhya Pradesh</p>
          <p className="mb-2">📞 Phone: 89895 14999</p>
          <p className="mb-4">📧 Email: yonstersports@gmail.com</p>

          <h3 className="text-xl font-semibold mb-3">
            Follow Us
          </h3>

          <div className="flex gap-4 text-blue-600">
            <a href="https://www.instagram.com/youngsters.sportsclub">Instagram</a>
            <a href=" https://share.google/r7Xhz98IaSSbBGybi">Google</a>
            <a href="https://youtube.com/@youngsterssportsclubs">YouTube</a>
          </div>

        </div>

      </div>

      {/* Map */}
      <div className="mt-10">
        <Map/>
      </div>

    </div>
  )
}

export default Contact