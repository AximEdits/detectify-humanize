
import React from 'react';
import { cn } from "@/lib/utils";

const Footer = () => {
  return (
    <footer className="w-full py-6 md:py-12 border-t">
      <div className="container flex flex-col md:flex-row justify-between items-center gap-4 md:gap-8">
        <div className="flex flex-col space-y-4 md:space-y-0 md:flex-row md:space-x-8 items-center">
          <div className="flex items-center space-x-2">
            <span className="text-xl font-bold text-authormark-blue-700">
              Author<span className="text-authormark-blue-500">Mark</span>
            </span>
          </div>
          <p className="text-sm text-gray-500 text-center md:text-left">
            &copy; {new Date().getFullYear()} AuthorMark. All rights reserved.
          </p>
        </div>
        <div className="flex space-x-8">
          <a href="#" className="text-sm text-gray-500 hover:text-authormark-blue-700">Privacy</a>
          <a href="#" className="text-sm text-gray-500 hover:text-authormark-blue-700">Terms</a>
          <a href="#" className="text-sm text-gray-500 hover:text-authormark-blue-700">Contact</a>
          <a href="#" className="text-sm text-gray-500 hover:text-authormark-blue-700">Blog</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
