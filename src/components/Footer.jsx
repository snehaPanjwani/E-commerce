import { FaMapMarkerAlt, FaEnvelope, FaPhoneAlt } from "react-icons/fa";

function Footer() {
  return (
    <footer className="bg-pink-300 shadow-inner mt-12 py-6">
      <div className="container mx-auto px-4 text-left text-gray-600">
        <div className="mt-2 space-y-2">
          <span className="flex items-center text-white font-bold"><FaMapMarkerAlt className="text-white mr-2"/>Location</span>
          <span className="flex items-center text-white font-bold"><FaEnvelope className="text-white mr-2" />Email</span>
          <span className="flex items-center text-white font-bold"><FaPhoneAlt className="text-white mr-2"/>Contact</span>
        </div>
      </div><br />
      <div className="container mx-auto px-4 text-center text-black font-semibold">
        <div className="mt-2 space-x-4 text-black text-bold">
             <p>© {new Date().getFullYear()} KidsEarth. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
