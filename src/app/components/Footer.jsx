import Link from "next/link";
import { FaFacebookF, FaTwitter, FaInstagram } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-[#253b31] text-white px-6 pt-16 pb-8">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-5 gap-10">

        {/* Left Section */}
        <div className="col-span-2">
          <h4 className="text-3xl font-semibold tracking-wide uppercase mb-3">
            Thamosa Stays
          </h4>
          <p className="text-sm text-gray-300 mb-6">
            It is the only stone building with authentic French Second Empire
            architecture in Napa County.
          </p>
          <div className="flex gap-4">
            <button className="px-5 py-2 border border-white rounded-full font-medium hover:bg-[#F9F0E3] hover:text-black transition duration-300">
              Book a Room →
            </button>
            {/* <button className="px-5 py-2 border border-white rounded-full font-medium hover:bg-[#F9F0E3] hover:text-black transition duration-300">
              Get a Gift Card
            </button> */}
          </div>
        </div>

        {/* Links */}
        <div>
          <h4 className="text-sm font-semibold mb-3">About us</h4>
          <ul className="space-y-2 text-gray-300 text-sm">
            <li><Link href="/">Home</Link></li>
            <li><Link href="/our-story">Our Story</Link></li>
            <li><Link href="/accommodations">Accommodations</Link></li>
            <li><Link href="/nearby-places">Nearby Places</Link></li>
            <li><Link href="/contactus">Contact Us</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold mb-3">Rooms</h4>
          <ul className="space-y-2 text-gray-300 text-sm">
            <li><a href="#">Premier King</a></li>
            <li><a href="#">Deluxe King</a></li>
            <li><a href="#">Pool house suit</a></li>
            <li><a href="#">Deluxe Queen</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold mb-3">Support</h4>
          <ul className="space-y-2 text-gray-300 text-sm">
            <li><a href="#">Help center</a></li>
            <li><a href="#">Contact us</a></li>
          </ul>
          <h4 className="text-sm font-semibold mt-5 mb-2">Address:</h4>
          <p className="text-sm">First Floor, Third floor, 5/5, Shaheed Amit Bhardwaj Marg, Sector 5, Malviya Nagar, Jaipur, Rajasthan 302017</p>
          <p className="mt-2"><span className="font-semibold">Phone:</span> 91-8600-210629</p>
          <p><span className="font-semibold">Whats Up:</span> +91-8600-210629</p>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-700 mt-10 pt-6 flex flex-col md:flex-row justify-between items-center text-sm text-gray-400">
        <p>© 2025 All right reserved</p>
        <div className="flex gap-6 mt-4 md:mt-0">
          <a href="#">Privacy Policy</a>
          <a href="#">Terms of Service</a>
        </div>
        <div className="flex gap-4 mt-4 md:mt-0">
          <span>Follow us</span>
          <a href="#"><FaFacebookF /></a>
          <a href="#"><FaTwitter /></a>
          <a href="#"><FaInstagram /></a>
        </div>
      </div>
    </footer>
  );
}
