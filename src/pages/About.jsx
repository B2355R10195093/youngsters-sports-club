import React from "react";
import image from "../assets/images/banner.jpeg";

const About = () => {
  return (
    <div className="h-screen flex flex-col bg-gray-200">

      {/* Heading */}
      <div className="text-center py-3 text-gray-600">
        <h1
          style={{ fontFamily: "Americana BT, serif" }}
          className="text-5xl font-bold"
        >
          About Our Club
        </h1>
      </div>

      {/* Top Section */}
      <div className="flex flex-1 items-center px-10 gap-10">

        {/* Image */}
        <div className="w-1/2">
          <img
            src={image}
            alt="sports club"
            className=" rounded-lg shadow-lg w-full h-[350px] object-cover"
          />
        </div>

        {/* Text */}
        <div className="w-1/2">
          <h2
            style={{ fontFamily: "Book Antiqua, sans-serif" }}
            className="text-2xl font-bold mb-3"
          >
            Welcome to Younster Sports Club
          </h2>

          <p className="text-gray-700 text-sm mb-2">
            Younster Sports Club is a place where sports lovers come together
            to enjoy indoor games and activities.
          </p>

          <p className="text-gray-700 text-sm mb-2">
            We offer games like Snooker, Pool, Chess, Carrom, Table Tennis
            and Ludo.
          </p>

          <p className="text-gray-700 text-sm">
            Along with games we also have a snack zone where members can enjoy
            drinks and light snacks.
          </p>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="flex flex-1 flex-col justify-center px-10">

        <h2
          style={{ fontFamily: "Book Antiqua, sans-serif" }}
          className="text-2xl font-bold text-center mb-6"
        >
          Why Choose Our Club
        </h2>

        <div className="grid grid-cols-3 gap-6">

          <div className="bg-white p-5 rounded-lg shadow text-center">
            <h3 className="font-bold mb-2">Indoor Games</h3>
            <p className="text-gray-600 text-sm">
              Enjoy a variety of indoor games in a comfortable environment.
            </p>
          </div>

          <div className="bg-white p-5 rounded-lg shadow text-center">
            <h3 className="font-bold mb-2">Friendly Environment</h3>
            <p className="text-gray-600 text-sm">
              A perfect place to relax and spend time with friends.
            </p>
          </div>

          <div className="bg-white p-5 rounded-lg shadow text-center">
            <h3 className="font-bold mb-2">Snack Zone</h3>
            <p className="text-gray-600 text-sm">
              Enjoy tea, coffee and snacks while playing.
            </p>
          </div>

        </div>
      </div>

    </div>
  );
};

export default About;