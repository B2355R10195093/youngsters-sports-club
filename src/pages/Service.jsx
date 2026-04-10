import React from 'react'
import ServiceCard from '../components/ServiceCard'

const Service = () => {

  const cardDetail = [
    {
      image:"https://images.unsplash.com/photo-1580189975011-3e2e5ba11ef9?q=80&w=874&auto=format&fit=crop",
      heading:"Snooker",
      discription:"Snooker is an indoor cue sport played on a large green table with pockets. Players use a cue stick to hit balls into the pockets.",
      price:"3000"
    },
    {
      image:"https://images.unsplash.com/photo-1763830915739-b560abcd5fd4?q=80&w=1374&auto=format&fit=crop",
      heading:"Pool",
      discription:"Pool is a popular cue game played on a table with six pockets and balls. It improves accuracy and control.",
      price:"2000"
    },
    {
      image:"https://images.unsplash.com/photo-1695480542225-bc22cac128d0?q=80&w=1390&auto=format&fit=crop",
      heading:"Chess",
      discription:"Chess is a strategic board game played on a 64-square board with 16 pieces for each player.",
      price:"1500"
    },
    {
      image:"https://images.unsplash.com/photo-1620741211956-32977c8973be?q=80&w=1480&auto=format&fit=crop",
      heading:"Carrom",
      discription:"Carrom is a classic indoor board game played with a striker and coins.",
      price:"1300"
    },
    {
      image:"https://images.unsplash.com/photo-1576617497557-22895ee5930b?q=80&w=1470&auto=format&fit=crop",
      heading:"Table Tennis",
      discription:"Table Tennis is a fast indoor sport played with a small ball and rackets.",
      price:"2000"
    },
    {
      image:"https://plus.unsplash.com/premium_photo-1718879381602-9a02c5ab08d9?q=80&w=1430&auto=format&fit=crop",
      heading:"Ludo",
      discription:"Ludo is a fun board game played with dice and tokens.",
      price:"2000"
    }
  ]


  const snackZone = [
    {
      image:"https://media.istockphoto.com/id/897955074/photo/the-egg-noodles-with-tomatoes-and-herbs-chopsticks.jpg?s=1024x1024&w=is&k=20&c=kXxOq3YU21UkKsOK0exKbORM4GQGnkCP0pQuoAJMpXM=",
      heading:"Maggi",
      price:"30"
    },
    {
      image:"https://images.unsplash.com/photo-1622483767028-3f66f32aef97",
      heading:"Cold Drinks",
      price:"10 / 20"
    },
    {
      image:"https://media.istockphoto.com/id/1209041078/photo/two-cups-of-cappuccino-with-latte-art-on-wooden-background.jpg?s=2048x2048&w=is&k=20&c=BSZeOLGJRbfXkE_hXghrU4uBUs_uC5t01rqw9r_U6Rg=",
      heading:"Tea / Coffee",
      price:"5 / 10 / 15"
    },
    {
      image:"https://images.unsplash.com/photo-1739065882919-03c8ae1a3da3",
      heading:"Snacks (Kurkure / Lays)",
      price:"10 / 20"
    },
    {
      image:"https://images.unsplash.com/photo-1621939514649-280e2ee25f60",
      heading:"Chocolates",
      price:"5 / 10 / 20"
    }
  ]


  return (
    <div className="bg-gray-100 py-10">

      {/* Title */}
      <div className="text-center mb-10">
        <h1 style={{ fontFamily: "Americana BT, serif" }} className="text-5xl font-bold text-gray-600">
          Our Services
        </h1>
      </div>


      {/* Game Cards */}
      <div className=" max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-12 px-6">

        {cardDetail.map((items,index)=>(
          <ServiceCard
            key={index}
            image={items.image}
            heading={items.heading}
            discription={items.discription}
            price={items.price}
          />
        ))}

      </div>


      {/* Snacks Title */}
      <div className="text-center mt-16 mb-10 ">
        <h1 style={{ fontFamily: "Americana BT, serif" }} className="text-5xl font-bold text-gray-600">
          Snacks Zone
        </h1>
      </div>


      {/* Snacks Cards */}
      <div className="max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-12 px-6">

        {snackZone.map((elem,index)=>(
          <ServiceCard
            key={index}
            image={elem.image}
            heading={elem.heading}
            price={elem.price}
          />
        ))}

      </div>

    </div>
  )
}

export default Service