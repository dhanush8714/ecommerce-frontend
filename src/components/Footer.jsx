import { FaFacebookF, FaTwitter, FaInstagram, FaYoutube } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-[#f6f4f3] mt-16">
      
      {/* NEWSLETTER */}
      <div className="max-w-7xl mx-auto px-6 -mt-5">
        <div className="bg-black rounded-2xl px-8 py-6 md:px-10 md:py-6 flex flex-col md:flex-row items-center justify-between gap-6 text-white">
          
          <h2 className="text-lg md:text-xl font-bold max-w-md leading-snug">
            STAY UP TO DATE ABOUT <br /> OUR LATEST OFFERS
          </h2>

          <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
            <input
              type="email"
              placeholder="Enter your email address"
              className="rounded-full px-5 py-2.5 text-sm text-black outline-none w-full sm:w-60"
            />
            <button className="bg-white text-black px-5 py-2.5 rounded-full text-sm font-medium">
              Subscribe
            </button>
          </div>
        </div>
      </div>

      {/* MAIN FOOTER */}
      <div className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-1 md:grid-cols-5 gap-6">
        
        {/* BRAND */}
        <div className="md:col-span-2">
          <h2 className="text-lg font-extrabold mb-3">SHOP.CO</h2>
          <p className="text-sm text-gray-600 mb-4 max-w-xs">
            We have clothes that suits your style and which you’re proud to wear.
            From women to men.
          </p>

          <div className="flex gap-4 text-gray-700">
            <FaTwitter />
            <FaFacebookF />
            <FaInstagram />
            <FaYoutube />
          </div>
        </div>

        {/* COMPANY */}
        <div>
          <h3 className="font-semibold text-sm mb-3">COMPANY</h3>
          <ul className="space-y-2 text-sm text-gray-600">
            <li>About</li>
            <li>Features</li>
            <li>Works</li>
            <li>Career</li>
          </ul>
        </div>

        {/* HELP */}
        <div>
          <h3 className="font-semibold text-sm mb-3">HELP</h3>
          <ul className="space-y-2 text-sm text-gray-600">
            <li>Customer Support</li>
            <li>Delivery Details</li>
            <li>Terms & Conditions</li>
            <li>Privacy Policy</li>
          </ul>
        </div>

        {/* FAQ */}
        <div>
          <h3 className="font-semibold text-sm mb-3">FAQ</h3>
          <ul className="space-y-2 text-sm text-gray-600">
            <li>Account</li>
            <li>Manage Deliveries</li>
            <li>Orders</li>
            <li>Payments</li>
          </ul>
        </div>

        {/* RESOURCES */}
        <div>
          <h3 className="font-semibold text-sm mb-3">RESOURCES</h3>
          <ul className="space-y-2 text-sm text-gray-600">
            <li>Free eBooks</li>
            <li>Development Tutorial</li>
            <li>How to - Blog</li>
            <li>Youtube Playlist</li>
          </ul>
        </div>
      </div>

      {/* BOTTOM BAR */}
      <div className="border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-gray-600">
          
          <p>Shop.co © 2000-2023. All Rights Reserved</p>

          <div className="flex gap-3">
            <img src="/image/visa_5968299.png" alt="Visa" className="h-5" />
            <img src="/image/card.png" alt="Mastercard" className="h-5" />
            <img src="/image/paypal.png" alt="Paypal" className="h-5" />
            <img src="/image/apple-pay.png" alt="Apple Pay" className="h-5" />
            <img src="/image/google-pay.png" alt="Google Pay" className="h-5" />
          </div>
        </div>
      </div>

    </footer>
  );
};

export default Footer;
