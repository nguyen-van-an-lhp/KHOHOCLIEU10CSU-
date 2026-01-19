"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Bell, Menu, X, User, LayoutDashboard, Calendar, FileText, MessageSquare } from 'lucide-react';
import { cn } from '@/lib/utils';

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  const navLinks = [
    { name: 'Dashboard', href: '#', icon: LayoutDashboard },
    { name: 'Lịch học', href: '#', icon: Calendar },
    { name: 'Kho tài liệu', href: '/materials', icon: FileText },
    { name: 'Thảo luận', href: '#', icon: MessageSquare },
  ];

  const isActive = (path: string) => {
    if (path === '#' && pathname === '/') return false;
    return pathname.startsWith(path);
  };

  return (
    <nav className="sticky top-0 z-50 w-full bg-white border-b border-gray-200 shadow-sm font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          {/* Left Side: Logo & Desktop Menu */}
          <div className="flex">
            <div className="flex-shrink-0 flex items-center cursor-pointer" onClick={() => window.location.href = '/'}>
              <div className="w-8 h-8 bg-primary-700 rounded-md flex items-center justify-center text-white font-bold mr-3 shadow-sm">
                10
              </div>
              <div className="flex flex-col justify-center">
                 {/* Desktop Logo Text */}
                 <span className="hidden lg:block font-bold text-lg text-gray-900 leading-tight">
                    KHO HỌC LIỆU 10CSU
                 </span>
                 <span className="hidden lg:block text-[10px] font-semibold text-primary-700 uppercase tracking-wider">
                    THPT Chuyên Lê Hồng Phong
                 </span>

                 {/* Mobile/Tablet Logo Text */}
                 <span className="lg:hidden font-bold text-lg text-gray-900">
                    10CSU - LHP
                 </span>
              </div>
            </div>
            
            {/* Desktop Navigation */}
            <div className="hidden lg:ml-10 lg:flex lg:space-x-8">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className={cn(
                    "inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium transition-colors duration-200",
                    isActive(link.href)
                      ? "border-primary-600 text-primary-700"
                      : "border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700"
                  )}
                >
                  <link.icon className="w-4 h-4 mr-2" />
                  {link.name}
                </Link>
              ))}
            </div>
          </div>

          {/* Right Side: Notifications & Mobile Menu Button */}
          <div className="flex items-center space-x-4">
            <button className="p-2 rounded-full text-gray-400 hover:text-primary-600 transition-colors relative group">
              <span className="sr-only">Thông báo</span>
              <Bell className="h-6 w-6 group-hover:animate-pulse" />
              <span className="absolute top-2 right-2 block h-2 w-2 rounded-full bg-red-500 ring-2 ring-white"></span>
            </button>
            
            {/* Desktop Profile */}
            <div className="hidden lg:flex items-center">
               <Link href="/admin" className="h-9 w-9 rounded-full bg-gray-50 flex items-center justify-center text-gray-500 border border-gray-200 hover:bg-primary-50 hover:text-primary-600 hover:border-primary-200 cursor-pointer transition-all shadow-sm">
                  <User className="h-5 w-5" />
               </Link>
            </div>

            {/* Mobile Menu Button */}
            <div className="flex items-center lg:hidden">
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-primary-500"
              >
                <span className="sr-only">Open main menu</span>
                {isMobileMenuOpen ? (
                  <X className="block h-6 w-6" />
                ) : (
                  <Menu className="block h-6 w-6" />
                )}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      <div className={cn("lg:hidden bg-white border-t border-gray-100", isMobileMenuOpen ? "block" : "hidden")}>
        <div className="pt-2 pb-3 space-y-1 px-2">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={() => setIsMobileMenuOpen(false)}
              className={cn(
                "block pl-3 pr-4 py-3 rounded-lg text-base font-medium transition-colors",
                isActive(link.href)
                  ? "bg-primary-50 text-primary-700"
                  : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
              )}
            >
              <div className="flex items-center">
                <link.icon className="w-5 h-5 mr-3" />
                {link.name}
              </div>
            </Link>
          ))}
        </div>
        <div className="pt-4 pb-4 border-t border-gray-200">
          <Link href="/admin" className="flex items-center px-4" onClick={() => setIsMobileMenuOpen(false)}>
            <div className="flex-shrink-0">
              <div className="h-10 w-10 rounded-full bg-primary-100 flex items-center justify-center text-primary-600">
                <User className="h-6 w-6" />
              </div>
            </div>
            <div className="ml-3">
              <div className="text-base font-medium text-gray-800">Khu vực Admin</div>
              <div className="text-sm font-medium text-gray-500">Đăng nhập quản trị</div>
            </div>
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;