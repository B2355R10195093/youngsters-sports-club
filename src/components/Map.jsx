import React from "react";

function Map() {
  return (
    <div className="w-full py-16 bg-gray-100">

      <h2 style={{fontFamily: "Time new roman, sans-serif"}} className="text-3xl font-bold text-center mb-8">
        Youngster's Sports Club Satna
      </h2>

      <div className="max-w-6xl mx-auto px-5">

        <iframe
          src="https://www.google.com/maps?q=Youngster's%20Sports%20Club%20Satna&z=16&output=embed"
          width="100%"
          height="450"
          style={{ border: 0 }}
          loading="lazy"
          className="rounded-xl shadow-lg"
        ></iframe>

      </div>

    </div>
  );
}

export default Map;