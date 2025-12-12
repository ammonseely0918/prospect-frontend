import React, { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { ChevronDown, Menu } from "lucide-react";
import Link from "next/link";
import { scrollToElement } from "@/app/lib/utility";
import { redirect, usePathname } from 'next/navigation'
import { signOut } from 'next-auth/react';
import { getSession } from '@/app/actions/auth-acts';

const Navbar: React.FC = () => {
  const pathname = usePathname()
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const desktopServicesRef = useRef<HTMLDivElement>(null);
  const mobileServicesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        (desktopServicesRef.current && !desktopServicesRef.current.contains(event.target as Node)) ||
        (mobileServicesRef.current && !mobileServicesRef.current.contains(event.target as Node))
      ) {
        setIsServicesOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const onClickAbout = (e: any) => {
    e.preventDefault()
    if (pathname === '/') {
      scrollToElement('about_section')
    } else {
      redirect(`/#about_section`)
    }
   }
  
   const onClickService = (e: any) => {
    e.preventDefault()
    if (pathname === '/') {
      scrollToElement('service_section')
    } else {
      redirect(`/#service_section`)
    }
   }

  return (
    <div className="bg-blue-500">
      <nav className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center relative">
        {/* Logo */}
        <div className="flex items-center space-x-4">
          <Link href="/"><img src="pp-logo.svg" alt="Prospect Post Logo" className="h-24" /></Link>
        </div>

        {/* Desktop Menu */}
        <div className="hidden sm:flex items-center bg-[#E2E5EC] rounded-full px-3 py-2 space-x-6 relative">
          <Link href="/">
            <Button
              variant="ghost"
              className="rounded-[999px] border border-blue-400 text-[#1D1D1D] px-5 py-2 hover:bg-[#d7dbe4]"
            >
              Home
            </Button>
          </Link>
          <Link href="javascript:void(0);" onClick={(e) => onClickAbout(e)} className="text-[#1D1D1D] text-sm font-medium hover:text-gray-600">About</Link>
          <div
            ref={desktopServicesRef}
            className="relative flex items-center text-[#1D1D1D] text-sm font-medium cursor-pointer hover:text-gray-600"
            onClick={() => setIsServicesOpen(!isServicesOpen)}
          >
            Services <ChevronDown className="w-4 h-4 ml-1" />
            {isServicesOpen && (
              <div className="absolute top-full left-0 mt-2 bg-white rounded shadow-lg py-2 w-40 z-50">
                <a href="#" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">Service 1</a>
                <a href="#" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">Service 2</a>
                <a href="#" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">Service 3</a>
              </div>
            )}
          </div>
        </div>

        {/* Auth Buttons */}
        <div className="hidden sm:flex items-center bg-[#E2E5EC] rounded-full px-3 py-2 space-x-2">
          <Link href="/login" className="text-[#1D1D1D] text-sm font-medium px-3 hover:text-gray-600">Login</Link>
          <Button className="bg-[#243049] text-white text-sm font-medium rounded-[999px] px-5 py-2 hover:bg-[#1a2336]">
            Get started
          </Button>
        </div>

        {/* Mobile menu toggle */}
        <div className="sm:hidden">
          <Menu
            className="text-white w-6 h-6 cursor-pointer"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          />
        </div>

        {/* Mobile Dropdown Menu */}
        {isMobileMenuOpen && (
          <div className="absolute top-full left-0 w-full bg-[#E2E5EC] flex flex-col items-start px-6 py-4 space-y-4 sm:hidden z-50">
            <Button
              variant="ghost"
              className="w-full text-left border border-[#687BA5] text-[#1D1D1D] px-5 py-2 rounded-[999px]"
            >
              Home
            </Button>
            <span className="text-[#1D1D1D] text-sm font-medium">About</span>
            <div ref={mobileServicesRef} className="text-[#1D1D1D] text-sm font-medium cursor-pointer">
              <div onClick={() => setIsServicesOpen(!isServicesOpen)} className="flex items-center">
                Services <ChevronDown className="w-4 h-4 ml-1" />
              </div>
              {isServicesOpen && (
                <div className="mt-2 ml-2 space-y-1">
                  <a href="#" className="block text-sm text-gray-700 hover:underline">Service 1</a>
                  <a href="#" className="block text-sm text-gray-700 hover:underline">Service 2</a>
                  <a href="#" className="block text-sm text-gray-700 hover:underline">Service 3</a>
                </div>
              )}
            </div>
            <div className="w-full border-t border-gray-300 pt-4">
              <Link href="/login" className="text-[#1D1D1D] text-sm font-medium block mb-2">Login</Link>
              <Button className="bg-[#243049] text-white text-sm font-medium rounded-[999px] px-5 py-2 w-full">
                Get started
              </Button>
            </div>
          </div>
        )}
      </nav>
    </div>
  );
};

export default Navbar;