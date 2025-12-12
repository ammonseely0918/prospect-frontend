"use client";

import React, { useRef, useState } from 'react';

import AnimatedIcon from '../ui/animated-icon';
import AnimatedArrow from '../ui/animated-arrow';
import Image from 'next/image';

export default function ServiceSection() {
    const features = [
        {
          title: 'High-Quality Materials',
          description: 'Posts engineered to resist weathering and breakage.',
          image: '/img/about-img.png', // Replace with actual path
        },
        {
          title: 'Professional Services',
          description: 'Fast and reliable installation and removal.',
          image: '/img/about-img.png', // Replace with actual path
        },
        {
          title: 'Cost-Effective Pricing',
          description: 'Exceptional services at competitive rates.',
          image: '/img/about-img.png', // Replace with actual path
        },
      ];
      
    
    return (
      <section id="service_section" className="bg-white py-12 px-4 md:px-16">
        <div className="max-w-7xl mx-auto px-6">
            <div className='flex flex-col md:flex-row gap-10 items-center'>
                {/* Left Section - 40% */}
                <div className="w-full md:w-2/5 flex flex-col items-start">
                    <div className="flex items-center gap-3 mb-4">
                        <AnimatedIcon />
                        <div>
                            <h2 className="text-2xl font-semibold text-gray-800">Our Services</h2>
                            <AnimatedArrow />
                        </div>
                    </div>
                </div>
            </div>

            <div className="flex flex-col md:flex-row items-center justify-between bg-white">
                <div className="text-center md:text-left md:max-w-xl">
                    <h1 className="text-3xl md:text-4xl font-bold text-black leading-tight">
                    Post Installation And <br />
                    Removal Services In Texas
                    </h1>
                </div>

                <div className="mt-8 md:mt-0 md:ml-12 text-center md:text-left">
                    <p className="text-gray-700 mb-4 max-w-md">
                    We’ve streamlined the process of ordering and installing listing signs,
                    offering:
                    </p>
                    <button className="bg-blue-400 text-white px-6 py-2 rounded-full shadow hover:bg-blue-500 transition">
                    ✧ Order Now
                    </button>
                </div>
            </div>

            <div className="flex justify-center items-center">
                <div className="py-10 max-w-7xl mx-auto">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {features.map((feature, index) => (
                        <div
                            key={index}
                            className="bg-white rounded-2xl shadow p-2 flex flex-col items-center text-center relative"
                        >
                            <div className="w-full h-48 relative mb-4">
                            <Image
                                src={feature.image}
                                alt={feature.title}
                                fill
                                className="object-cover rounded-lg"
                            />
                            </div>
                            <h3 className="text-lg font-bold mb-2 text-gray-800">
                            {feature.title}
                            </h3>
                            <p className="text-sm text-gray-600 mb-4">{feature.description}</p>
                            <button className="p-2 rounded-full bg-blue-400 text-white hover:bg-blue-500 w-[40px] h-[40px] absolute bottom-[-20px] right-[25px] flex items-center justify-center">
                                <span className="text-xl">→</span>
                            </button>
                        </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>        
      </section>
    );
  }