"use client";

import React, { useRef, useState } from 'react';
import { Button } from '@/components/ui/button';

export default function HeroSection() {
    const videoRef = useRef<HTMLVideoElement>(null);
    const [isPlaying, setIsPlaying] = useState(false);

    const handlePlay = () => {
        if (videoRef.current) {
        videoRef.current.play();
        setIsPlaying(true);
        }
    };

  return (
    <div className='bg-blue-400'>
        <section id="hero_section" className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center py-12 pb-20 gap-6 mt-28">
        {/* Left Section */}
        <div
            className="relative w-full md:w-2/3 h-[500px] rounded-2xl overflow-hidden text-white flex items-center p-10 border border-white"
            style={{
            backgroundImage: "url('img/hero-bg-50.png')",
            backgroundSize: 'cover',
            backgroundPosition: 'center'
            }}
        >
            <div className="absolute inset-0 bg-black opacity-25"></div>
            <div className="relative z-10 max-w-md">
            <h1 className="text-2xl md:text-4xl font-bold leading-snug mb-4">
                High-Quality Sign Post Installation Services Across Texas
            </h1>
            <p className="text-lg font-semibold mb-2">Make Your Marketing Easier</p>
            <p className="font-bold mb-2">NOW YOU CAN ADVERTISE ANYTHING EASILY</p>
            <p className="text-sm mb-4">
                Trusted Provider | Quality Materials | Simple Process
            </p>
            <p className="font-bold mb-4">TRUSTED. DURABLE. SAFE.</p>
            <Button variant="outline" className="rounded-[999px] bg-white text-black font-semibold rounded-full px-6 py-2">
                ✦ ORDER ONLINE NOW
            </Button>
            </div>
        </div>

        {/* Right Section */}
        <div className="w-full md:w-1/3 h-[500px] rounded-2xl overflow-hidden relative flex justify-center items-center border border-white">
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
        </section>
    </div>
  );
}
