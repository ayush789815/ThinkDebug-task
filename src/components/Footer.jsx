import React from "react";
import logo from "../assets/logo.png";
import googlePlay from "../assets/google.png";
import appStore from "../assets/App-store.png";
import { FaFacebookF, FaTwitter, FaInstagram, FaPinterestP } from "react-icons/fa";

function Footer() {
  return (
    <footer className="bg-gray-100 mt-10">
      <div className="max-w-7xl mx-auto px-6 py-12">
        
        {/* Top Section */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-10">
          
          {/* Logo + Contact */}
          <div>
            <img src={logo} alt="logo" className="w-40 mb-4" />
            <p className="text-sm text-gray-600 mb-2">
              69 Selous Ave, Harare, Zimbabwe
            </p>
            <p className="text-sm text-gray-600 mb-2">
              Support(+263) 03 000052
            </p>
            <p className="text-sm text-gray-600">
              info@demo.com
            </p>
          </div>

          {/* Help Center */}
          <div>
            <h4 className="font-semibold mb-4">Help Center</h4>
            <ul className="space-y-2 text-sm text-gray-600">
              <li>FAQ</li>
              <li>About E-Commerce</li>
              <li>Support Tickets</li>
              <li>Contact Us</li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm text-gray-600">
              <li>Become A Supplier</li>
              <li>Track Order</li>
              <li>Services & Membership</li>
              <li>Help & Community</li>
            </ul>
          </div>

          {/* Buy On E-Commerce */}
          <div>
            <h4 className="font-semibold mb-4">Buy On E-Commerce</h4>
            <ul className="space-y-2 text-sm text-gray-600">
              <li>Terms & Conditions</li>
              <li>Privacy & Rules</li>
            </ul>
          </div>

          {/* Download App */}
          <div>
            <h4 className="font-semibold mb-4">Download App</h4>
            <div className="flex gap-3">
              <img
                src={googlePlay}
                alt="Google Play"
                className="w-36 cursor-pointer rounded-2xl"
              />
              <img
                src={appStore}
                alt="App Store"
                className="w-36 cursor-pointer rounded-2xl"
              />
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-300 mt-10 pt-6 flex flex-col md:flex-row justify-between items-center">
          
          {/* Copyright */}
          <p className="text-sm text-gray-600">
            ©2021 E-Commerce All Rights Reserved
          </p>

          {/* Social Icons */}
          <div className="flex items-center gap-4 mt-4 md:mt-0 text-gray-600">
            <span className="text-sm">Stay Connected :</span>
            <FaFacebookF className="cursor-pointer hover:text-blue-600" />
            <FaTwitter className="cursor-pointer hover:text-blue-400" />
            <FaInstagram className="cursor-pointer hover:text-pink-500" />
            <FaPinterestP className="cursor-pointer hover:text-red-500" />
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;