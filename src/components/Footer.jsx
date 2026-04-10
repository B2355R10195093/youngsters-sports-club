import React from "react";

function Footer() {
  return (
    <footer className="bg-gray-600 text-black py-10 sticky bottom-0">

      <div className="max-w-6xl mx-auto px-5 grid md:grid-cols-3 gap-8">

      
        <div>
          <h2 className="text-2xl font-bold mb-3">
            Yonster Sports Club
          </h2>

          <p className="text-black-400">
            Yonster Sports Club promotes fitness, teamwork and sportsmanship.
            Our club provides opportunities for young athletes to improve
            their skills and participate in different sports activities.
             </p>
        </div>

  
        <div>
          <h3 className="text-xl font-semibold mb-3">
            Quick Links
          </h3>

          <ul className="space-y-2 text-black-400">
            <li>Home</li>
            <li>About</li>
            <li>Events</li>
            <li>Contact</li>
          </ul>
        </div>

        
        <div>
          <h3 className="text-xl font-semibold mb-3">
            Contact Us
            </h3>
          
          <p className="text-gray-400">📍 Satna, Madhya Pradesh</p>
          <p className="text-gray-400">📞 +91 9876543210</p>
          <p className="text-gray-400">📧 younstersports@gmail.com</p>

          <div className="flex gap-4 mt-4 text-white">
            <a href="#">Instagram</a>
            <a href="#">Facebook</a>
            <a href="#">YouTube</a>
            </div>
            </div>

      </div>

      {/* Bottom */}
      <div className="text-center text-white mt-8 border-t border-gray-700 pt-5">
        © 2026 Yonster Sports Club. All Rights Reserved.
      </div>

    </footer>
  );
}

export default Footer;