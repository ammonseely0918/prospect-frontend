"use client";

import React, { useRef, useState } from 'react';

import Image from 'next/image';
import AboutImage from "@/public/img/about-img.png";
import AnimatedIcon from '../ui/animated-icon';
import AnimatedArrow from '../ui/animated-arrow';

export default function AboutSection() {
    const videoRef = useRef<HTMLVideoElement>(null);
    const [isPlaying, setIsPlaying] = useState(false);

    const handlePlay = () => {
        if (videoRef.current) {
        videoRef.current.play();
        setIsPlaying(true);
        }
    };
    
    return (
      <section id="about_section" className="bg-white py-12 px-4 md:px-16">
        <div className="max-w-7xl mx-auto px-6">
            <div className='flex flex-col md:flex-row gap-10 items-center'>
                {/* Left Section - 40% */}
                <div className="w-full md:w-2/5 flex flex-col items-start">
                    <div className="flex items-center gap-3 mb-4">
                    <AnimatedIcon />
                    <div>
                        <h2 className="text-2xl font-semibold text-gray-800">About Us</h2>
                        <AnimatedArrow />
                    </div>              
                    </div>
                    <div className="w-full">
                    <Image
                        src={AboutImage}
                        alt="Real Estate Signpost"
                        width={600}
                        height={400}
                        className="rounded-lg w-full h-auto"
                    />
                    </div>
                </div>
        
                {/* Right Section - 60% */}
                <div className="w-full md:w-3/5">
                    <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Who We Are</h3>
                    <p className="text-gray-700 mb-6">
                    Prospect Post specializes in high-quality signpost installation and removal services designed to simplify advertising for realtors and marketers. With a focus on durability, compliance, and customer satisfaction, we aim to deliver exceptional service for your marketing needs.
                    </p>
        
                    <h4 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3">Our Commitment To Customer Support</h4>
                    <p className="text-gray-700 mb-6">
                    Our team is dedicated to providing outstanding customer care, from the moment you place an order to the installation and removal of your signpost. We house your inventory in our warehouse at no additional cost to ensure fast, reliable installations.
                    </p>
        
                    <button className="bg-blue-400 text-white px-6 py-2 rounded-full shadow hover:bg-blue-500 transition">
                        ✧ Learn More
                    </button>
                </div>
            </div>

            <div className="flex justify-center items-center mt-10">
                <div className="relative w-full rounded-3xl overflow-hidden">
                    {/* Video/Image */}
                    <div className="w-full h-[500px] rounded-2xl overflow-hidden relative flex justify-center items-center">
                        <video
                            ref={videoRef}
                            className="w-full h-full object-cover rounded-2xl"
                            poster="img/hero-bg-50.png"
                            controls={isPlaying}
                            >
                            <source src="video1.mp4" type="video/mp4" />
                            Your browser does not support the video tag.
                        </video>
                        {!isPlaying && (
                            <button
                                onClick={handlePlay}
                                className="absolute z-10 flex items-center justify-center w-16 h-16 md:w-20 md:h-20 bg-white bg-opacity-70 rounded-full shadow-lg hover:scale-105 transition-transform"
                            >
                                <svg
                                xmlns="http://www.w3.org/2000/svg"
                                viewBox="0 0 24 24"
                                fill="currentColor"
                                className="w-8 h-8 md:w-10 md:h-10 text-blue-600"
                                >
                                <path d="M8 5v14l11-7z" />
                                </svg>
                            </button>
                        )}
                    </div>

                    {/* Bottom Bar */}
                    <div className="w-full mx-auto rounded-b-3xl overflow-hidden shadow-lg px-6">
                        <div className="bg-gradient-to-b from-[#A5B4C5] via-[#5B6E88] to-[#2C3E5C] text-white text-center py-4 text-xl font-bold rounded-b-3xl">
                            Real Estate Sign Post Installation Services
                        </div>
                    </div>
                </div>
            </div>
        </div>        
      </section>
    );
  }