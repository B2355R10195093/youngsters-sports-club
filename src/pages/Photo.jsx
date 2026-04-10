import React, {useState} from 'react'

import image from '../assets/images/champ.jpeg'
import image1 from '../assets/images/madels.jpeg'
import image2 from '../assets/images/club.jpeg'
import image3 from '../assets/images/image3.jpeg'
import image4 from '../assets/images/image4.jpeg'
import image5 from '../assets/images/image5.jpeg'
import image6 from '../assets/images/image6.jpeg'
import image7 from '../assets/images/image7.jpeg'
import image8 from '../assets/images/image8.jpeg'
import image9 from '../assets/images/image9.jpeg'
import image10 from '../assets/images/image10.jpeg'
import image11 from '../assets/images/image11.jpeg'
import image12 from '../assets/images/image12.jpeg'
import video from '../assets/images/video.mp4'
import video2 from '../assets/images/video2.mp4'
import video3 from '../assets/images/video3.mp4'
import video4 from '../assets/images/youngster sports Club.mp4'

const Photo = () => {

  const [selectedImage, setSelectedImage] = useState(null)
  const [selectedVideo, setSelectedVideo] = useState(null)

  return (
    <div className="w-full">

      <h1 className="text-3xl text-black bg-blue-300 text-center py-4 font-bold">
        Photo Gallery Of Our Youngster's Sports Club
      </h1>

      <div className="px-6 py-8">
        <h2 className="font-bold text-2xl mb-6">Images</h2>

        <div className="grid grid-cols-6 gap-4">
          {[image,image1,image2,image3,image4,image5,image6,image7,image8,image9,image10,image11,image12].map((img, index) => (
            <img 
              key={index}
              src={img}
              alt={`Gallery ${index}`}
              onClick={() => setSelectedImage(img)}
              className="w-60 h-40 object-cover rounded-lg shadow-lg hover:scale-105 transition duration-300 cursor-pointer"
            />
          ))}
        </div>
      </div>

      <div className="px-6 py-8">
        <h2 className="font-bold text-2xl mb-6">Videos</h2>

        <div className=" min-h-0 grid grid-cols-4 gap-2">

          <video 
            onClick={()=> setSelectedVideo(video)}
            src={video} 
            autoPlay
            muted
            loop
            controls 
            className="w-[60vh] h-[80vh] object-cover cursor-pointer"
          />

          <video 
            onClick={()=> setSelectedVideo(video2)}
            src={video2}
            controls
            autoPlay
            muted
            loop
            className="w-[60vh] h-[80vh] object-cover mt-4 cursor-pointer"
          />

          <video 
            onClick={()=> setSelectedVideo(video3)}
            src={video3}
            controls
            autoPlay
            muted
            loop
            className="w-[60vh] h-[80vh] object-cover mt-4 cursor-pointer"
          />

          <video 
            onClick={()=> setSelectedVideo(video4)}
            src={video4}
            controls
            autoPlay
            muted
            loop
            className="w-[60vh] h-[80vh] object-cover mt-4 cursor-pointer"
          />

        </div>
      </div>

      {/* Image Popup */}
      {selectedImage && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center"
          onClick={() => setSelectedImage(null)}
        >

          <img
            src={selectedImage}
            alt="large"
            className="max-h-[90%] max-w-[90%] rounded-lg"
          />

        </div>
      )}

      {/* Video Popup */}
      {selectedVideo && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center"
          onClick={() => setSelectedVideo(null)}
        >

          <video
            src={selectedVideo}
            controls
            autoPlay
            className="max-h-[90%] max-w-[90%] rounded-lg"
          />

        </div>
      )}

    </div>
  )
}

export default Photo