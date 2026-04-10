import React, { useState } from 'react'

const Login = () => {

  const [formData, setFormData] = useState({
    email: "",
    password: ""
  })

  const [isLoggedIn, setIsLoggedIn] = useState(false)

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    if (formData.email && formData.password) {
      setIsLoggedIn(true)
    } else {
      alert("Please fill all fields ❌")
    }
  }

  return (
    <div className='min-h-screen flex items-center justify-center bg-gray-100'>

      <div className='bg-white p-8 rounded-lg shadow-lg w-full max-w-md'>

        {
          isLoggedIn ? (
            <h2 className='text-2xl font-bold text-center'>
              Welcome {formData.email} 🎉
            </h2>
          ) : (
            <>
              <h2 className='text-2xl font-bold mb-6 text-center'>Login</h2>

              <form onSubmit={handleSubmit}>

                {/* Email */}
                <div className='mb-4'>
                  <label className='block mb-2'>Email</label>
                  <input
                    type='email'
                    name='email'
                    placeholder='Enter email'
                    value={formData.email}
                    onChange={handleChange}
                    className='w-full px-3 py-2 border rounded'
                  />
                </div>

                {/* Password */}
                <div className='mb-6'>
                  <label className='block mb-2'>Password</label>
                  <input
                    type='password'
                    name='password'
                    placeholder='Enter password'
                    value={formData.password}
                    onChange={handleChange}
                    className='w-full px-3 py-2 border rounded'
                  />
                </div>

                <button
                  type='submit'
                  className='w-full bg-blue-500 text-white py-2 rounded'
                >
                  Login
                </button>

              </form>
            </>
          )
        }

      </div>

    </div>
  )
}

export default Login