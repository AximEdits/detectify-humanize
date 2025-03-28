
import React from 'react';
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const Header = () => {
  return (
    <header className="w-full py-4 px-4 md:px-8 border-b">
      <div className="container flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <span className="text-2xl font-extrabold text-authormark-blue-700">
            Author<span className="text-authormark-blue-500">Mark</span>
          </span>
        </div>
        
        <nav className="hidden md:flex items-center space-x-8">
          <a href="#features" className="text-authormark-gray-700 hover:text-authormark-blue-700 transition-colors">
            Features
          </a>
          <a href="#how-it-works" className="text-authormark-gray-700 hover:text-authormark-blue-700 transition-colors">
            How it Works
          </a>
          <a href="#pricing" className="text-authormark-gray-700 hover:text-authormark-blue-700 transition-colors">
            Pricing
          </a>
        </nav>
        
        <div className="flex items-center space-x-4">
          <Button variant="outline" className="hidden md:flex">
            Log in
          </Button>
          <Button className="gradient-bg hover:bg-authormark-blue-800">
            Try for Free
          </Button>
        </div>
      </div>
    </header>
  );
};

export default Header;
