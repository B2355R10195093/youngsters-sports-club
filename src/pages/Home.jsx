import React from 'react'
import video from '../assets/images/video.mp4'
import Service from './Service'
import Contact from './Contact'
import Footer from '../components/Footer'
import About from './About'

const Home = () => {

  const handleJoin = () => {
  alert("Welcome to Youngster's Sports Club!")
}
 return (
  <div>

   {/* Hero Section */}
   <div className='relative w-full'>
    <video src={video} autoPlay loop muted className='object-cover w-full h-screen'/>

    <div className='absolute inset-0 flex flex-col items-center justify-center text-white text-center '>
      <h1 style={{fontFamily: "Americana BT, sans-serif"}} className='text-4xl md:text-6xl font-bold mt-40'>Youngster's Sports Club</h1>
      <p style={{fontFamily: "Arial, sans-serif"}} className='mt-4 text-lg md:text-xl max-w-2xl'>
        Welcome to Youngster's Sports Club – Where Passion Meets Performance
      </p>

       <button 
 onClick={handleJoin}
 className="mt-6 bg-amber-500 hover:bg-amber-600 px-6 py-3 rounded-lg text-white font-semibold"
>
 Join Now
</button>

    </div>
   </div>

   {/* Marquee */}
   <div className="text-black overflow-hidden">
    <p style={{fontFamily: "Arial, sans-serif"}} className="inline-block animate-marquee whitespace-nowrap py-3 px-2 font-bold text-lg text-gray-800">
      🏆 One Club, Every Sport — Unlock Your Potential in Chess, Cricket, Pool, and Football ⚽🏏🎱♟
    </p>
   </div>

   {/* Services */}
   <section>
    <Service/>
   </section>

   {/* About */}
   <section>
    <About/>
   </section>

   {/* Contact */}
   <section>
    <Contact/>
   </section>

   {/* Footer */}
   <section>
    <Footer/>
   </section>

  </div>
 )
}

export default Home