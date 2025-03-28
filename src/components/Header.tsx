
import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useAuth } from "@/contexts/AuthContext";
import { User, LogOut } from "lucide-react";

const Header = () => {
  const { user, signOut } = useAuth();

  return (
    <header className="w-full py-4 px-4 md:px-8 border-b">
      <div className="container flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <Link to="/">
            <span className="text-2xl font-extrabold text-authormark-blue-700">
              Author<span className="text-authormark-blue-500">Mark</span>
            </span>
          </Link>
        </div>
        
        <nav className="hidden md:flex items-center space-x-8">
          {user && (
            <Link to="/documents" className="text-authormark-gray-700 hover:text-authormark-blue-700 transition-colors">
              Documents
            </Link>
          )}
          <Link to="/pricing" className="text-authormark-gray-700 hover:text-authormark-blue-700 transition-colors">
            Pricing
          </Link>
          <a href="#features" className="text-authormark-gray-700 hover:text-authormark-blue-700 transition-colors">
            Features
          </a>
          <a href="#how-it-works" className="text-authormark-gray-700 hover:text-authormark-blue-700 transition-colors">
            How it Works
          </a>
        </nav>
        
        <div className="flex items-center space-x-4">
          {user ? (
            <>
              <Link to="/profile">
                <Button variant="outline" className="flex items-center gap-2">
                  <User size={16} />
                  Profile
                </Button>
              </Link>
              <Button variant="outline" onClick={signOut} className="flex items-center gap-2">
                <LogOut size={16} />
                Sign Out
              </Button>
            </>
          ) : (
            <>
              <Link to="/auth">
                <Button variant="outline" className="hidden md:flex">
                  Log in
                </Button>
              </Link>
              <Link to="/auth?tab=register">
                <Button className="gradient-bg hover:bg-authormark-blue-800">
                  Try for Free
                </Button>
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
